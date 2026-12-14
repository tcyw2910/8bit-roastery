// 1. Lookup map for cupsize surchages

import { CupSize, MilkOption, StoreProduct } from "@/types/product";

// Lookup map for CupSize surcharges
export const CUP_SIZE_SURCHARGES: Record<CupSize, number> = {
    'Potion (8oz)': 0,
    'Tall Mug (12oz)': 0.75,
    'Goblin Jug (16oz)': 1.50,
    'Witch Cauldron (20oz)': 2.25
};

// Lookup map for MilkOption surcharges
export const MILK_SURCHARGES: Record<MilkOption, number> = {
    'No Milk': 0,
    'Whole Milk': 0,
    'Skim Milk': 0,
    'Almond Milk': 0, 
    'Oat Milk': 0.5, 
    'Soy Milk': 0.4
}

// Pricing calculation helper function
export function calculateUnitPrice(
    product: StoreProduct,
    options?: {
        cupSize?: CupSize;
        milkOption?: MilkOption;
        warmedUp?: boolean;
    }
): number {
    let finalPrice = product.price;

    if (product.category === 'drink') {
        if (options?.cupSize) {
            finalPrice += CUP_SIZE_SURCHARGES[options?.cupSize];
        }
        if (options?.milkOption) {
            finalPrice += MILK_SURCHARGES[options?.milkOption];
        }
    }

    return Number(finalPrice.toFixed(2));
}