import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dyvora | Your AI Workforce",
  description:
    "Hire AI employees that work 24/7 to answer customers, capture leads, and grow your business.",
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