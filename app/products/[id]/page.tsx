import { getProductById, getProducts } from "@/lib/products";
import Link from "next/link";
import Image from "next/image";
import TabsComponent from "@/components/TabsComponent";




export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProductById(params.id);

  if (!product) {
    return {
      notFound: true,
    };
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

      <TabsComponent product={product} randomProducts={randomProducts} />

      
    </div>
  );
}
