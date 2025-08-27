"use client";

import { CategoryList } from "../ui/category-list";
import { ScrollableContainer } from "../ui/scrollable-container";

interface CategorySelectorProps {
  categories: string[];
  selectedCategories: string[];
  onSelectCategory: (category: string) => void;
}

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  categories,
  selectedCategories,
  onSelectCategory,
}) => {
  return (
    <ScrollableContainer>
      <CategoryList
        categories={categories}
        selectedCategories={selectedCategories}
        onSelectCategory={onSelectCategory}
      />
    </ScrollableContainer>
  );
};
