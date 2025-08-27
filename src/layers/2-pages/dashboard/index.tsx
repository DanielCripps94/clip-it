"use client";

import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import AllVideos from "@/layers/4-features/all-videos";
import UserVideos from "@/layers/4-features/user-videos";
import { useGetCategories } from "@/layers/6-shared/hooks/use-get-categories";
import { CategorySelector } from "@/layers/6-shared/category-container/facade";
import { CategorySelectorComposite } from "@/layers/4-features/games-categories";


export function MainPage() {
  return (
    <div className="relative z-10">
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-white">
          Gaming Highlights
        </h1>
        <section className="mb-12">
          <CategorySelectorComposite />
          <h2 className="text-2xl font-semibold mb-4 text-white">All Videos</h2>
          <Suspense
            fallback={
              <Skeleton className="w-full h-[200px] rounded-lg bg-gray-800" />
            }
          >
            <AllVideos />
          </Suspense>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-white">
            Your Videos
          </h2>
          <Suspense
            fallback={
              <Skeleton className="w-full h-[200px] rounded-lg bg-gray-800" />
            }
          >
            <UserVideos />
          </Suspense>
        </section>
      </main>
    </div>
  );
}
