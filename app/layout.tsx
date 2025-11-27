import type React from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Destorah Foods - Authentic African Food Products",
  description:
    "Shop authentic African food products delivered straight to your door",
  generator: "v0.dev",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/android-chrome-192x192.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "16x16", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} relative overflow-x-hidden overflow-y-scroll min-h-screen flex-col bg-[#8BC34A]/10`}
      >
        {children}
        <Footer />
      </body>
    </html>
  );
}
