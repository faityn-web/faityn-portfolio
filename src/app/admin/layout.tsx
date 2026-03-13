import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Админ панель | 2 хоногт вэбсайт",
  description: "Вэбсайт удирдлагын админ панель.",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
