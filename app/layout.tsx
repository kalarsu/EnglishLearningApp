import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learn English with Dafu",
  description: "Learn real English with Dafu, one funny moment and one real phrase at a time.",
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
