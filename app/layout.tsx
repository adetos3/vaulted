import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vaulted — Preserve Wealth",
  description:
    "Vaulted is a pure Store of Value token on TON — scarce by design and built for long-term holders.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
