
import { notFound } from "next/navigation";
import Image from "next/image";
import { getProductById, getProducts } from "@/lib/products";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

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

  return (
    <div className="pt-12 sm:px-16 md:px-20 container flex justify-start items-start flex-col mx-auto px-4 py-8">
      <Link
        href="/"
        className="relative flex justify-center items-center  bg-[#F2F2F2]  text-[#808080] text-xs rounded-xl font-normal p-3 gap-3 mb-6"
      >
        <span className="relative flex justify-center items-center w-fit">
          <Image alt="" src={"/arrow left.png"} height={10} width={5}></Image>
        </span>
        <span>Our Products</span>
      </Link>

      <div className="flex justify-start items-center gap-9 p-2 h-12 border-b-[1px] mb-6 w-full border-[#CCCCCC]">
        <button>Description</button>
        <button>Reviews</button>
        <button>Shipping and Delivery</button>
      </div>

      <div className="flex flex-wrap md:flex-nowrap w-full gap-6 justify-start items-start">
        <div className="flex bg-[#cccccc6b] h-96 rounded-lg relative  w-1/2 aspect-square">
          <Image
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            objectFit="contain"
            objectPosition="center"
            layout="fill"
            // className="rounded-lg"
          />
        </div>
        <div className="flex flex-col justify-start items-start w-1/2 ">
          <span className="font-normal text-2xl mb-4">{`${product.name} (${product.amount})`}</span>
          <span className="text-[#416422] font-medium text-4xl pb-8 border-b border-[#CCCCCC] flex w-full mb-4">
            {formatCurrency(product.price)}
          </span>
          <span className="font-normal pt-4 text-base text-[#545454]">
            {product.description}
          </span>
          <div className="flex flex-col justify-start items-start gap-4 font-normal text-xs text-[#545454] pt-4">
            {product.benefits.items.map((benefit, index) => (
              <span key={index} className="flex items-center gap-2">
                <span className="relative flex justify-center items-center w-4 h-4">
                  <Image alt="" src={"/green tick.png"} layout="fill"></Image>
                </span>
                <span>{benefit}</span>
              </span>
            ))}
          </div>
        </div>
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
