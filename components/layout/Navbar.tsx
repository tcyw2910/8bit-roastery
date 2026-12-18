"use client";

import Link from "next/link";
import { useCartStore } from "@/store/useCartStore";
import { useSyncExternalStore } from "react";

// **Higher-Order JS Function: essentially a dummy function that does nothing.
const emptySubscribe = () => () => {};

export function Navbar() {
    const items = useCartStore((state) => state.items);
    const openCart = useCartStore((state) => state.openCart);
    
    // Hydration guard: prevents server/client mismatch before localStorage loads
    // Returns `false` on server (so HTML matches) and `true` in the browser.
    const isClient = useSyncExternalStore( // Built-in React Hook: (none, Client-snapshot, Server-snapshot)
        emptySubscribe,
        () => true,
        () => false
    );
    
    const totalCount = isClient
        ? items.reduce((sum, item) => sum + item.quantity, 0) // .reduce() => loops through array and boils it down into one single number
        : 0;

    return (
        <header className="sticky top-0 z-40 w-full border-b-4 border-current bg-white dark:bg-zinc-900">
            <div className="mx-auto flex max-w-7xl justify-between items-center px-6 py-4">
                <Link href="/" className="font-heading text-base sm:text-lg">
                    <h1>8-Bit Roastery</h1>
                </Link>

                <button
                    type="button"
                    onClick={() => openCart()}
                    className="font-heading cursor-pointer border-2 border-current bg-amber-500 px-4 py-2 text-xs uppercase text-zinc-950 transition-colors hover:bg-amber-400"
                >
                    Inventory [{totalCount}]
                </button>
            </div>
        </header>
    )
}