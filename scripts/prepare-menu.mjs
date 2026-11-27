import { build } from "esbuild";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const menu = JSON.parse(await readFile(join(root, "data/menu.json"), "utf8"));
const ids = new Set(
  menu.days.flatMap((day) => day.items.map((dish) => dish.id)),
);
const photos = Object.fromEntries(
  await Promise.all(
    [...ids].map(async (id) => {
      const filename = id === "green-lobio" ? "lobio" : id;
      await access(join(root, "public/assets/food", filename + ".webp"));
      return [id, filename];
    }),
  ),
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
