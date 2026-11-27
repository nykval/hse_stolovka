export { campuses, defaultCampus, findCampus } from "./campuses";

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
  weekday: string;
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
  date: string;
  slot: string;
  lines: OrderLine[];
  total: number;
  status: string;
};
export const slots = Array.from({ length: 19 }, (_, i) => {
  const minute = 11 * 60 + 30 + i * 15;
  return (
    String(Math.floor(minute / 60)).padStart(2, "0") +
    ":" +
    String(minute % 60).padStart(2, "0")
  );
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
  collected: "Выдан",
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
export function dateForMenu(menu: Menu) {
  const moscow = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Moscow",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  return (
    menu.days.find((d) => d.date === moscow)?.date ??
    menu.days.find((d) => d.date === "2026-11-27")?.date ??
    menu.days[0].date
  );
}
export function formatNutrient(n: number) {
  return n.toLocaleString("ru-RU", { maximumFractionDigits: 2 });
}
