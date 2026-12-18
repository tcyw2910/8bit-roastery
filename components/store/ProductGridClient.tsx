"use client";

import { CartItem, StoreProduct } from "@/types/product";
import { ItemInspectModal } from "./ItemInspectModal";
import { ProductCard } from "./ProductCard";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { ALL_PRODUCTS } from "@/data/storeItems";
import { useCartStore } from "@/store/useCartStore";

interface ProductGridClientProps {
    products: StoreProduct[]
}

export function ProductGridClient({ products }: ProductGridClientProps) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    // Read the active item slug from the URL 
    const activeItemSlug = searchParams.get("item");

    const addItem = useCartStore((state) => state.addItem);
    const openCart = useCartStore((state) => state.openCart);

    // Find matching product in ALL_PRODUCTS
    const selectedProduct = activeItemSlug
        ? ALL_PRODUCTS.find((p) => p.slug === activeItemSlug) ?? null
        : null;

    function openModal(product: StoreProduct) {
        const params = new URLSearchParams(searchParams.toString());
        params.set("item", product.slug);
        router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    }

    function closeModal() {
        const params = new URLSearchParams(searchParams.toString());
        params.delete("item");
        const queryString = params.toString();
        router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
            scroll: false
        });
    }

    function handleAddToCart(item: CartItem) {
        addItem(item);
        openCart();
    }
    return (
        <>
            <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {products.map((product) => (
                    <ProductCard 
                        key={product.id}
                        product={product}
                        onInspect={openModal}
                    />
                ))}
            </div>

            {/* Passing `key` resets all modal state automatically whenever a different item opens*/}
            <ItemInspectModal 
                key={selectedProduct?.id ?? "closed"}
                product={selectedProduct}
                onClose={closeModal}
                onAddToCart={handleAddToCart}
            />
        </>
    )
}