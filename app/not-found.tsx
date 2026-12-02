import Link from "next/link";
import { NavBar } from "@/components/header";

export default function NotFound() {
  return (
    <>
      <NavBar />
      <main className="pt-40 pb-32 px-4 flex flex-col items-center text-center gap-4">
        <h1 className="text-3xl sm:text-4xl font-medium text-[#262626]">
          Page not found
        </h1>
        <p className="text-[#3B3B3B] max-w-md">
          The page you are looking for does not exist or has moved.
        </p>
        <Link
          href="/#shop"
          className="bg-[#F5B937] text-[#FAFAFA] font-medium rounded-xl px-8 py-3 mt-4"
        >
          Shop All Products
        </Link>
      </main>
    </>
  );
}
