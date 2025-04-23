"use client";

import { Button } from "@/components/ui/button";
// import { useState } from "react";

interface CategoryTabsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  setLoading: (loading: boolean) => void;
}

function CategoryTabs ({
  categories,
  selectedCategory,
  onSelectCategory,
  setLoading,
}: CategoryTabsProps) {
  const handleCategoryClick = (category: string) => {
    setLoading(true);
    onSelectCategory(category); // Call the parent function to update the selected category
    setTimeout(() => setLoading(false), 1500); // Set loading to false after 3 seconds
  };

  return (
    <div className="flex w-full overflow-x-auto border-y-[1px] py-2 border-y-[#416422] gap-2 scrollbar-hide">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          className="whitespace-nowrap"
          onClick={() => handleCategoryClick(category)}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};

export default CategoryTabs;
