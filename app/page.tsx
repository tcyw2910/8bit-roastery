
import { ProductCard } from "@/components/store/ProductCard";
import { ALL_PRODUCTS } from "@/data/storeItems";
import { Suspense } from "react";
import { FilterBar } from "@/components/store/FilterBar";

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    roast?: string;
    q?: string;
    sort?: string;
  }>;
}

export default async function Home({ searchParams } : HomeProps) {
  const { category, roast, q, sort } = await searchParams;

  const filteredProducts = ALL_PRODUCTS.filter((product) => {
    // 1. Category check
    if (category && product.category !== category) {
      return false;
    }

    // 2. Roast check
    if (roast) {
      if (product.category !== "drink" || product.roastLevel !== roast) {
        return false;
      }
    }

    // 3. Case-insenstive search query check 
    if (q) {
      const query = q.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesOrigin = product.origin.toLowerCase().includes(query);
      const matchesDescription = product.description.toLowerCase().includes(query);
      const matchesNotes = 
        product.category !== "gear" && 
        product.flavorNotes.some((note) => note.toLowerCase().includes(query));

      if (!matchesName && !matchesOrigin && !matchesDescription && !matchesNotes) {
        return false;
      }
    }

    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    if (sort === "caffeine-desc") {
      const aCaffeine = a.category !== "gear" ? a.stats.caffeine : -1;
      const bCaffeine = b.category !== "gear" ? b.stats.caffeine : -1;
      return bCaffeine - aCaffeine;
    }
    return 0;
  })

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

        <p className="text-lg">Showing {sortedProducts.length} of {ALL_PRODUCTS.length} items</p>

        {sortedProducts.length === 0 ? (
          <div className="pixel-box w-full p-8 text-center">
            <p className="font-heading text-sm text-amber-500">
              No items found in the tavern inventory!
            </p>
            <p className="mt-2 text-lg opacity-75">
              Try adjusting your search query or clicking Reset [X] above.
            </p>
          </div>
        ) : (
          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}


        
      </main>
    </div>
  );
}
