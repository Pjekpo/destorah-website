"use client";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="w-full bg-[#6A6967] relative text-[#E6E6E6]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/destorah bg-image.png"
          alt="destorah bg-image"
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
          <Link href="/" className="relative w-24 h-24">
            <Image
              src="/android-chrome-192x192.png"
              alt="Destorah"
              layout="fill"
              objectFit="contain"
            />
          </Link>
          <h2 className="text-lg font-semibold">Destorah Foods</h2>
          <p className="text-sm max-w-sm">
            No. 12 Divine Crescent Drive, Odani, Elelenwo, Port Harcourt
          </p>
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm">
          {/* Apply for Jobs */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[#F5B937] font-semibold">Apply for Jobs</h3>
            <ul className="space-y-1">
              <li>Farm</li>
              <li>Our shop</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[#F5B937] font-semibold">Company</h3>
            <ul className="space-y-1">
              <li>Contact us</li>
              <li>Terms and Conditions</li>
              <li>Privacy Policies</li>
            </ul>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-2">
            <h3 className="text-[#F5B937] font-semibold">Socials</h3>
            <div className="flex gap-4 mt-1">
              <FaFacebook className="text-[#E6E6E6] hover:text-[#F5B937]" />
              <FaLinkedin className="text-[#E6E6E6] hover:text-[#F5B937]" />
              <FaXTwitter className="text-[#E6E6E6] hover:text-[#F5B937]" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
