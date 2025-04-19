"use client";

import { Button } from "@/components/ui/button";

interface CategoryTabsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  setLoading: (loading: boolean) => void;
}

const CategoryTabs = ({
  categories,
  selectedCategory,
  onSelectCategory,
  setLoading,
}: CategoryTabsProps) => {
  const handleCategoryClick = (category: string) => {
    setLoading(true);
    onSelectCategory(category);
    setTimeout(() => setLoading(false), 3000); // Set loading to false after 3 seconds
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
