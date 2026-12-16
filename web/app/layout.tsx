import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { ConsoleSwitches } from "~/components/ConsoleSwitches/ConsoleSwitches";

import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Movie Search Case",
  description: "DEPT full-stack hiring case — a TMDB-backed movie search app.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <ConsoleSwitches />
      </body>
    </html>
  );
}
