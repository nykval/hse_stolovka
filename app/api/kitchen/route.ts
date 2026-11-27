import { findCampus } from "../../../lib/campuses";
import { env } from "cloudflare:workers";
import { advanceOrder, json, kitchenOrders } from "../../../lib/orders-server";
export const dynamic = "force-dynamic";
function permitted(request: Request) {
  const key = (env as { KITCHEN_KEY?: string }).KITCHEN_KEY;
  return key && request.headers.get("authorization") === "Bearer " + key;
}
export async function GET(request: Request) {
  if (!permitted(request)) return json({ error: "Нужен ключ кухни" }, 403);
  const campusId = new URL(request.url).searchParams.get("campus");
  if (campusId && !findCampus(campusId))
    return json({ error: "Неизвестный корпус" }, 400);
  return json(await kitchenOrders(campusId || undefined));
}
export async function POST(request: Request) {
  if (!permitted(request)) return json({ error: "Нужен ключ кухни" }, 403);
  const body = (await request.json().catch(() => null)) as {
    number: number;
    status: string;
  } | null;
  return body && (await advanceOrder(body.number, body.status))
    ? json({ ok: true })
    : json({ error: "Обновите список заказов" }, 409);
}
