"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState, useCallback } from "react";

export function FilterBar() {
    // Hooks
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const activeCategory = searchParams.get('category') ?? 'all';
    const activeRoast = searchParams.get('roast') ?? 'all';
    const activeSort = searchParams.get('sort') ?? 'featured';
    
    // Helper Function
    const updateParam = useCallback(
        (key: string, value: string) => {
            // Clone the current URL parameters so that existing filters are not lost!
            const params = new URLSearchParams(searchParams.toString());

            // If user chose a specific filter, set it; otherwise remove to keep the URL clean.
            if (value && value !== "all" && value !== "featured") {
                params.set(key, value);
            } else {
                params.delete(key);
            }

            if (key === 'category' && value !== 'drink' && value !== 'all') {
                params.delete('roast');
            }

            // Turn the params back into a string and update URL
            const queryString = params.toString();
            router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
                scroll: false, // stops Next.js from jumping back to the top every time user clicks a filter
            });
        },
        [searchParams, pathname, router]
    );

    // Instant local state for smooth typing
    const [searchTerm, setSearchTerm] = useState(searchParams.get("q") ?? "");

    // Delayed value that only updates 300ms after user stops typing
    const debouncedSearch = useDebounce(searchTerm, 300);

    // debouncedSearch: whenever it settles, sync it to the ?q= URL parameter
    useEffect(() => {
        const currentQ = searchParams.get("q") ?? "";
        if (debouncedSearch !== currentQ) {
            updateParam("q", debouncedSearch.trim());
        }
    }, [debouncedSearch, searchParams, updateParam]);
    
    return (
        <div className="pixel-box w-full flex flex-col gap-4 p-4">

            <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Filter Controls */}
                <div className="flex flex-wrap items-center gap-2">
                    {(['all', 'drink', 'pastry', 'gear'] as const).map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => updateParam("category", cat)}
                            className={`cursor-pointer border-2 border-current px-3 py-1 text-lg uppercase transition-colors ${
                                activeCategory === cat
                                    ? "bg-amber-500 font-bold text-zinc-950"
                                    : "hover:bg-zinc-200 dark:hover:bg-zinc-800"
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                { (activeCategory === 'all' || activeCategory === "drink") && (
                    <div className="flex flex-wrap gap-2">
                        {(['all', 'Light', 'Medium', 'Dark'] as const).map((roast) => (
                            <button
                                key={roast}
                                type="button"
                                onClick={() => updateParam("roast", roast)}
                                className={`cursor-pointer border-2 border-current px-3 py-1 text-lg uppercase transition-colors ${
                                    activeRoast === roast 
                                        ? "bg-amber-500 font-bold text-zinc-950"
                                        : "hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                }`}
                            >
                                {roast}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                {/* Search Input */}
                <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search spells, beans, pastries..."
                    className="w-full border-2 border-current px-3 h-11 text-lg bg-transparent focus:outline-none"
                />

                {/* Sort dropdown */}
                <select
                    value={activeSort}
                    onChange={(e) => updateParam("sort", e.target.value)}
                    className="cursor-pointer border-2 border-current bg-white px-3 h-11 text-lg dark:bg-zinc-900 shrink-0"
                >
                    <option value="featured">Sort: Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="caffeine-desc">Caffeine: Highest</option>
                </select>

                {/* Reset Button */}
                {searchParams.toString().length > 0 && (
                    <button
                        type="button"
                        onClick={() => {
                            setSearchTerm("");
                            router.replace(pathname, { scroll: false });
                        }}
                        className="cursor-pointer border-2 border-red-500 px-3 h-11 text-lg text-red-500 hover:bg-red-500 hover:text-white shrink-0"
                    >
                        Reset [X]
                    </button>
                )}
            </div>
            
        </div>
    )
}