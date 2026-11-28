import { build } from "esbuild";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { photoBackdrop } from "./food-backdrops.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const menu = JSON.parse(await readFile(join(root, "data/menu.json"), "utf8"));
const specials = JSON.parse(await readFile(join(root, "data/daily-specials.json"), "utf8"));
const shabolovka = JSON.parse(await readFile(join(root, "data/shabolovka-menu.json"), "utf8"));
const ids = new Set(
  menu.days.flatMap((day) => day.items.map((dish) => dish.id)),
);
const photos = {};
const backdrops = [];
const photoDirectory = join(root, "public/assets/food");
async function listHeroPhotos(directory) {
  return (await readdir(directory))
    .filter((file) => file.endsWith(".webp"))
    .map((file) => file.slice(0, -5))
    .sort();
}
const heroDirectory = join(root, "public/assets/hero");
const heroPhotos = await listHeroPhotos(heroDirectory);
const mobileHeroPhotos = await listHeroPhotos(join(heroDirectory, "mobile"));
for (const special of specials) {
  ids.add(special.id);
}
const menuPhotoFiles = new Set(await readdir(join(photoDirectory, "menu-1000")));
for (const day of shabolovka.days) {
  for (const dish of day.items) {
    if (menuPhotoFiles.has(dish.id + ".webp")) ids.add(dish.id);
  }
}
for (const id of ids) {
  const filename = `menu-1000/${id}`;
  const file = join(photoDirectory, filename + ".webp");
  backdrops.push(await photoBackdrop(file, id, filename));
  photos[id] = filename;
}
for (const day of shabolovka.days) {
  for (const dish of day.items) {
    if (!photos[dish.id] && dish.photoId) photos[dish.id] = photos[dish.photoId];
  }
}
await writeFile(
  join(root, "public/food-backdrops.css"),
  backdrops.join("\n") + "\n",
);
await build({
  absWorkingDir: root,
  stdin: {
    contents:
      'export {default as menu} from "./data/menu.json"; export * from "./lib/menu.ts";' +
      "export const photos = " +
      JSON.stringify(photos) + "; export const heroPhotos = " +
      JSON.stringify(heroPhotos) + "; export const mobileHeroPhotos = " +
      JSON.stringify(mobileHeroPhotos) + ";",
    resolveDir: root,
    sourcefile: "catalogue.js",
  },
  bundle: true,
  format: "iife",
  globalName: "PeremenaCatalog",
  target: "es2020",
  charset: "utf8",
  banner: {
    js: "// Каталог для автономного запуска. Источники: data/menu.json и lib/menu.ts.",
  },
  outfile: "public/menu.js",
});
