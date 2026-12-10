
import { ProductCard } from "@/components/store/ProductCard";
import { ALL_PRODUCTS } from "@/data/storeItems";
import { Suspense } from "react";
import { FilterBar } from "@/components/store/FilterBar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 dark:bg-black">
      <main className="flex w-full max-w-7xl flex-col gap-8 px-6 py-12 bg-white dark:bg-black sm:items-start">
        <div className="pixel-box p-6">
          <h1 className="font-heading">8-Bit Roastery</h1>
        </div>

        <Suspense
          fallback={<div className="h-24 w-full pixel-box" />}>
          <FilterBar />
        </Suspense>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {ALL_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          
        </div>
      </main>
    </div>
  );
}
