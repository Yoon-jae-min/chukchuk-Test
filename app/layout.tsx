import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "척척밥상 - 공동구매",
  description: "척척밥상 공동구매 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}

