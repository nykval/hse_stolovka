import { getDb } from "../db";
import { orders } from "../db/schema";
import { and, eq, desc } from "drizzle-orm";
import { getChatGPTUser } from "../app/chatgpt-auth";
import menuData from "../data/menu.json";
import {
  defaultCampus,
  findCampus,
  describeLine,
  slots,
  type Line,
  type Menu,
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
  campusId: row.campusId,
  date: row.date,
  slot: row.slot,
  total: row.total,
  status: row.status,
  lines: JSON.parse(row.lines),
});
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
  const rows = await getDb()
    .select()
    .from(orders)
    .where(eq(orders.owner, user.id))
    .orderBy(desc(orders.number))
    .limit(100);
  return json(rows.map(asReceipt), 200, user.headers);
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
  const day = (menuData as Menu).days.find((d) => d.date === body.date);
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
  await db
    .insert(orders)
    .values({
      owner: user.id,
      requestId: body.requestId,
      campusId: campus.id,
      date: day.date,
      slot: body.slot,
      lines: JSON.stringify(lines),
      total,
    })
    .onConflictDoNothing();
  const [row] = await db
    .select()
    .from(orders)
    .where(
      and(eq(orders.owner, user.id), eq(orders.requestId, body.requestId)),
    );
  return json(asReceipt(row), 201, user.headers);
}
export async function kitchenOrders(campusId?: string) {
  const rows = await getDb()
    .select()
    .from(orders)
    .where(campusId ? eq(orders.campusId, campusId) : undefined)
    .orderBy(desc(orders.number))
    .limit(100);
  return rows.map(asReceipt);
}
export async function advanceOrder(number: number, current: string) {
  const states = ["received", "preparing", "ready", "collected"];
  const next = states[states.indexOf(current) + 1];
  if (!states.includes(current) || !next || !Number.isInteger(number))
    return false;
  const updated = await getDb()
    .update(orders)
    .set({ status: next })
    .where(and(eq(orders.number, number), eq(orders.status, current)))
    .returning({ number: orders.number });
  return updated.length === 1;
}
