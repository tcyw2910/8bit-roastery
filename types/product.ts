export type ProductCategory = 'drink' | 'pastry' | 'gear';

export type RoastLevel = 'Light' | 'Medium' | 'Dark';

export type BrewTemp = 'Hot' | 'Cold';

export type MilkOption = 'Whole Milk' | 'Skim Milk' | 'Almond Milk' | 'Oat Milk' | 'Soy Milk' | 'No Milk';

export type CupSize = 'Potion (8oz)' | 'Tall Mug (12oz)' | 'Goblin Jug (16oz)' | 'Witch Cauldron (20oz)';

export interface ProductStats {
    caffeine: number;
    acidity: number;
    sweetness: number;
}
// SHared fields every item in the shop has
interface BaseProduct {
    id: string;
    slug: string;
    name: string;
    origin: string;
    price: number;
    description: string;
    spriteImage: string;
}

interface ConsumableProduct extends BaseProduct {
    flavorNotes: string[];
    stats: ProductStats;
}

export interface DrinkProduct extends ConsumableProduct {
    category: 'drink';
    roastLevel?: RoastLevel; // Optional since drinks like matcha aren't roasted
}

export interface PastryProduct extends ConsumableProduct {
    category: 'pastry'
}

export interface GearProduct extends BaseProduct {
    category: 'gear',
    material: string;
}

export type StoreProduct = DrinkProduct | PastryProduct | GearProduct;

interface BaseCartItem {
    quantity: number;
    unitPrice: number;
}

export interface DrinkCartItem extends BaseCartItem {
    product: DrinkProduct;
    brewTemp: BrewTemp;
    milkOption: MilkOption;
    cupSize: CupSize;
}

export interface PastryCartItem extends BaseCartItem {
    product: PastryProduct;
    warmedUp: boolean;
}

export interface GearCartItem extends BaseCartItem {
    product: GearProduct;
}

export type CartItem = DrinkCartItem | PastryCartItem | GearCartItem;