import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smift",
  description:
    "Public Smift demo front door for governed agentic workflows and redacted evidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
