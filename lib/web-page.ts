import page from "../index.html?raw";
import { serverHtml } from "./server-html";

export function webPage(screen: "menu" | "kitchen") {
  return new Response(serverHtml(page, screen), {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
