import menu from "../data/menu.json";
import shabolovkaMenu from "../data/shabolovka-menu.json";
import specials from "../data/daily-specials.json";
import type { Day, MealSet } from "./menu";

const published = new Map<string, Day>(menu.days.map((day) => [day.date, day]));
const templates = menu.days.filter((day) => day.date >= "2026-11-23" && day.date <= "2026-11-28");
const breakfasts = templates[0].items.filter((dish) => dish.category === "breakfast");
const weekdays = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
const weekStart = Date.UTC(2026, 10, 30);
const dayMs = 86_400_000;
const shabolovkaDays = new Map<string, Day>();
for (const week of [-1, 0, 1]) {
  for (const source of shabolovkaMenu.days) {
    const date = new Date(Date.parse(source.date) + week * 7 * dayMs).toISOString().slice(0, 10);
    shabolovkaDays.set(date, { ...source, date, sourceDate: source.date });
  }
}

export function menuDatesForCampus(campusId: string) {
  return campusId === "shabolovka26-28" ? [...shabolovkaDays.keys()] : [];
}

export function catalogForDay(day: Day) {
  const dishes = new Map(day.items.map((dish) => [dish.id, dish]));
  const catalog = day.sourceDate ? shabolovkaMenu.days.flatMap((entry) => entry.items)
    : [...menu.days.flatMap((entry) => entry.items), ...specials];
  for (const dish of catalog) {
    if (!dishes.has(dish.id)) dishes.set(dish.id, dish);
  }
  return dishes;
}

function rotate<T>(items: T[], index: number): T {
  return items[((index % items.length) + items.length) % items.length];
}

export function dayForDate(date: unknown, campusId?: string): Day | undefined {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  const existing = (campusId === "shabolovka26-28" && shabolovkaDays.get(date)) || published.get(date);
  if (existing) return existing;
  const midnight = new Date(date + "T00:00:00Z");
  const weekday = midnight.getUTCDay();
  if (!weekday || midnight.toISOString().slice(0, 10) !== date) return;

  const week = Math.floor((midnight.getTime() - weekStart) / (7 * dayMs));
  const serviceDay = week * weekdays.length + weekday - 1;
  const special = rotate(specials, weekday - 1 + week);
  const morning = Array.from({ length: 4 }, (_, i) => rotate(breakfasts, serviceDay * 4 + i));
  const items = [special, ...morning.filter((dish) => dish.id !== special.photoId)];
  // Rotate each course separately, keeping its published Fix and Mix choices together.
  const sets: MealSet[] = templates[0].sets.map((set) => ({ ...set, groups: [] }));
  for (const [index, group] of templates[0].sets[0].groups.entries()) {
    const source = rotate(templates, weekday - 1 + index + week * (index + 1));
    items.push(...source.items.filter((dish) => dish.category === group.category && dish.id !== special.photoId));
    for (const set of sets) {
      const sourceSet = source.sets.find((s) => s.id === set.id)!;
      const sourceGroup = sourceSet.groups.find((g) => g.category === group.category)!;
      const options = sourceGroup.options.map((id) => id === special.photoId ? special.id : id);
      if (set.id === "mix" && group.category === special.category && !options.includes(special.id))
        options.unshift(special.id);
      set.groups.push({ ...sourceGroup, options });
    }
  }
  return { date, weekday: weekdays[weekday - 1], items, sets, specialId: special.id };
}

export function dateForMenu(now = new Date()) {
  const date = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Moscow", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(now);
  const midnight = new Date(date + "T00:00:00Z");
  if (midnight.getUTCDay() === 0) midnight.setUTCDate(midnight.getUTCDate() + 1);
  return midnight.toISOString().slice(0, 10);
}
