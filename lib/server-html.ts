export function serverHtml(page: string, screen: "menu" | "kitchen") {
  return page
    .replace('data-orders="local"', 'data-orders="server"')
    .replace('data-screen="menu"', 'data-screen="' + screen + '"')
    .replaceAll("./public/", "/");
}
