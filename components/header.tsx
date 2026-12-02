"use client";
import Image from "next/image";
import Link from "next/link";
import { LinkComponent } from "./LinkComponent";
import { Hamburger } from "./Hamburger";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export const NavBar = () => {
  const [sideNavActive, setSideNavActive] = useState(false);
  const [cartItems, setCartItems] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const updateCartCount = () => {
      const cartData = JSON.parse(localStorage.getItem("cartItem") || "[]");
      const itemCount = cartData.reduce(
        (total: any, item: { quantity: any }) => total + item.quantity,
        0
      );
      setCartItems(itemCount);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    return () => window.removeEventListener("storage", updateCartCount);
  }, []);

  return (
    <>
      <nav className="w-full z-[9999] fixed p-2 px-5 md:px-10 xl:p-6 xl:px-20 flex justify-between items-center h-20 md:h-24 bg-white shadow-md">
        {/* Logo */}
        <Link href="/" className="w-10 h-10 sm:w-14 sm:h-14 relative">
          <Image
            src="/android-chrome-192x192.png"
            alt="Destorah"
            layout="fill"
            objectFit="contain"
            objectPosition="center"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-6">
          <LinkComponent path={""} color={"#F5B937"} text={"Home"} />
          <LinkComponent path={"about"} color={"#F5B937"} text={"About Us"} />
          <LinkComponent
            path={"contact"}
            color={"#F5B937"}
            text={"Contact Us"}
          />
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link
            href="/checkout"
            className="relative h-8 w-8 p-2 flex items-center justify-center bg-[#FADB99] rounded-full"
          >
            <span className="relative h-6 w-6">
              <Image
                alt="Cart"
                src="/cart.png"
                layout="fill"
                objectFit="contain"
                objectPosition="center"
              />
            </span>
            {cartItems > 0 && (
              <div className="absolute -top-2 -right-2 bg-[#416422] rounded-full w-5 h-5 flex items-center justify-center">
                <span className="text-white text-xs">
                  {cartItems < 10 ? cartItems : "10+"}
                </span>
              </div>
            )}
          </Link>

          {/* CTA */}
          <Link href="/" className="hidden md:flex">
            <button className="bg-[#F5B937] text-white text-base font-medium rounded-xl px-6 sm:px-8 py-3">
              Shop Now
            </button>
          </Link>

          {/* Hamburger */}
          <button
            onClick={() => setSideNavActive(!sideNavActive)}
            className="block md:hidden z-[10000]"
            aria-label="Toggle menu"
          >
            <Hamburger sidenavactive={!sideNavActive} color="black" />
          </button>
        </div>
      </nav>

      {/* Animated Mobile Sidebar */}
      <div
        className={clsx(
          "fixed top-0 left-0 w-full h-screen bg-white z-[9998] transition-transform duration-300 ease-in-out",
          sideNavActive ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="pt-24 px-6 flex flex-col gap-6 text-lg font-medium">
          <LinkComponent path={""} color={"#F5B937"} text={"Home"} />
          <LinkComponent path={"about"} color={"#F5B937"} text={"About Us"} />
          <LinkComponent
            path={"contact"}
            color={"#F5B937"}
            text={"Contact Us"}
          />
          <Link href="/" className="mt-4">
            <button className="bg-[#F5B937] text-white w-full py-2 rounded-xl">
              Shop Now
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};
