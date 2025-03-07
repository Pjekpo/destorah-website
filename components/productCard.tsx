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

  const handleBuyNow = () => {
    // Implement the buy now functionality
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
    <>
      <div
        className={`relative ${
          detailedView
            ? "w-full md:w-1/2 h-96 border-[1px] border-[#CCCCCC] rounded-lg relative overflow-hidden bg-[#cccccc59]"
            : "aspect-square"
        }`}
      >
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
              <span className="text-[#416422]">Added to Cart</span>
            ) : addedToCart ? (
              <Check className="h-4 w-4 mr-1 text-[#416422]" />
            ) : (
              <ShoppingCart className="h-4 w-4 mr-1" />
            )}
          </Button>
        )}
      </div>

      <div className="px-3 py-2 w-full md:w-1/2 flex flex-col justify-between items-start gap-2">
        {detailedView ? (
          <>
            <h2 className="font-normal text-2xl text-[#262626]">{`${product.name} (${product.amount})`}</h2>
            <h2 className="font-medium text-4xl text-[#416422]">
              {formatCurrency(product.price)}
            </h2>
          </>
        ) : (
          <>
            <h3 className={`"font-normal text-base text-[#262626] truncate"`}>
              {product.name}
            </h3>
            <span className="font-normal text-xs text-[#808080]">
              {product.amount ? `(${product.amount})` : "(1Kg)"}
            </span>
            <span className="font-medium text-lg px-2 py-1 rounded-[5px] bg-[#DAEDCA] text-[#416422]">
              {formatCurrency(product.price)}
            </span>
          </>
        )}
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
          <div className="flex flex-col items-start gap-4 pt-4">
            <div className="flex items-center gap-0 rounded-sm border border-[#CCCCCC] pt-0">
              <button
                className="bg-[#F2F2F2] border-r border-[#CCCCCC] text-[#3B3B3B] text-base font-medium px-4 py-2"
                onClick={(e) => {
                  e.preventDefault();
                  decrementQuantity();
                }}
              >
                -
              </button>
              <span className="bg-[#F2F2F2] border-r border-[#CCCCCC] text-[#3B3B3B] text-base font-medium rounded-none px-4 py-2">
                {quantity}
              </span>
              <button
                className="bg-[#F2F2F2] text-[#3B3B3B] text-base font-medium rounded-sm px-4 py-2"
                onClick={(e) => {
                  e.preventDefault();
                  incrementQuantity();
                }}
              >
                +
              </button>
            </div>
            {detailedView && (
              <>
                <div className="flex gap-4 mt-4">
                  <button
                    className={`bg-[#E6E6E6] text-[#808080] text-base font-medium rounded-xl px-6 sm:px-8 py-3 max-w-40 flex justify-center items-center transition-all duration-300 ${
                      addedToCart ? "add-to-cart-animation" : ""
                    }`}
                    onClick={handleAddToCart}
                  >
                    {addedToCart ? "Added to Cart" : "Add to Cart"}
                  </button>
                  <button
                    className="bg-[#F5B937] text-[#FAFAFA] text-base font-medium rounded-xl px-6 sm:px-8 py-3 max-w-40 flex justify-center items-center"
                    onClick={handleBuyNow}
                  >
                    Buy Now
                  </button>
                </div>
                <div className="flex  mt-6">Share Product</div>
                <div className="flex gap-6 mt-4">
                  <Link href={"/"} className="relative h-4 w-4">
                    <Image
                      src="/wa.png"
                      layout="fill"
                      objectFit="contain"
                      objectPosition="center"
                      alt="WhatsApp"
                    ></Image>
                  </Link>
                  <Link href={"/"} className="relative h-4 w-4">
                    <Image
                      src="/fb.png"
                      layout="fill"
                      objectFit="contain"
                      objectPosition="center"
                      alt="Facebook"
                    ></Image>
                  </Link>
                  <Link href={"/"} className="relative h-4 w-4">
                    <Image
                      src="/li.png"
                      layout="fill"
                      objectFit="contain"
                      objectPosition="center"
                      alt="LinkedIn"
                    ></Image>
                  </Link>
                  <Link href={"/"} className="relative h-4 w-4">
                    <Image
                      src="/x.png"
                      layout="fill"
                      objectFit="contain"
                      objectPosition="center"
                      alt="X"
                    ></Image>
                  </Link>
                </div>
              </>
            )}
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
    </>
  );

  return detailedView ? (
    <div className="flex justify-start items-start gap-6 flex-wrap md:flex-nowrap w-full">
      {cardContent}
    </div>
  ) : (
    <Link href={`/products/${product.id}`}>
      <div
        className={`flex border-[1px] border-[#CCCCCC] rounded-lg relative overflow-hidden bg-[#cccccc59] cursor-pointer aspect-square`}
      >
        {cardContent}
      </div>
    </Link>
  );
}