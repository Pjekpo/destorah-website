"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check } from "lucide-react";
import ProductCard from "./productCard";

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
  showQuantityControls?: boolean;
}

export default function ProductGrid({
  products,
  showQuantityControls = false,
}: ProductGridProps) {
  return (
    <div className="flex flex-wrap sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 responsive gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          showQuantityControls={showQuantityControls}
        />
      ))}
    </div>
  );
}