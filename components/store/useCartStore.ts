import { CartItem } from "@/types/product"
import { create } from "zustand";
import { persist } from "zustand/middleware";

// Helper function: to generate a unique key for any CartItem based on its product ID + customizations
export function getCartItemKey(item: CartItem): string {
    if ('brewTemp' in item) {
        return `${item.product.id}-${item.brewTemp}-${item.milkOption}-${item.cupSize}`;
    }
    if ('warmedUp' in item) {
        return `${item.product.id}-${item.warmedUp ? 'warm' : 'room'}`;
    }
    return item.product.id;
}

interface CartState {
    items: CartItem[];
    isOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    addItem: (newItem: CartItem) => void;
    removeItem: (itemKey: string) => void;
    updateQuantity: (itemKey: string, quantity: number) => void;
    clearCart: () => void;
}

export const useCartStore = create<CartState>() (
    persist(
        (set) => ({
            // State & Actions
            items: [],
            isOpen: false,
            
            openCart: () => set({ isOpen: true }),
            closeCart: () => set({ isOpen: false }),

            // Merge duplicates or Add New Row
            addItem: (newItem) => 
                set((state) => {
                    const newKey = getCartItemKey(newItem);
                    const existingIndex = state.items.findIndex( // Returns -1 if there is no match found
                        (item) => getCartItemKey(item) === newKey
                    );

                    // If exact same product + options already exists, increment quantity
                    if (existingIndex > -1) {
                        const updatedItems = [...state.items];
                        updatedItems[existingIndex] = {
                            ...updatedItems[existingIndex],
                            quantity: updatedItems[existingIndex].quantity + newItem.quantity,
                        };
                        return { items: updatedItems };
                    }

                    // Otherwise, append as a new row
                    return { items: [...state.items, newItem] };
                }),

                // Remove Items: Delete one row
                removeItem: (itemKey) =>
                    set((state) => ({
                        items: state.items.filter((item) => getCartItemKey(item) !== itemKey),
                    })),

                // Update Quantity: -/+ stepper buttons
                updateQuantity: (itemKey, quantity) => 
                    set((state) => {
                        if (quantity <= 0) {
                            // if user clicks '-' down to 0, remove the item completely
                            return {
                                items: state.items.filter((item) => getCartItemKey(item) !== itemKey),
                            };
                        }
                        // Otherwise, find the match itemKey and replace the existing quantity
                        return {
                            items: state.items.map((item) => 
                                getCartItemKey(item) === itemKey ? {...item, quantity } : item
                            ),
                        };
                    }),

                clearCart: () => set({ items: [] }),
            }),
            {
                name: '8bit-roastery-cart', // localStorage key
                // Only persist `items` (so `isOpen` always starts closed on page refresh!)
                partialize: (state) => ({ items: state.items }),
            }
        )   
    );