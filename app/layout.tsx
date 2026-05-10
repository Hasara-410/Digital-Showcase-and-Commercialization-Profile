import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sigiriya GuideX | Smart Heritage Tourism Showcase",
  description:
    "Real-Time User Location Tracking and Explanation Map System for Heritage Site: A Case Study of Sigiriya",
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