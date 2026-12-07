export type RoastLevel = 'Light' | 'Medium' | 'Dark';

export type GrindSize = 'Coarse' | 'Medium' | 'Fine';

export type BagSize = '250g' | '500g' | '1kg';

export interface CoffeeStats {
    caffeine: number;
    acidity: number;
    sweetness: number;
}

export interface CoffeeProduct {
    id: string;
    slug: string;
    name: string;
    roastLevel: RoastLevel;
    origin: string;
    price: number;
    flavorNotes: string[];
    stats: CoffeeStats;
    description: string;
    spriteImage: string;
}

export interface CartItem {
    product: CoffeeProduct;
    quantity: number;
    grindSize: GrindSize;
    bagSize: BagSize;
    unitPrice: number;
}