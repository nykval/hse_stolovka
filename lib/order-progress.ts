export const pickupCellCount = 24;
export const cellsFullMessage = `Все ${pickupCellCount} ячейки в этом корпусе заняты. Попробуйте ещё раз, когда освободится ячейка.`;
export const orderCodesFullMessage = "На этот день закончились номера заказов.";

const stageInterval = 10_000;
const preparingAfter = stageInterval;
export const readyAfter = preparingAfter + stageInterval;
export const collectedAfter = readyAfter + stageInterval;

type StoredOrder = {
  createdAt: number;
  status: string;
  pickupCell: number | null;
};

export function firstFreeCell(orders: ReadonlyArray<{ pickupCell?: number | null }>) {
  const taken = new Set(orders.map((order) => order.pickupCell));
  for (let cell = 1; cell <= pickupCellCount; cell++) {
    if (!taken.has(cell)) return cell;
  }
  return null;
}

export function orderProgress(order: StoredOrder, now = Date.now()) {
  let status = order.status;
  let nextChangeIn: number | null = null;
  if (status !== "collected") {
    const age = now - order.createdAt;
    if (age < preparingAfter) {
      status = "received";
      nextChangeIn = preparingAfter - age;
    } else if (age < readyAfter) {
      status = "preparing";
      nextChangeIn = readyAfter - age;
    } else if (!order.createdAt || age < collectedAfter) {
      // Older orders can be waiting for a cell when migrating a full campus.
      status = order.pickupCell == null ? "preparing" : "ready";
      if (order.createdAt) nextChangeIn = collectedAfter - age;
    } else {
      status = "collected";
    }
  }
  return { status, pickupCell: status === "ready" ? order.pickupCell : null, nextChangeIn };
}
