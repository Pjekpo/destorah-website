"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  showQuantityControls?: boolean;
  detailedView?: boolean;
}

export default function ProductCard({ product, showQuantityControls = false, detailedView = false }: ProductCardProps) {
  const [addedToCart, setAddedToCart] = useState(false);
  const [showText, setShowText] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    setShowText(true);
    setAddedToCart(true);
    setTimeout(() => setShowText(false), 3000); // Show text for 3 seconds
    setTimeout(() => setAddedToCart(false), 5000); // Reset after 5 seconds
  };

  const incrementQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const cardContent = (
    <div className={`flex ${detailedView ? "flex-col" : "w-full h-full aspect-square"} border-[1px] border-[#CCCCCC] relative rounded-lg overflow-hidden bg-[#cccccc59] cursor-pointer`}>
      <div className={`relative ${detailedView ? "w-full h-96" : "aspect-square"}`}>
        <Image
          src={product.imageUrl || "/placeholder.svg"}
          alt={product.name}
          layout="fill"
          objectFit="contain"
          objectPosition="center"
        />
        {!detailedView && (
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
        )}
      </div>
      <div className="px-3 py-2 flex flex-col justify-between items-start gap-2">
        <h3 className="font-normal text-base text-[#262626] truncate">
          {product.name}
        </h3>
        <span className="font-normal text-xs text-[#808080]">
          {product.amount ? `(${product.amount})` : "(1Kg)"}
        </span>
        <span className="font-medium text-lg px-2 py-1 rounded-[5px] bg-[#DAEDCA] text-[#416422]">
          {formatCurrency(product.price)}
        </span>
        {detailedView && (
          <>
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
          </>
        )}
        {showQuantityControls && (
          <div className="flex items-center gap-4 pt-4">
            <button
              className="bg-[#F5B937] text-[#FAFAFA] text-base font-medium rounded-xl px-4 py-2"
              onClick={(e) => {
                e.preventDefault();
                decrementQuantity();
              }}
            >
              -
            </button>
            <span className="font-medium text-xl">{quantity}</span>
            <button
              className="bg-[#F5B937] text-[#FAFAFA] text-base font-medium rounded-xl px-4 py-2"
              onClick={(e) => {
                e.preventDefault();
                incrementQuantity();
              }}
            >
              +
            </button>
          </div>
        )}
      </div>
      {!detailedView && (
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
      )}
    </div>
  );

  return detailedView ? cardContent : <Link href={`/products/${product.id}`}>{cardContent}</Link>;
}