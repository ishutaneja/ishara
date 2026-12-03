import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ISHARA | Lifestyle, Accessories & Gifts",
  description: "Beautiful lifestyle accessories and thoughtful gifts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
