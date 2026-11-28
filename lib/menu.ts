export { campuses, defaultCampus, findCampus } from "./campuses";
export { cellsFullMessage, orderCodesFullMessage, firstFreeCell, pickupCellCount, orderProgress, readyAfter } from "./order-progress";
export { catalogForDay, dateForMenu, dayForDate, menuDatesForCampus } from "./menu-calendar";

export type Category = { id: string; name: string };
export type Dish = {
  id: string;
  name: string;
  category: string;
  price: number | null;
  weight: string;
  unit: string;
  ingredients: string;
  allergens: string[];
  nutrition: { protein: number; fat: number; carbs: number };
};
export type MealSet = {
  id: string;
  name: string;
  price: number;
  groups: { category: string; name: string; options: string[] }[];
};
export type Day = {
  date: string;
  sourceDate?: string;
  weekday: string;
  specialId?: string;
  items: Dish[];
  sets: MealSet[];
};
export type Menu = { categories: Category[]; days: Day[] };
export type Line = { id: string; choices: string[]; qty: number };
export type Cart = { date: string; lines: Line[] };
export type OrderLine = Line & { name: string; price: number; details: string };
export type Receipt = {
  campusId: string;
  number: number;
  pickupCode?: string | null;
  pickupCell: number | null;
  nextChangeIn: number | null;
  date: string;
  slot: string;
  lines: OrderLine[];
  total: number;
  status: string;
};
const pickupLetters = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";
export function choosePickupCode(orders: ReadonlyArray<{ pickupCode?: string | null }>) {
  const taken = new Set(orders.map((order) => order.pickupCode));
  const count = pickupLetters.length * 90;
  const start = crypto.getRandomValues(new Uint32Array(1))[0] % count;
  for (let offset = 0; offset < count; offset++) {
    const index = (start + offset) % count;
    const code = pickupLetters[Math.floor(index / 90)] + "-" + (10 + index % 90);
    if (!taken.has(code)) return code;
  }
  return null;
}
function clockTime(minute: number) {
  return (
    String(Math.floor(minute / 60)).padStart(2, "0") +
    ":" +
    String(minute % 60).padStart(2, "0")
  );
}
const slotMinutes = 15;
export const maxOrdersPerSlot = 2;
export const slotLimitMessage = `У вас уже есть ${maxOrdersPerSlot} заказа на это время. Выберите другой интервал.`;
// Earlier receipts stored only the start of the pickup interval.
export function slotStart(slot: string) {
  return slot.split("–", 1)[0];
}
export const slots = Array.from({ length: 19 }, (_, i) => {
  const start = 11 * 60 + 30 + i * slotMinutes;
  return `${clockTime(start)}–${clockTime(start + slotMinutes)}`;
});
export const featured = [
  "borscht",
  "turkey-julienne",
  "achuchuk",
  "moscow-cutlet",
  "chicken-noodles",
  "lentil-soup",
  "dill-potatoes",
  "apricot-compote",
  "pasta",
  "green-lobio",
  "vegetable-saute",
  "wheat-bread",
];
export const labels: Record<string, string> = {
  breakfast: "Завтраки",
  salads: "Салаты",
  soups: "Супы",
  mains: "Горячее",
  sides: "Гарниры",
  drinks: "Напитки",
  bread: "Хлеб",
};
export const statusNames: Record<string, string> = {
  received: "Принят",
  preparing: "Готовится",
  ready: "Готов к выдаче",
  collected: "Выдано",
};
export function lineKey(line: Line) {
  return [line.id, ...line.choices].join("|");
}
export function describeLine(day: Day, line: Line): OrderLine | null {
  if (
    !line ||
    typeof line.id !== "string" ||
    !Array.isArray(line.choices) ||
    !Number.isInteger(line.qty) ||
    line.qty < 1 ||
    line.qty > 30
  )
    return null;
  const set = day.sets.find((s) => s.id === line.id);
  if (set) {
    if (
      line.choices.length !== set.groups.length ||
      !set.groups.every((g, i) => g.options.includes(line.choices[i]))
    )
      return null;
    const details = line.choices
      .map((id) => day.items.find((x) => x.id === id)?.name)
      .join(" · ");
    return { ...line, name: set.name, price: set.price, details };
  }
  const dish = day.items.find((x) => x.id === line.id);
  if (!dish || dish.price === null || line.choices.length) return null;
  return {
    ...line,
    name: dish.name,
    price: dish.price,
    details: dish.weight + " " + dish.unit,
  };
}
export function dateText(date: string, weekday = false) {
  return new Intl.DateTimeFormat("ru-RU", {
    timeZone: "UTC",
    day: "numeric",
    month: "long",
    ...(weekday ? { weekday: "short" } : {}),
  }).format(new Date(date + "T12:00:00Z"));
}
export function formatNutrient(n: number) {
  return n.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
}
