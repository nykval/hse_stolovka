import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Столовка · Столовые ВШЭ",
  description:
    "Меню и учебные предзаказы в столовых московских корпусов ВШЭ.",
  icons: { icon: "/favicon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
