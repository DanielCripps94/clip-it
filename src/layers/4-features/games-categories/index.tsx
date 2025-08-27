import { CategorySelector } from "@/layers/6-shared/category-container/facade";
import { useGetCategories } from "@/layers/6-shared/hooks/use-get-categories";
import type React from "react";
import { useState } from "react";

export const CategorySelectorComposite: React.FC = () => {
  const { data: categories, error, isLoading } = useGetCategories();
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleSelectCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  if (isLoading) return <div>Loading categories...</div>;
  if (error) return <div>Error loading categories</div>;
  if (!categories) return null;

  const categoriesArr = categories.map((category) => category.labl);

  console.log(categories);

  return (
    <CategorySelector
      categories={categoriesArr}
      selectedCategories={selectedCategories}
      onSelectCategory={handleSelectCategory}
    />
  );
};
