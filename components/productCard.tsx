"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react"; // Import useEffect
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";
import { Product, Review } from "@/types/product";
import ReviewStars from "./reviewStars";
import SkeletonProductCard from "@/components/productCardLoader";
import { motion, AnimatePresence } from 'framer-motion';


interface ProductCardProps {
  product: Product;
  showQuantityControls: boolean;
  detailedView: boolean;
  selectedTab: string;
}

const ProductCard = ({
  product,
  showQuantityControls,
  detailedView,
  selectedTab,
}: ProductCardProps) => {
  const [addedToCart, setAddedToCart] = useState(false);
  const [showText, setShowText] = useState(false);
  const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Retrieve cart items from localStorage
    const cartData = localStorage.getItem("cartItem");
    const cart: any[] = cartData ? JSON.parse(cartData) : [];
    const isProductInCart = cart.some(
      (item: { id: string }) => item.id === product.id
    );
    setAddedToCart(isProductInCart);
    setLoading(false);
  }, [product.id]);

  const handleAddToCart = () => {
    setShowText(true);
    setAddedToCart(true);
    setTimeout(() => setShowText(false), 3000); // Show text for 3 seconds

    // Add item to cart in localStorage
    const cartData = localStorage.getItem("cartItem");
    const cart: any[] = cartData ? JSON.parse(cartData) : [];
    const updatedCart = [...cart, { ...product, quantity }];
    // localStorage.setItem("cartItem", JSON.stringify(updatedCart));
    // After modifying the cart
    localStorage.setItem("cartItem", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("storage"));
  };

  const handleBuyNow = () => {
    //buy now functionality
  };

  const incrementQuantity = () => {
    setQuantity(quantity + 1);
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  if (loading) {
    return <SkeletonProductCard detailedView={detailedView } />;
  }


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
              <span className="text-[#416422] text-xs sm:text-sm">Added to Cart</span>
            ) : addedToCart ? (
              <Check className="h-4 w-4 mr-1 text-[#416422]" />
            ) : (
              <ShoppingCart className="h-4 w-4 mr-1" />
            )}
          </Button>
        )}
      </div>

      <div className="px-3 py-2 w-full md:w-1/2 flex flex-col justify-between items-start gap-2">
        {detailedView && (
          <>
            <h2 className="font-normal text-2xl text-[#262626]">{`${product.name} (${product.amount})`}</h2>
            <h2 className="font-medium text-4xl text-[#416422]">
              {formatCurrency(product.price)}
            </h2>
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
          <div className="flex flex-col items-start w-full gap-4 pt-4">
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
                <div className="flex w-full gap-4 mt-4">
                  <span
                    className={`bg-[#E6E6E6] text-[#808080] text-base font-medium rounded-xl w-full py-3 flex justify-center items-center transition-all duration-300 ${
                      addedToCart ? "add-to-cart-animation" : ""
                    }`}
                    onClick={handleAddToCart}
                  >
                    {addedToCart ? "Added to Cart" : "Add to Cart"}
                  </span>
                  <span
                    className="bg-[#F5B937] text-[#FAFAFA] text-base font-medium rounded-xl w-full py-3 flex justify-center items-center"
                    onClick={handleBuyNow}
                  >
                    Buy Now
                  </span>
                </div>
                <div className="flex mt-6">Share Product</div>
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
        <div className="sm:px-3 sm:py-2 p-1 absolute sm:bottom-4 bottom-2 left-1/2 transform -translate-x-1/2 bg-[#FAFAFA] flex w-[95%] sm:w-[90%] justify-between items-center gap-1 rounded-xl border-[1px] border-[#E6E6E6]">
          <div className="flex flex-col justify-center items-start">
            <h3 className="font-normal text-xs max-w-14 sm:max-w-full sm:text-base text-[#262626] truncate">
              {product.name}
            </h3>
            <span className="font-normal text-xs sm:text-xs text-[#808080]">
              {product.amount ? `(${product.amount})` : "(1Kg)"}
            </span>
          </div>
          <span className="font-medium text-xs sm:text-lg px-2 py-1 rounded-[5px] bg-[#DAEDCA] text-[#416422]">
            {formatCurrency(product.price)}
          </span>
        </div>
      )}
    </>
  );

  if (!detailedView && !showQuantityControls) {
    return (
      <Link
        href={`/products/${product.id}`}
        className="aspect-square border-[1px] w-full border-[#CCCCCC] rounded-lg relative overflow-hidden bg-[#cccccc59]"
      >
        {cardContent}
      </Link>
    );
  }

  if (detailedView && showQuantityControls && selectedTab === "Description") {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{opacity:0, x:-100}}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="flex w-full justify-start items-start gap-8 flex-wrap md:flex-nowrap"
        >
          {cardContent}
        </motion.div>
      </AnimatePresence>
    );
  }
  if (detailedView && showQuantityControls && selectedTab === "Reviews") {
    return <ReviewsComponent reviews={product.reviews} />;
  }
  if (
    detailedView &&
    showQuantityControls &&
    selectedTab === "Shipping and Delivery"
  ) {
    return <ShippingAndDeliveryComponent />;
  }
};

