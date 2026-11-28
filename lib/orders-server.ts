import { getDb } from "../db";
import { orders } from "../db/schema";
import { and, eq, desc, gt, inArray, isNotNull, lte, ne, or, sql } from "drizzle-orm";
import {
  cellsFullMessage,
  collectedAfter,
  firstFreeCell,
  orderCodesFullMessage,
  orderProgress,
  pickupCellCount,
  readyAfter,
} from "./order-progress";
import { getChatGPTUser } from "../app/chatgpt-auth";
import {
  defaultCampus,
  dayForDate,
  findCampus,
  describeLine,
  choosePickupCode,
  maxOrdersPerSlot,
  slotLimitMessage,
  slotStart,
  slots,
  type Line,
} from "./menu";

const uuid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i;
export const json = (
  body: unknown,
  status = 200,
  extra: Record<string, string> = {},
) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store", ...extra },
  });
const asReceipt = (row: typeof orders.$inferSelect) => ({
  number: row.number,
  pickupCode: row.pickupCode,
  campusId: row.campusId,
  date: row.date,
  slot: row.slot,
  total: row.total,
  ...orderProgress(row),
  lines: JSON.parse(row.lines),
});

// Pre-existing tickets had no reservation. Give the oldest ones the available
// cells in one atomic statement, including cells freed since the previous read.
async function assignLegacyCells(campusId: string) {
  const db = getDb();
  const createdAt = Date.now() - readyAfter;
  await db.update(orders).set({ createdAt }).where(and(
    eq(orders.campusId, campusId), eq(orders.createdAt, 0), isNotNull(orders.pickupCell),
  ));
  await db.run(sql`
    WITH RECURSIVE cells(cell) AS (
      VALUES (1) UNION ALL SELECT cell + 1 FROM cells WHERE cell < ${pickupCellCount}
    ), free AS MATERIALIZED (
      SELECT cell, row_number() OVER (ORDER BY cell) AS position FROM cells
      WHERE cell NOT IN (SELECT pickup_cell FROM orders WHERE campus_id = ${campusId} AND pickup_cell IS NOT NULL)
    ), waiting AS MATERIALIZED (
      SELECT number, row_number() OVER (ORDER BY number) AS position FROM (
        SELECT number FROM orders WHERE campus_id = ${campusId} AND pickup_cell IS NULL
          AND status <> 'collected' ORDER BY number LIMIT ${pickupCellCount}
      )
    )
    UPDATE orders SET pickup_cell = free.cell, created_at = ${createdAt} FROM waiting JOIN free USING (position)
    WHERE orders.number = waiting.number
  `);
}
function isLegacyOrder(row: { status: string; createdAt: number }) {
  return row.status !== "collected" && row.createdAt === 0;
}
function releaseExpiredCells(campusId: string) {
  return getDb().update(orders).set({ status: "collected", pickupCell: null }).where(and(
    eq(orders.campusId, campusId),
    isNotNull(orders.pickupCell), gt(orders.createdAt, 0), lte(orders.createdAt, Date.now() - collectedAfter),
  ));
}
async function readReceipts(read: () => Promise<(typeof orders.$inferSelect)[]>) {
  let rows = await read();
  const legacyCampuses = new Set(rows.filter(isLegacyOrder).map((row) => row.campusId));
  const due = Date.now() - collectedAfter;
  const campusesToRefresh = new Set(legacyCampuses);
  for (const row of rows) {
    if (row.pickupCell && row.createdAt > 0 && row.createdAt <= due) campusesToRefresh.add(row.campusId);
  }
  if (campusesToRefresh.size) {
    for (const campusId of campusesToRefresh) {
      await releaseExpiredCells(campusId);
      if (legacyCampuses.has(campusId)) await assignLegacyCells(campusId);
    }
    rows = await read();
  }
  return rows.map(asReceipt);
}
async function owner(request: Request) {
  const account = await getChatGPTUser();
  if (account)
    return {
      id: "account/" + account.userId,
      headers: {} as Record<string, string>,
    };
  const guest = request.headers
    .get("cookie")
    ?.match(/(?:^|;\s*)peremena_guest=([^;]+)/)?.[1];
  if (guest && uuid.test(guest))
    return { id: "guest/" + guest, headers: {} as Record<string, string> };
  const id = crypto.randomUUID();
  return {
    id: "guest/" + id,
    headers: {
      "Set-Cookie":
        "peremena_guest=" +
        id +
        "; HttpOnly; SameSite=Lax; Path=/; Max-Age=31536000" +
        (new URL(request.url).protocol === "https:" ? "; Secure" : ""),
    },
  };
}
export async function getOrders(request: Request) {
  const user = await owner(request);
  const list = await readReceipts(() => getDb()
    .select()
    .from(orders)
    .where(eq(orders.owner, user.id))
    .orderBy(desc(orders.number))
    .limit(100));
  return json(list, 200, user.headers);
}
export async function postOrder(request: Request) {
  const origin = request.headers.get("origin");
  if (
    origin &&
    (!URL.canParse(origin) ||
      new URL(origin).host !== new URL(request.url).host)
  )
    return json({ error: "Недопустимый источник запроса" }, 403);
  let body: {
    campusId?: string;
    requestId: string;
    slot: string;
    date: string;
    lines: Line[];
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return json({ error: "Некорректный заказ" }, 400);
  }
  if (
    !body ||
    !uuid.test(body.requestId) ||
    !Array.isArray(body.lines) ||
    !body.lines.length ||
    body.lines.length > 70 ||
    !slots.includes(body.slot)
  )
    return json({ error: "Проверьте корзину и время получения" }, 400);
  const campus =
    body.campusId === undefined ? defaultCampus : findCampus(body.campusId);
  if (!campus) return json({ error: "Выберите корпус из списка" }, 400);
  const day = dayForDate(body.date, campus.id);
  if (!day) return json({ error: "Для этой даты нет меню" }, 400);
  const lines = body.lines.map((l: Line) => describeLine(day, l));
  if (lines.some((l: unknown) => !l))
    return json({ error: "Состав заказа изменился. Проверьте корзину" }, 400);
  const validLines = lines.filter((l) => l !== null);
  const total = validLines.reduce(
    (sum: number, l: { qty: number; price: number }) => sum + l.qty * l.price,
    0,
  );
  const user = await owner(request);
  const db = getDb();
  const storedLines = JSON.stringify(validLines);
  const slotCount = db.$count(orders, and(
    eq(orders.owner, user.id), eq(orders.date, day.date),
    inArray(orders.slot, [slotStart(body.slot), body.slot]),
  ));
  for (;;) {
    await releaseExpiredCells(campus.id);
    const assigned = await db.select({
      pickupCode: orders.pickupCode,
      pickupCell: orders.pickupCell,
      date: orders.date,
      status: orders.status,
      createdAt: orders.createdAt,
    }).from(orders).where(and(
      eq(orders.campusId, campus.id),
      or(eq(orders.date, day.date), ne(orders.status, "collected")),
    ));
    const pickupCell = firstFreeCell(assigned);
    if (assigned.some((row) => isLegacyOrder(row) && (pickupCell || row.pickupCell))) {
      await assignLegacyCells(campus.id);
      continue;
    }
    const pickupCode = choosePickupCode(assigned.filter((row) => row.date === day.date));
    let inserted = false;
    if (pickupCell && pickupCode) {
      // Checking the limit in the insert makes concurrent checkouts share the same quota.
      const result = await db.run(sql`
        INSERT INTO ${orders} (owner, request_id, campus_id, menu_date, pickup_slot, lines, total, pickup_code, pickup_cell, created_at)
        SELECT ${user.id}, ${body.requestId}, ${campus.id}, ${day.date}, ${body.slot}, ${storedLines}, ${total}, ${pickupCode}, ${pickupCell}, ${Date.now()}
        WHERE ${slotCount} < ${maxOrdersPerSlot}
        ON CONFLICT DO NOTHING
      `);
      inserted = result.meta.changes > 0;
    }
    const slotIsFull = !inserted && (await slotCount) >= maxOrdersPerSlot;
    const [saved] = await db.select().from(orders)
      .where(and(eq(orders.owner, user.id), eq(orders.requestId, body.requestId)));
    if (saved) return json(asReceipt(saved), 201, user.headers);
    if (slotIsFull)
      return json({ error: slotLimitMessage }, 409, user.headers);
    if (!pickupCell || !pickupCode)
      return json({ error: pickupCell ? orderCodesFullMessage : cellsFullMessage }, 409, user.headers);
    // Another checkout claimed a reservation. Retry with the current availability.
  }
}
export async function kitchenOrders(campusId?: string) {
  return readReceipts(() => getDb()
    .select()
    .from(orders)
    .where(campusId ? eq(orders.campusId, campusId) : undefined)
    .orderBy(desc(ne(orders.status, "collected")), desc(isNotNull(orders.pickupCell)), desc(orders.number))
    .limit(100));
}
export async function advanceOrder(number: number, current: string) {
  if (current !== "ready" || !Number.isInteger(number)) return false;
  const now = Date.now();
  const updated = await getDb()
    .update(orders)
    .set({ status: "collected", pickupCell: null })
    .where(and(
      eq(orders.number, number),
      ne(orders.status, "collected"),
      isNotNull(orders.pickupCell),
      lte(orders.createdAt, now - readyAfter),
      or(eq(orders.createdAt, 0), gt(orders.createdAt, now - collectedAfter)),
    ))
    .returning({ number: orders.number });
  return updated.length === 1;
}
