import type { Metadata } from "next";
import { SITE, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Destorah Foods in Elelenwo, Port Harcourt, to order palm oil, cassava flour and fufu or ask about delivery.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

  return (
    <>
      <h1>Contact Destorah Foods</h1>
      <p>Get in touch to place an order, ask about delivery or make a wholesale enquiry.</p>

      <h2>Visit or write to us</h2>
      <address className="not-italic mb-4">{fullAddress}</address>

      {(SITE.phone || SITE.whatsapp || SITE.email) && (
        <ul>
          {SITE.phone && (
            <li>
              Phone: <a href={`tel:${SITE.phone}`}>{SITE.phone}</a>
            </li>
          )}
          {SITE.whatsapp && (
            <li>
              WhatsApp:{" "}
              <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">
                Chat with us
              </a>
            </li>
          )}
          {SITE.email && (
            <li>
              Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
          )}
        </ul>
      )}

      <div className="mt-8 rounded-xl overflow-hidden border border-[#CCCCCC] aspect-video">
        <iframe
          title="Map showing Destorah Foods location in Elelenwo, Port Harcourt"
          src={mapSrc}
          className="w-full h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  );
}
