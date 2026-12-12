
import { Suspense } from "react";
import { FilterBar } from "@/components/store/FilterBar";
import { FilteredProductGrid, SearchParamsPromise } from "@/components/store/FilteredProductGrid";

interface HomeProps {
  searchParams: SearchParamsPromise
}

export default function Home({ searchParams } : HomeProps) {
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

        <Suspense
          fallback={<div className="h-64 w-full animate-pulse pixel-box" />}
        >
          <FilteredProductGrid searchParams={searchParams}/>
        </Suspense>

      </main>
    </div>
  );
}
