export type TabKey = 'home' | 'categories' | 'publish' | 'favorites' | 'profile';

export type ProfileSubView = 'listings' | 'transactions' | 'settings' | null;

export interface Product {
  id: string;
  title: string;
  price: number;
  group: string;
  category: string;
  condition: string;
  tradeMethod: string;
  description: string;
  imageUrl?: string;
  createdAt: number;
  isMine?: boolean;
}

export interface OrderRecord {
  id: string;
  productId: string;
  productTitle: string;
  productGroup: string;
  price: number;
  imageUrl?: string;
  orderedAt: number;
  status: string;
}

export interface UserProfile {
  nickname: string;
  bio: string;
}

export const GROUPS = ['NCT WISH', 'RIIZE', 'TXT', 'Hearts2Hearts'] as const;
export const MERCH_CATEGORIES = ['小卡', '娃娃', '手燈', '專輯'] as const;
