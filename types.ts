export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  priceBDT: number;
  category: 'Necklace' | 'Earring' | 'Ring' | 'Bracelet' | 'Bangle';
  material: string;
  images: string[];
  variants?: string[];
  stock: number;
  rating: number;
  reviewsCount: number;
  isFeatured?: boolean;
  heritageStory?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  displayName?: string;
  wishlist: string[];
  orders: Order[];
}

export interface Order {
  id: string;
  date: string;
  items?: CartItem[];
  totalUSD?: number;
  totalBDT?: number;
  totalDisplay: string;
  itemCount: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
}

export interface StoreMetrics {
  totalOrders: number;
  wishlistCount: number;
  activeCurrency: string;
  lastSync: string;
}

export interface AgentInsights {
  status: 'Optimal' | 'Action Required';
  marketSentiment: string;
  recommendation: string;
  topPerformer: string;
  efficiencyScore: number;
}

export type Category =
  | 'All'
  | 'Necklace'
  | 'Earring'
  | 'Ring'
  | 'Bracelet'
  | 'Bangle';
export type Currency = 'USD' | 'BDT';
