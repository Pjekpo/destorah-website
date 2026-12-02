import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import Link from "next/link";
import Image from "next/image";
import TabsComponent from "@/components/TabsComponent";

const SITE_URL = "https://www.destorah.com";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const { product } = await getProductById(params.id);
  if (!product) return { title: "Product not found | Destorah Foods" };

  const title = `${product.name}${product.amount ? ` (${product.amount})` : ""} | Destorah Foods`;
  const description = `Buy ${product.name} from Destorah Foods. ${product.description}`.slice(0, 155);
  const image = product.imageUrl || "/android-chrome-512x512.png";

  return {
    title,
    description,
    alternates: { canonical: `/products/${product.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/products/${product.id}`,
      type: "website",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { product, products } = await getProductById(params.id);
  if (!product) notFound();

  const randomProducts = products
    .filter((p) => p.id !== product.id) // Exclude current product
    .sort(() => 0.5 - Math.random()) // Shuffle
    .slice(0, 4); // Pick 4

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.imageUrl?.startsWith("/")
      ? `${SITE_URL}${encodeURI(product.imageUrl)}`
      : product.imageUrl,
    brand: { "@type": "Brand", name: "Destorah Foods" },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "NGN",
      availability:
        Number(product.stock) > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/products/${product.id}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="pt-12 pb-40 sm:px-16 md:px-20 container flex justify-start items-start flex-col mx-auto px-4">
        <Link
          scroll={false}
          href="/"
          className="relative flex justify-center items-center bg-[#F2F2F2] text-[#808080] text-xs rounded-xl font-normal p-3 gap-3 mb-6"
        >
          <span className="relative flex justify-center items-center w-fit">
            <Image alt="" src={"/arrow left.png"} height={10} width={5} />
          </span>
          <span>Our Products</span>
        </Link>

        <TabsComponent product={product} randomProducts={randomProducts} />
      </div>
    </>
  );
}
