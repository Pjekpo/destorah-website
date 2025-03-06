"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";

interface Category {
  id: string;
  name: string;
}

interface Product {
  id: string;
  name: string;
  description: string | null; // Allow description to be string or null
  amount?: string; // Make amount optional
  price: number;
  imageUrl: string;
  categoryId: string;
  stock: number;
  category: Category;
}

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="flex flex-wrap sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 responsive gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const [addedToCart, setAddedToCart] = useState(false);
  const [showText, setShowText] = useState(false);

  const handleAddToCart = () => {
    setShowText(true);
    setAddedToCart(true);
    setTimeout(() => setShowText(false), 3000); // Show text for 3 seconds
    setTimeout(() => setAddedToCart(false), 5000); // Reset after 5 seconds
  };

  return (
    <Link href={`/products/${product.id}`}>
      <div className="flex w-full h-full aspect-square border-[1px] border-[#CCCCCC] rounded-lg overflow-hidden bg-[#cccccc59] cursor-pointer">
        <div className="relative aspect-square">
          <Image
            src={product.imageUrl || "/placeholder.svg"}
            alt={product.name}
            layout="fill"
            objectFit="contain"
            objectPosition="center"
          />
          <Button
            size="sm"
            variant="ghost"
            className={`absolute md:top-2 right-4 top-4 md:left-2 h-8 p-0 transition-all duration-500 ${
              showText ? "w-auto px-4" : "w-8"
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleAddToCart();
            }}
          >
            {showText ? (
              <span className="text-green-600">Added to Cart</span>
            ) : addedToCart ? (
              <Check className="h-4 w-4 mr-1 text-green-600" />
            ) : (
              <ShoppingCart className="h-4 w-4 mr-1" />
            )}
          </Button>
          <div className="px-3 py-2 absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#FAFAFA] flex w-[90%] justify-between items-center gap-2 rounded-xl border-[1px] border-[#E6E6E6]">
            <div className="flex flex-col justify-center items-start">
              <h3 className="font-normal text-base text-[#262626] truncate">
                {product.name}
              </h3>
              <span className="font-normal text-xs text-[#808080]">
                {product.amount ? `(${product.amount})` : "(1Kg)"}
              </span>
            </div>
            <span className="font-medium text-lg px-2 py-1 rounded-[5px] bg-[#DAEDCA] text-[#416422]">
              {formatCurrency(product.price)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
