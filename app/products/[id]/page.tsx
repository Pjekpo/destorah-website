import { notFound } from "next/navigation";
import { getProductById, getProducts } from "@/lib/products";
import Link from "next/link";
import ProductCard from "@/components/productCard";
import Image from "next/image";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProductById(params.id);

  if (!product) {
    notFound();
  }

  const allProducts = await getProducts();
  const randomProducts = allProducts
    .filter((p) => p.id !== product.id) // Exclude the current product
    .sort(() => 0.5 - Math.random()) // Shuffle the array
    .slice(0, 4); // Select the first four products

  return (
    <div className="pt-12 pb-80 sm:px-16 md:px-20 container flex justify-start items-start flex-col mx-auto px-4">
      <Link
        href="/"
        className="relative flex justify-center items-center  bg-[#F2F2F2]  text-[#808080] text-xs rounded-xl font-normal p-3 gap-3 mb-6"
      >
        <span className="relative flex justify-center items-center w-fit">
          <Image alt="" src={"/arrow left.png"} height={10} width={5}></Image>
        </span>
        <span>Our Products</span>
      </Link>

      <div className="flex justify-start items-center gap-9 p-2 h-12 border-b-[1px] mb-6  border-[#CCCCCC] overflow-x-auto border-y-[1px] py-2  scrollbar-hide">
        <button className="whitespace-nowrap">Description</button>
        <button className="whitespace-nowrap">Reviews</button>
        <button className="whitespace-nowrap">Shipping and Delivery</button>
      </div>

      <div className="flex flex-wrap md:flex-nowrap w-full gap-6 justify-start items-start">
        <ProductCard
          product={product}
          showQuantityControls={true}
          detailedView={true}
        />
      </div>
      <span className="mt-20 py-6 font-medium text-2xl text-[#262626]">
        Shop Other Products
      </span>
      <div className="flex w-full flex-col sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 responsive gap-6">
        {randomProducts.map((randomProduct) => (
          <ProductCard
            key={randomProduct.id}
            product={randomProduct}
            showQuantityControls={false}
            detailedView={false}
          />
        ))}
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const products = await getProducts();

  return products.map((product) => ({
    id: product.id.toString(),
  }));
}
