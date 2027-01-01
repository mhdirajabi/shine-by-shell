export type CategoryId =
  | 'all'
  | 'makeup'
  | 'skincare'
  | 'carepacks'
  | 'accessories'
  | 'giftboxes';

export interface ProductVariant {
  name: string;
  colorHex: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  badge?: string;
  badgeType?: 'pink' | 'lilac' | 'pearl';
  image: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  variants?: ProductVariant[];
  inStock: boolean;
  isGiftBoxEligible?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variant?: string;
  isCustomGiftBox?: boolean;
  customBoxDetails?: {
    boxStyleName: string;
    items: string[];
    note?: string;
  };
}

export interface GiftBoxStyle {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  gradient: string;
  accent: string;
}
