"use client"

import { StoreProduct, RoastLevel} from "@/types/product";
import Image from "next/image";
import { StatBar } from "../ui/StatBar";

interface ProductCardProps {
    product: StoreProduct;
    onInspect?: (product: StoreProduct) => void;
}

const ROAST_BADGE_STYLES: Record<RoastLevel, string> = {
    Light: 'bg-amber-200 text-amber-950 border-amber-900',
    Medium: 'bg-orange-500 text-white border-orange-950',
    Dark: 'bg-stone-800 text-amber-300 border-amber-400',
}

/* 
    WIREFRAME: ProductCard (flex flex-col gap-3 p-4)
    +-----------------------------------------------------+
    | [DRINK] [ROASTLEVEL]                        [PRICE] | <-- Row 1: flex justify-between
    |     
    |                    [IMAGE]                          | <-- 64x64 OPTIONAL
    |
 
    | [DESCRIPTION]                                       | <-- Row 2: font-heading
    | [ORIGIN]                                            | <-- italics, font-small
    | [NOTES]                                             | <-- flex flex-wrap gap-1 pill
    | [STATS]                                             | <-- StatBar stack                                        
    |
    +-----------------------------------------------------+
     
*/


export function ProductCard({ product, onInspect }: ProductCardProps) {
    return (
        // Outer Wrapper
        <div className="group relative flex h-full flex-col justify-between gap-4 bg-white p-5 transition-transform hover:-translate-y-1 dark:bg-zinc-900 pixel-box">
            {/* Tooltip */}
            <div 
                role="tooltip"
                className="pointer-events-none absolute -top-3 left-4 right-4 z-20 -translate-y-full bg-zinc-900 p-3 text-amber-100 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 pixel-box"    
            >
                
                {/* Product Description */}
                <p className="mb-5">{product.description}</p>
                
                {/* Origin */}
                <p className="italic mb-2">{product.origin}</p>
            </div>

            <div className="w-full">
                <div className="flex justify-between mb-4">
                    <div className="flex flex-wrap gap-3 items-center">
                        <h2 className="font-heading text-sm">{product.name}</h2>
                        {product.category === 'drink' && product.roastLevel && (
                            <span className={`inline-block border-2 tracking-wider ${ROAST_BADGE_STYLES[product.roastLevel]} px-2 `}>
                                {product.roastLevel}
                            </span>
                        )}
                    </div>
                    
                    {/* Price */}
                    <span className="shrink-0 text-xl font-bold">£{product.price.toFixed(2)}</span>
                </div>
                
                {/* Image */}
                <div className="my-3 flex h-24 items-center justify-center border-2 border-dashed border-current/25 bg-zinc-100/50 dark:bg-zinc-800/50">
                    <Image 
                        src={product.spriteImage}
                        alt={product.name}
                        width={64}
                        height={64}
                        className="pixelated mx-auto"
                    />
                </div>
                
                
                
                {/* Flavour Notes/ Material */}
                {product.category !== 'gear' ? (
                    <div className="mt-auto flex flex-col gap-3">
                        <div className="mb-3 flex flex-wrap gap-2">
                            {product.flavorNotes.map((note) => (
                                <span key={note} className="border border-current px-2 py-0.5 text-sm">
                                    {note}
                                </span>
                            ))}
                        </div>

                        <div className="flex flex-col gap-2">
                            <StatBar label="Caffeine" value={product.stats.caffeine} barColor="bg-amber-500" />
                            <StatBar label="Acidity" value={product.stats.acidity} barColor="bg-emerald-500" />
                            <StatBar label="Sweetness" value={product.stats.sweetness} barColor="bg-pink-500" />
                        </div>
                    </div>
                    
                ) : (
                    <span className="mt-auto text-lg">Material: {product.material}</span>
                )}

            </div>

            <button
                type="button"
                onClick={() => onInspect?.(product)}
                className="font-heading mt-2 w-full cursor-pointer border-2 border-current bg-amber-500 py-2.5 text-center text-xs uppercase text-zinc-950 transition-colors hover:bg-amber-400"
            >
                Inspect & Add +
            </button>
        </div>
        
       
    )
}