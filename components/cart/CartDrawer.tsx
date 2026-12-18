"use client"

import { getCartItemKey, useCartStore } from "@/store/useCartStore"
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { StatBar } from "../ui/StatBar";

const emptySubscribe = () => () => {};

export function CartDrawer() {
    const items = useCartStore((state) => state.items);
    const isOpen = useCartStore((state) => state.isOpen);
    const closeCart = useCartStore((state) => state.closeCart);
    const removeItem = useCartStore((state) => state.removeItem);
    const updateQuantity = useCartStore((state) => state.updateQuantity);

    const isClient = useSyncExternalStore( // Built-in React Hook: (none, Client-snapshot, Server-snapshot)
        emptySubscribe,
        () => true,
        () => false,
    )

    // Don't render anything on the server or while the drawer is closed
    if (!isClient || !isOpen) return null;

    const subTotal = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
    );

    const consumables = items.filter((item) => item.product.category !== "gear");
    const totalConsumables = consumables.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const avgCaffeine = 
        totalConsumables > 0 
            ? Math.round(
                consumables.reduce(
                    (sum, item) => sum + 
                        (item.product.category !== "gear"
                            ? item.quantity * item.product.stats.caffeine
                            : 0),
                    0
                ) / totalConsumables
            ) : 0;

    const avgAcidity = 
        totalConsumables > 0 
            ? Math.round(
                consumables.reduce(
                    (sum, item) => sum + 
                        (item.product.category !== "gear" 
                            ? item.quantity * item.product.stats.acidity
                            : 0),
                            0
                        ) / totalConsumables
                ) : 0;

    const avgSweetness = 
        totalConsumables > 0 
            ? Math.round(
                consumables.reduce(
                    (sum, item) => 
                        sum + 
                        (item.product.category !== "gear"
                            ? item.product.stats.sweetness * item.quantity
                            : 0),
                        0
                ) / totalConsumables
            ) : 0;

    return (
        <div
            onClick={closeCart}
            className="fixed inset-0 z-50 flex justify-end bg-black/70"
        >
            <aside
                role="dialog"
                aria-modal="true"
                aria-label="Party Inventory"
                onClick={(e) => e.stopPropagation()}
                className="pixel-box flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-white p-6 dark:bg-zinc-900"
            >
                {/* Header */}
                <div className="mb-4 flex items-center justify-between border-b-2 border-current/20 pb-3">
                    <h2 className="font-heading text-sm">Party Inventory</h2>
                    <button
                        type="button"
                        onClick={closeCart}
                        aria-label="Close Inventory"
                        className="cursor-pointer border-2 border-current px-2.5 py-0.5 font-bold hover:bg-red-500 hover:text-white"
                    >
                        [X]
                    </button>
                </div>

                {/* Item List or Empty State */}
                {items.length === 0 ? (
                    <p className="py-12 text-center text-lg opacity-75">
                        Your inventory bag is empty. Inspect items in the shop to equip your party!
                    </p>
                ) : (
                    <div className="flex flex-col gap-4">
                        {items.map((item) => {
                            const key = getCartItemKey(item);
                            return (
                                <div
                                    key={key}
                                    className="flex items-start gap-3 border-2 border-current/20 p-3"
                                >
                                    <Image 
                                        src={item.product.spriteImage}
                                        alt={item.product.name}
                                        width={48}
                                        height={48}
                                        className="pixelated shrink-0"
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="font-heading text-xs">{item.product.name}</h3>
                                            <button
                                                type="button"
                                                onClick={() => removeItem(key)}
                                                className="cursor-pointer text-sm text-red-500 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>

                                        {"brewTemp" in item && (
                                            <p className="mt-1 text-sm opacity-75">
                                                {item.brewTemp} • {item.cupSize} • {item.milkOption}
                                            </p>
                                        )}

                                        {"warmedUp" in item && (
                                            <p className="mt-1 text-sm opacity-75">
                                                {item.warmedUp ? "Warmed in Hearth" : "Room Temp"}
                                            </p>
                                        )}

                                        {/* -/+ buttons */}
                                        <div className="mt-2 flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                {/* Decrease quantity */}
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(key, item.quantity - 1)}
                                                    className="h-7 w-7 cursor-pointer border-2 border-current font-bold"
                                                >
                                                    -
                                                </button>

                                                {/* Display quantity value */}
                                                <span className="w-6 text-center font-bold">
                                                    {item.quantity}
                                                </span>

                                                {/* Increase quantity */}
                                                <button
                                                    type="button"
                                                    onClick={() => updateQuantity(key, item.quantity + 1)}
                                                    className="h-7 w-7 cursor-pointer border-2 border-current font-bold"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Price */}
                                            <span className="font-bold">
                                                £{(item.unitPrice * item.quantity).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )} 

                {/* Footer: Party Buffs + Subtotal + Checkout Link */}
                {items.length > 0 && (
                    <div className="mt-2 border-t-2 border-current/20 pt-4">
                        {totalConsumables > 0 && (
                            <div className="mb-4 flex flex-col gap-2 border-2 border-current/15 bg-zinc-100/60 p-3 dark:bg-zinc-800/40">
                                <span className="text-sm uppercase opacity-70">
                                    Active Party Buffs (Avg):
                                </span>
                                <StatBar label="Caffeine" value={avgCaffeine} barColor="bg-amber-500" />
                                <StatBar label="Acidity" value={avgAcidity} barColor="bg-emerald-500" />
                                <StatBar label="Sweetness" value={avgSweetness} barColor="bg-pink-500" />
                            </div>
                        )}
                        <div className="my-4 flex items-center justify-between text-xl font-bold">
                            <span>Subtotal:</span>
                            <span>£{subTotal.toFixed(2)}</span>
                        </div>

                        <Link 
                            href="/checkout"
                            onClick={closeCart}
                            className="font-heading block w-full border-2 border-current px-2 py-3 bg-amber-500 text-center uppercase text-zinc-950 transition-colors hover:bg-amber-400"
                        >
                            Proceed to Checkout →
                        </Link>
                    </div>
                )}
            </aside>
        </div>  
    )
}