"use client";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { SITE } from "@/lib/site";

const socialLinks = [
  { href: SITE.socials.facebook, label: "Facebook", Icon: FaFacebook },
  { href: SITE.socials.instagram, label: "Instagram", Icon: FaInstagram },
  { href: SITE.socials.linkedin, label: "LinkedIn", Icon: FaLinkedin },
  { href: SITE.socials.x, label: "X (Twitter)", Icon: FaXTwitter },
].filter((s) => s.href);

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#6A6967] relative text-[#E6E6E6]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/destorah bg-image.png"
          alt=""
          layout="fill"
          objectFit="cover"
          objectPosition="center"
          className="opacity-10"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 py-10 flex flex-col gap-10 lg:flex-row lg:justify-between">
        {/* Logo + Address */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
          <Link href="/" className="relative w-24 h-24" aria-label="Destorah Foods home">
            <Image
              src="/android-chrome-192x192.png"
              alt="Destorah Foods logo"
              layout="fill"
              objectFit="contain"
            />
          </Link>
          <h2 className="text-lg font-semibold">{SITE.name}</h2>
          <address className="text-sm max-w-sm not-italic flex flex-col gap-1">
            <span>
              {SITE.address.street}, {SITE.address.city}
            </span>
            {SITE.phone && (
              <a href={`tel:${SITE.phone}`} className="hover:text-[#F5B937]">
                {SITE.phone}
              </a>
            )}
            {SITE.email && (
              <a href={`mailto:${SITE.email}`} className="hover:text-[#F5B937]">
                {SITE.email}
              </a>
            )}
          </address>
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm">
          <nav className="flex flex-col gap-2" aria-label="Shop">
            <h3 className="text-[#F5B937] font-semibold">Shop</h3>
            <ul className="space-y-1">
              <li><Link href="/#shop" className="hover:text-[#F5B937]">All products</Link></li>
              <li><Link href="/about" className="hover:text-[#F5B937]">About us</Link></li>
              <li><Link href="/checkout" className="hover:text-[#F5B937]">Your cart</Link></li>
            </ul>
          </nav>

          <nav className="flex flex-col gap-2" aria-label="Company">
            <h3 className="text-[#F5B937] font-semibold">Company</h3>
            <ul className="space-y-1">
              <li><Link href="/contact" className="hover:text-[#F5B937]">Contact us</Link></li>
              <li><Link href="/terms" className="hover:text-[#F5B937]">Terms and Conditions</Link></li>
              <li><Link href="/privacy" className="hover:text-[#F5B937]">Privacy Policy</Link></li>
            </ul>
          </nav>

          {(socialLinks.length > 0 || SITE.whatsapp) && (
            <div className="flex flex-col gap-2">
              <h3 className="text-[#F5B937] font-semibold">Socials</h3>
              <div className="flex gap-4 mt-1">
                {SITE.whatsapp && (
                  <a
                    href={`https://wa.me/${SITE.whatsapp}`}
                    aria-label="WhatsApp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp className="text-[#E6E6E6] hover:text-[#F5B937]" />
                  </a>
                )}
                {socialLinks.map(({ href, label, Icon }) => (
                  <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                    <Icon className="text-[#E6E6E6] hover:text-[#F5B937]" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 px-6 md:px-12 lg:px-20 py-4 text-xs text-center lg:text-left">
        © {year} {SITE.name}
        {SITE.rcNumber && <> · RC {SITE.rcNumber}</>}
      </div>
    </footer>
  );
}
