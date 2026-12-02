import type React from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Footer from "@/components/footer";
import { SITE } from "@/lib/site";

const montserrat = Montserrat({ subsets: ["latin"] });

const title = "Destorah Foods | Nigerian Palm Oil & Fufu, Port Harcourt";
const description =
  "Buy farm-fresh Nigerian palm oil, cassava flour and fufu from Destorah Foods in Port Harcourt. Order online for delivery to your door.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: title, template: "%s | Destorah Foods" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_NG",
    type: "website",
    images: [{ url: "/android-chrome-512x512.png", width: 512, height: 512 }],
  },
  twitter: { card: "summary", title, description },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/android-chrome-512x512.png`,
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.region,
    addressCountry: SITE.address.country,
  },
  ...(SITE.phone && { telephone: SITE.phone }),
  ...(SITE.email && { email: SITE.email }),
  sameAs: Object.values(SITE.socials).filter(Boolean),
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
