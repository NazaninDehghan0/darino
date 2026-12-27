import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دارینو | هر چیزی لازم داری، اجاره کن!",
  description: "از دوربین حرفه‌ای تا تجهیزات کمپینگ؛ چیزهای بیشتری را تجربه کن، با هزینه‌ای کمتر. بازارگاه اجاره کالا در دارینو.",
  openGraph: { title: "دارینو | هر چیزی لازم داری، اجاره کن!", description: "چیزهای بیشتری را تجربه کن، با هزینه‌ای کمتر.", locale: "fa_IR", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
