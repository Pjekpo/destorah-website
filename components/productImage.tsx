import { useState } from "react";
import Image from "next/image";

export default function ProductImage({ product }: { product: any }) {
  const [imgSrc, setImgSrc] = useState(product.imageUrl || "/destorah placeHolder.png");

  return (
    <div className="relative w-full h-full">
      <Image
        src={imgSrc}
        alt={product.name || "Product image"}
        layout="fill"
        objectFit="contain"
        objectPosition="center"
        onError={() => setImgSrc("/destorah placeHolder.png")}
        priority
        quality={50}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
        className="rounded-xl"
      />
    </div>
  );
}
