"use client";

import { BrewTemp, CupSize, MilkOption } from "@/types/product";
import { useEffect, useState } from "react";
import { StoreProduct, CartItem } from "@/types/product";
import Image from "next/image";
import { StatBar } from "../ui/StatBar";
import { CUP_SIZE_SURCHARGES, MILK_SURCHARGES, calculateUnitPrice } from "@/lib/pricing";


interface ItemInspectModalProps {
    product: StoreProduct | null;
    onClose?: () => void;
    onAddToCart?: (item: CartItem) => void;
}

const BREW_TEMPS: BrewTemp[] = ['Hot', 'Cold'];

const MILK_OPTIONS: MilkOption[] = [
    'Whole Milk',
    'Skim Milk',
    'Almond Milk',
    'Oat Milk',
    'Soy Milk',
    'No Milk',
];

const CUP_SIZES: CupSize[] = [
    'Potion (8oz)',
    'Tall Mug (12oz)',
    'Goblin Jug (16oz)',
    'Witch Cauldron (20oz)',
]

export function ItemInspectModal({ product, onClose, onAddToCart }: ItemInspectModalProps) {
    // Local customization state
    const [brewTemp, setBrewTemp] = useState<BrewTemp>("Hot");
    const [milkOption, setMilkOption] = useState<MilkOption>("Whole Milk");
    const [cupSize, setCupSize] = useState<CupSize>("Potion (8oz)");
    const [warmedUp, setWarmedUp] = useState<boolean>(false);
    const [quantity, setQuantity] = useState<number>(1);

    // 3. TODO: Add a useEffect that listens for the "Escape" key on `window`
    useEffect(() => {
        if (!product) return;

        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === "Escape") {
                onClose?.();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [product, onClose]);

    // If no product is selected, render nothing
    if (!product) return null;

    // Real time price calculation using helper
    const unitPrice = calculateUnitPrice(product, {
        cupSize, 
        milkOption,
        warmedUp
    });
    
    const totalPrice = Number((unitPrice * quantity).toFixed(2))

    // 5. TODO: Build `handleConfirmAdd()` which constructs a valid `CartItem`
    // based on `product.category` ('drink' | 'pastry' | 'gear'), calls `onAddToCart?.(cartItem)`,
    // and then calls `onClose()`.
    function handleConfirmAdd() {
        if (!product) return;

        if (product.category === "drink") {
            onAddToCart?.({
                product,
                quantity,
                unitPrice,
                brewTemp,
                milkOption,
                cupSize,
            });
        } else if (product.category === "pastry") {
            onAddToCart?.({
                product,
                quantity,
                unitPrice,
                warmedUp,
            });
        } else {
            onAddToCart?.({
                product,
                quantity,
                unitPrice
            });
        }

        onClose?.()
    }

    return (
        // Backdrop overlay
        <div 
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        >
            {/* Modal Dialog */}
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-product-title"
                onClick={(e) => e.stopPropagation()}
                className="pixel-box relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 dark:bg-zinc-900"
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-4 border-b-2 border-current/20 pb-3">
                    <div>
                        <span className="uppercase">{product.category} • £{product.price.toFixed(2)}</span>
                        <h2 id="modal-product-title" className="font-heading mt-1">
                            {product.name}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="cursor-pointer font-bold border-2 border-current px-2.5 py-0.5 hover:bg-red-500 hover:text-white"
                    >
                        [X]
                    </button>
                </div>

                {/* Modal Body */}
                <div className="w-full">
                    <div className="flex items-center justify-between gap-6">
                        <div className="flex h-32 w-32 shrink-0 items-center justify-center border-2 border-dashed border-current/25 bg-zinc-100/50 dark:bg-zinc-800/50">
                            <Image 
                                src={product.spriteImage}
                                alt={product.name}
                                width={80}
                                height={80}
                                className="pixelated shrink-0"
                            />
                        </div>
                        

                        {product.category !== 'gear' ? (
                            <div className="flex w-full flex-1 flex-col gap-2">
                                {product.stats.caffeine > 0 && (
                                    <StatBar label="Caffeine" value={product.stats.caffeine} barColor="bg-amber-500" />
                                )}
                                <StatBar label="Acidity" value={product.stats.acidity} barColor="bg-emerald-500" />
                                <StatBar label="Sweetness" value={product.stats.sweetness} barColor="bg-pink-500" />
                            </div>
                            
                        ) : (
                            <div className="flex-1 text-lg">
                                <span className="font-bold">Material: {product.material}</span>
                            </div>
                            
                        )}
                        
                    </div>
                    
                    {/* Lore, Origin and Flavor notes */}
                    <div className="mt-4 border-t-2 border-current/15 pt-3 bg-zinc-100/60 p-3 dark:bg-zinc-800/40">
                        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-sm uppercase opacity-75">
                            <span>Lore & Tasting Notes</span>
                            <span className="italic normal-case">Origin: {product.origin}</span>
                        </div>
                        
                        <p className="text-lg leading-snug">{product.description}</p>

                        {product.category !== 'gear' && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {product.flavorNotes.map((note) => (
                                    <span key={note} className="border border-current bg-white/50 px-2 py-0.5 text-sm dark:bg-zinc-900/50">
                                        {note}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                    
                    <div className="border-t-2 border-current/15">
                        {product.category === 'drink' && (
                            <div className="mt-4 flex flex-col gap-4">
                                {/* Brew Temperature */}
                                <div>
                                    <p className="mb-1 text-sm uppercase">Temperature:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {BREW_TEMPS.map((temp) => (
                                            <button
                                                key={temp}
                                                type="button"
                                                onClick={() => setBrewTemp(temp)}
                                                className={`cursor-pointer border-2 border-current px-3 py-1 text-lg transition-colors
                                                    ${brewTemp === temp 
                                                        ? "bg-amber-500 font-bold text-zinc-950"
                                                        : "hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                                    }`}
                                            >
                                                {temp}
                                            </button>
                                            
                                        ))}
                                    </div>
                                </div>

                                {/* Cup Sizes */}
                                <div>
                                    <p className="mb-1 text-sm uppercase">Cup Size:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {CUP_SIZES.map((size) => {
                                            const surcharge = CUP_SIZE_SURCHARGES[size];
                                            return (
                                                <button
                                                    key={size}
                                                    type="button"
                                                    onClick={() => setCupSize(size)}
                                                    className={`cursor-pointer border-2 border-current px-3 py-1 text-lg transition-colors
                                                        ${cupSize === size
                                                            ? "bg-amber-500 font-bold text-zinc-950"
                                                            : "hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                                        }`}
                                                >
                                                    {size} {surcharge > 0 && `(+£${surcharge.toFixed(2)})`}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Milk Option */}
                                <div>
                                    <p className="mb-1 text-sm uppercase">Milk Option:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {MILK_OPTIONS.map((milk) => {
                                            const surcharge = MILK_SURCHARGES[milk];
                                            return (
                                                <button
                                                    key={milk}
                                                    type="button"
                                                    onClick={() => setMilkOption(milk)}
                                                    className={`cursor-pointer border-2 border-current px-3 py-1 text-lg transition-colors
                                                        ${milkOption === milk
                                                            ? "bg-amber-500 font-bold text-zinc-950"
                                                            : "hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                                        }`}
                                                >
                                                    {milk} {surcharge > 0 && `(+£${surcharge.toFixed(2)})`}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )} 

                        {product.category === 'pastry' && (
                            <div className="mt-4">
                                <p className="mb-1 text-sm uppercase">Preparation:</p>
                                <div className="flex gap-2">
                                    {[false, true].map((warmChoice) => (
                                        <button
                                            key={String(warmChoice)}
                                            type="button"
                                            onClick={() => setWarmedUp(warmChoice)}
                                            className={`cursor-pointer ${
                                                warmedUp === warmChoice
                                                    ? "bg-amber-500 font-bold text-zinc-950"
                                                    : "hover:bg-zinc-200 dark:hover:bg-zinc-800"
                                            }`}
                                        >
                                            {warmChoice ? "Warmed in Hearth" : "Served Room Temp"}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                
                </div>

                {/* Footer */}
                <div className="mt-4 border-t-2 border-current/15 pt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-lg uppercase">Qty:</span> 
                        <button
                            type="button"
                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                            className="cursor-pointer h-9 w-9 border-2 border-current font-bold hover:bg-zinc-200 dark:hover:bg-zinc-800"
                        >
                            -
                        </button>   
                        <span className="w-8 text-center text-xl font-bold">
                            {quantity}
                        </span>
                        <button
                            type="button"
                            onClick={() => setQuantity((q) => q + 1)}
                            className="cursor-pointer h-9 w-9 border-2 border-current font-bold hover:bg-zinc-200 dark:hover:bg-zinc-800"
                        >
                            +
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleConfirmAdd}
                        className="font-heading cursor-pointer border-2 border-current py-3 px-5 bg-amber-500 text-xs uppercase text-zinc-950 transition-colors hover:bg-amber-400"
                    >
                        Add to inventory - £{totalPrice.toFixed(2)}
                    </button>
                </div>
                
            </div>
        </div>
    )
}