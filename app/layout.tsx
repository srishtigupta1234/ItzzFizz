import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ItzzFizz Digital - Hero Section",
  description: "Scroll-driven hero section animation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