// ReviewsComponent
const ReviewsComponent = ({ reviews }: { reviews: Review[] }) => (
  <AnimatePresence mode="wait">
  <motion.div
    initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{opacity:0, x:100}}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
    className="flex justify-start items-start w-full gap-4"
  >
    <div className="flex flex-col w-full md:w-1/2 justify-start items-start bg-[#FFFFFF] rounded-xl border p-4 border-[#E6E6E6] relative -top-6">
      <button className="bg-[#F5B937] md:hidden text-[#FAFAFA] text-base font-normal rounded-xl px-6 sm:px-8 py-3 mt-4 flex items-center justify-center w-full mb-4">
        Add your Review
      </button>
      <div className="flex w-full flex-col border gap-3 border-[#E6E6E6] rounded-xl p-3">
        <div className="flex justify-start gap-2 sm:gap-4 items-center w-full">
          <span className="bg-[#FAFAFA] rounded-xl border border-[#E6E6E6] px-3 py-[2px] font-normal text-sm sm:text-base text-[#3B3B3B]">
            Verified Ratings
          </span>
          <span className="bg-[#FAFAFA] rounded-xl border border-[#E6E6E6] px-3 py-[2px] font-normal text-sm sm:text-base text-[#3B3B3B]">
            {`Reviews (${reviews.length})`}
          </span>
        </div>
        <div className="flex justify-start h-fit items-center gap-1 border-b-[1px] border-[#E6E6E6] pb-3">
          <span className="font-medium text-base">5.0</span>
          <ReviewStars rating={10} />
        </div>
      </div>
      {reviews ? (
        reviews.map((review, index) => (
          <div
            className="border-b-not-last-child gap-3 flex w-full justify-start items-start p-3"
            key={index}
          >
            <p className="bg-[#DAEDCA] border rounded-full border-[#A6D37E] h-12 w-12 flex items-center justify-center">
              {review.reviewer.charAt(0).toUpperCase()}
            </p>
            <div>
              <p className="text-base font-medium text-[#3B3B3B]">
                {review.reviewer}
              </p>
              <p className="text-[15px] font-normal text-[#545454]">
                {review.review}
              </p>

              <div className="flex justify-start h-fit items-center gap-1">
                <ReviewStars rating={review.rating} />
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="flex justify-center items-center h-24">
          No reviews yet
        </div>
      )}
    </div>
    <div className="hidden md:flex flex-col w-full max-w-96 justify-start items-start bg-[#FFFFFF] rounded-xl border p-4 border-[#E6E6E6] relative -top-6">
      <h2 className="text-[#000000] font-medium text-lg self-start">
        Add Review
      </h2>
      <form
        action="
      "
        method="post"
        className="flex flex-col gap-4 w-full justify-start items-start"
      >
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Email"
          className="w-full border-[#E6E6E6] rounded-xl border bg-[#FAFAFA] h-11 px-4"
        />
        <textarea
          name="review"
          id="review"
          placeholder="Write Review"
          className="w-full border-[#E6E6E6] rounded-xl border bg-[#FAFAFA] h-32 px-4"
        ></textarea>
        <span className="w-full">Add Ratings</span>
        <div className="flex gap-2 w-full">
          <ReviewStars rating={0} />
        </div>
        <button className="bg-[#F5B937] md:hidden text-[#FAFAFA] text-base font-normal rounded-xl px-6 sm:px-8 py-3 mt-4 flex items-center justify-center w-full mb-4">
          Add your Review
        </button>
      </form>
    </div>
  </motion.div>
  </AnimatePresence>
);

// ShippingAndDeliveryComponent

const ShippingAndDeliveryComponent = () => (
  <AnimatePresence mode="wait">
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{opacity:0, x:100}}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col justify-start items-start relative w-full md:w-1/2 -top-6 text-[#545454] font-normal text-base"
    >
      <p className="mb-4">
        Your order would be processed withing 24 working hours
      </p>
      <ul className="list-disc pl-6">
        <li>
          For prescription/change of lens, consider additional 1-3 working days
        </li>
        <li>Delivery times:</li>
        <ul className="list-disc pl-6">
          <li>Standard delivery: 1-3 working days</li>

          <li>Within Akwa Ibom: 1-2 working days</li>
          <li>Outside of Akwa Ibom: 2-5 working days</li>
          <li>Rest of the world: 3-7 working days</li>
        </ul>
        <li>
          We offer a simple 3 days exchange policy from the delivery date. If
          you wish to return or exhange an item, please follow the instructions
          in this Link
        </li>
      </ul>
    </motion.div>
  </AnimatePresence>
);


export default ProductCard;