import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Destorah Foods - Shop now",
  description:
    "Shop authentic African food products delivered straight to your door",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <main className="flex min-h-screen flex-col bg-[#8BC34A]/10 overflow-x-hidden ">
          {children}
        </main>
      </body>
    </html>
  );
}

import './globals.css'