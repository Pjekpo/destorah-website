import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";

export default function SocialShare({ product }: { product: Product }) {
  const productUrl = `https://destorahfoods.com/products/${product.id}`;
  const productTitle = `${product.name} | Destorah Foods`;

  return (
    <div className="flex gap-6">
      {/* WhatsApp */}
      <Link
        href={`https://wa.me/?text=${encodeURIComponent(
          `Check out ${productTitle} on Destorah Foods: ${productUrl}`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-5 transtion-class hover:opacity-90 w-5"
      >
        <Image
          src="/wa.png"
          layout="fill"
          objectFit="contain"
          objectPosition="center"
          alt="WhatsApp"
        />
      </Link>

      {/* Facebook */}
      <Link
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          productUrl
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-5 transtion-class hover:opacity-90 w-5"
      >
        <Image
          src="/fb.png"
          layout="fill"
          objectFit="contain"
          objectPosition="center"
          alt="Facebook"
        />
      </Link>

      {/* LinkedIn */}
      <Link
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
          productUrl
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-5 transtion-class hover:opacity-90 w-5"
      >
        <Image
          src="/li.png"
          layout="fill"
          objectFit="contain"
          objectPosition="center"
          alt="LinkedIn"
        />
      </Link>

      {/* X (Twitter) */}
      <Link
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
          `Check out ${productTitle} on Destorah Foods`
        )}&url=${encodeURIComponent(productUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-5 transtion-class hover:opacity-90 w-5"
      >
        <Image
          src="/x.png"
          layout="fill"
          objectFit="contain"
          objectPosition="center"
          alt="X"
        />
      </Link>
    </div>
  );
}
