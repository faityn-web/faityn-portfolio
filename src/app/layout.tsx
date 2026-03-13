import type { Metadata } from "next";
import { Inter, Noto_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const noto = Noto_Sans({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "2 хоногт вэбсайт хийж өгнө | Фрилансер вэб хөгжүүлэгч",
  description:
    "Бизнес болон хувь хүнд зориулсан орчин үеийн вэбсайтуудыг 2 хоногт хөгжүүлнэ. Бэлэн сайтууд, портфолио, захиалга.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "2 хоногт вэбсайт хийж өгнө",
    description:
      "Бизнес болон хувь хүнд зориулсан орчин үеийн вэбсайтуудыг 2 хоногт хөгжүүлнэ.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className="scroll-smooth">
      <body
        className={`${inter.variable} ${noto.variable} min-h-screen bg-background antialiased text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
