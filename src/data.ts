import type { OrderRecord, Product, UserProfile } from './types';

export const STORAGE_KEYS = {
  products: 'sky_market_products_v4',
  favorites: 'sky_market_favorites_v1',
  orders: 'sky_market_orders_v1',
  profile: 'sky_market_profile_v1',
} as const;

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'sakuya-photocard',
    title: 'Sakuya小卡',
    price: 350,
    group: 'NCT WISH',
    category: '小卡',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '抽到重複所以出掉，默認廠損，硬紙板加硬卡套包裝寄出。',
    imageUrl: import.meta.env.BASE_URL + 'images/sakuya-photocard.jpg',
    createdAt: 1735001000000,
    isMine: false,
  },
  {
    id: 'strawberry-sakupang',
    title: '草莓sakupang',
    price: 2200,
    group: 'NCT WISH',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '有購買紀錄，保存良好，吊牌還在。',
    imageUrl: import.meta.env.BASE_URL + 'images/strawberry-sakupang.jpg',
    createdAt: 1735000900000,
    isMine: false,
  },
  {
    id: 'sion-prince-doll',
    title: 'Sion王子娃',
    price: 700,
    group: 'NCT WISH',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '王子FM吊飾，語音按了五次，未下水，幾乎全新。',
    imageUrl: import.meta.env.BASE_URL + 'images/sion-prince-doll.jpg',
    createdAt: 1735000800000,
    isMine: false,
  },
  {
    id: 'nct-lightstick-v2',
    title: 'NCT二代手燈',
    price: 1200,
    group: 'NCT WISH',
    category: '手燈',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '功能正常，盒子還在，附電池測試過可亮。',
    imageUrl: import.meta.env.BASE_URL + 'images/nct-lightstick-v2.jpg',
    createdAt: 1735000700000,
    isMine: false,
  },
  {
    id: 'sungchan-fame-card',
    title: '鄭成燦FAME專卡',
    price: 100,
    group: 'RIIZE',
    category: '小卡',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: 'FAME專輯卡，卡面無損，硬卡套+厚紙板包裝後寄出。',
    imageUrl: import.meta.env.BASE_URL + 'images/sungchan-fame-card.jpg',
    createdAt: 1735000600000,
    isMine: false,
  },
  {
    id: 'doubing-doll',
    title: '豆兵娃娃',
    price: 1000,
    group: 'RIIZE',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: 'SOHEE吊飾娃娃，直出不綁，保存良好。',
    imageUrl: import.meta.env.BASE_URL + 'images/doubing-doll.jpg',
    createdAt: 1735000500000,
    isMine: false,
  },
  {
    id: 'ana-sailor-doll',
    title: '盧小猴海軍+原皮',
    price: 2000,
    group: 'Hearts2Hearts',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '兩隻一起出，不拆售，全新。',
    imageUrl: import.meta.env.BASE_URL + 'images/ana-sailor-doll.jpg',
    createdAt: 1735000400000,
    isMine: false,
  },
  {
    id: 'ana-bag-card',
    title: 'A-na行李包含卡',
    price: 1500,
    group: 'Hearts2Hearts',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '行李包附小卡，全新。',
    imageUrl: import.meta.env.BASE_URL + 'images/ana-bag-card.jpg',
    createdAt: 1735000300000,
    isMine: false,
  },
  {
    id: 'hwangchoon-doll',
    title: '黃春原皮娃娃',
    price: 4000,
    group: 'TXT',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '原皮吊飾娃娃，未下水，保存良好。',
    imageUrl: import.meta.env.BASE_URL + 'images/hwangchoon-doll.jpg',
    createdAt: 1735000200000,
    isMine: false,
  },
  {
    id: 'songmyao-cardholder',
    title: '松喵卡套',
    price: 550,
    group: 'TXT',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交・郵寄',
    description: '毛絨卡套，可放小卡，吊飾扣環正常。',
    imageUrl: import.meta.env.BASE_URL + 'images/songmyao-cardholder.jpg',
    createdAt: 1735000100000,
    isMine: false,
  },
];

export const INITIAL_FAVORITES: string[] = ['strawberry-sakupang'];

export const INITIAL_PROFILE: UserProfile = {
  nickname: 'sky',
  bio: 'NCTzen・台灣',
};

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadInitialProducts(): Product[] {
  const saved = loadFromStorage<Product[] | null>(STORAGE_KEYS.products, null);
  if (!saved || !Array.isArray(saved) || saved.length === 0) {
    return INITIAL_PRODUCTS;
  }
  return saved;
}

export function loadInitialFavorites(): string[] {
  const saved = loadFromStorage<string[] | null>(STORAGE_KEYS.favorites, null);
  if (!saved || !Array.isArray(saved)) {
    return INITIAL_FAVORITES;
  }
  return saved;
}

export function loadInitialOrders(): OrderRecord[] {
  const saved = loadFromStorage<OrderRecord[] | null>(STORAGE_KEYS.orders, null);
  if (!saved || !Array.isArray(saved)) {
    return [];
  }
  return saved;
}

export function loadInitialProfile(): UserProfile {
  const saved = loadFromStorage<UserProfile | null>(STORAGE_KEYS.profile, null);
  if (!saved || typeof saved.nickname !== 'string') {
    return INITIAL_PROFILE;
  }
  return saved;
}

export function formatPrice(price: number): string {
  return `NT$${Math.max(0, Math.round(price)).toLocaleString('en-US')}`;
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}/${m}/${d}`;
}

export function compressImageFile(file: File, maxDimension = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('讀取圖片失敗'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('圖片內容為空'));
        return;
      }
      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        const { width, height } = img;
        const scale = Math.min(1, maxDimension / Math.max(width, height));
        const targetW = Math.round(width * scale);
        const targetH = Math.round(height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}
