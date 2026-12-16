import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { cn } from "@/lib/utils";

// avoids downloading from Google Fonts at build/dev time, which is unreliable on some networks.
const inter = localFont({
  src: "./fonts/inter-latin-var.woff2",
  variable: "--font-sans",
  weight: "100 900",
});

const fraunces = localFont({
  src: "./fonts/fraunces-latin-var.woff2",
  variable: "--font-serif",
  weight: "100 900",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-var.woff2",
  variable: "--font-mono",
  weight: "100 800",
});

export const metadata: Metadata = {
  title: "Charlotte Wu",
  description:
    "Portfolio of Yufei (Charlotte) Wu — Computer Science student exploring machine learning, distributed systems, and software engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background font-sans text-foreground",
          inter.variable,
          fraunces.variable,
          jetbrains.variable,
        )}
      >
        {children}
      </body>
    </html>
  );
}
