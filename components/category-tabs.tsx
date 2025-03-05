"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const categories = [
  { id: "all", name: "All" },
  { id: "oils-spices", name: "Oils & Spices" },
  { id: "our-collections", name: "Our Collections" },
  { id: "seasonal-products", name: "Seasonal Products" },
  { id: "vegetables", name: "Vegetables" },
]

export default function CategoryTabs() {
  const [activeCategory, setActiveCategory] = useState("all")

  return (
    <div className="flex overflow-x-auto border-y-[1px] py-2 border-y-[#416422] gap-2 scrollbar-hide">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={activeCategory === category.id ? "default" : "outline"}
          className="whitespace-nowrap"
          onClick={() => setActiveCategory(category.id)}
        >
          {category.name}
        </Button>
      ))}
    </div>
  );
}

