import type React from "react";
import { Badge } from "@/components/ui/badge";

interface CategoryListProps {
  categories: string[];
  selectedCategories: string[];
  onSelectCategory: (category: string) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({
  categories,
  selectedCategories,
  onSelectCategory,
}) => {
  return (
    <div className="flex gap-2">
      {categories.map((category) => (
        <Badge
          key={category}
          variant={
            selectedCategories.includes(category) ? "default" : "outline"
          }
          className="cursor-pointer"
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </Badge>
      ))}
    </div>
  );
};
