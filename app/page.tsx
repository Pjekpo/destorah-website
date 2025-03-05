import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import ProductGridServer from "@/components/product-grid-server";
import CategoryTabs from "@/components/category-tabs";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      
      {/* Hero Section */}
      <section className="px-4 pt-4 sm:px-16 md:px-20 flex justify-center items-center w-full">
        <div className="bg-[#a6d37eec] flex justify-between rounded-2xl items-center w-full aspect-[6/2] relative overflow-hidden">
          <Image
            src="/destorah bg-image.png"
            alt=""
            objectFit="cover"
            objectPosition="center"
            layout="fill"
            className="z-[-1]"
          />
          <div className="flex flex-col w-[50%] gap-4 pl-12 ">
            <span className="text-4xl font-medium w-[80%] text-[#262626]">
              Taste of Home, Anywhere in the World
            </span>
            <span className="text-lg font-normal text-[#3B3B3B]">
              Enjoy Authentic Nigerian Food Products, Delivered to Your Doorstep
              – No Matter Where You Are!
            </span>
            <button className="bg-[#F5B937] text-[#FAFAFA] text-base font-medium rounded-xl px-8 py-3 mt-4 flex items-center justify-center w-fit">
              Explore Products
            </button>
          </div>
          <div className="flex items-center justify-center w-[50%] absolute right-0 bottom-0">
            <Image
              src="/foods destorah.png"
              alt="African food products"
              width={500}
              height={300}
              objectFit="contain"
              objectPosition="center"
              layout="responsive"
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-4 px-4 sm:py-14 sm:px-14 md:py-20 md:px-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center gap-4 mb-8 flex-wrap">
            <h2 className=" font-medium text-2xl sm:text-4xl">
              Shop by Category
            </h2>
            <CategoryTabs />
          </div>

          <ProductGridServer />
        </div>
      </section>

     
    </>
  );
}
