import { build } from "esbuild";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { photoBackdrop } from "./food-backdrops.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const menu = JSON.parse(await readFile(join(root, "data/menu.json"), "utf8"));
const ids = new Set(
  menu.days.flatMap((day) => day.items.map((dish) => dish.id)),
);
const replacementIds = new Set(menu.days.flatMap((day) =>
  day.sets.flatMap((set) => set.groups.filter((group) => group.options.length > 1).flatMap((group) => group.options))
));
const photos = {};
const backdrops = [];
for (const id of ids) {
  const filename = `hse/${id}`;
  const file = join(root, "public/assets/food", filename + ".webp");
  backdrops.push(await photoBackdrop(file, filename, replacementIds.has(id)));
  photos[id] = filename;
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
      JSON.stringify(photos) +
      ";",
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
