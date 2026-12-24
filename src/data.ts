import type { OrderRecord, Product, UserProfile } from './types';

export const STORAGE_KEYS = {
  products: 'sky_market_products_v1',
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
    tradeMethod: '面交、郵寄',
    description: '抽到重複的所以出掉，卡面無損，會用硬紙板加硬卡套包裝寄出',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC78ITYQAHuKYBqAYAWx4h_PIJfQWNAVOmcw_54XiYlhQLGNuxHIlUUYuJ776PZzF_P0Z_krf5kBHfO967qtvIFy-kfUIx2LomCcHaKPhP-CzOLnFjWs5SGFJU3qQ9SWnYbzHAs48UBk048SAenZaNw4Jp-o4LLgGWXx4lf3xCRhTnR9UKtUCGVBKCYjhUxNzIFPDmNzp3jtT66bAYaWw5qRmw7XHaNTDJSV15sev418_9yuZYc4ue4B5_2',
    createdAt: 1735000400000,
    isMine: false,
  },
  {
    id: 'sion-prince-doll',
    title: 'Sion王子娃',
    price: 700,
    group: 'NCT WISH',
    category: '娃娃',
    condition: '近全新',
    tradeMethod: '面交、賣貨便',
    description: '僅拆封拍照確認款式，保存良好無污漬，附原包裝袋寄出',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDxsRNfQUm5tpJv8xeWALsJfSfhW5Gl9pk5HRxWcQXpf6_5yozyo0lTbPuXkqI3z21_nKqW1lSZWhkrr6f0RhbhV8566NY0Rf3WzhtFcBnbOqIEmnin_9AYHaxBBei0O999BVAuzNm7CTmKJ9d_mHWeUvNImz3m3Pd6_UG3VMQLw--NIKcB8TkhZjh56wOQyIHVnaB7dpahn38DgrPr7rWr-VfKmUrVKc_p6Fkau6Nwne3NMw',
    createdAt: 1735000300000,
    isMine: false,
  },
  {
    id: 'strawberry-sakupang',
    title: '草莓sakupang',
    price: 2000,
    group: 'NCT WISH',
    category: '娃娃',
    condition: '全新未拆',
    tradeMethod: '郵寄、賣貨便',
    description: '官方購入正版草莓sakupang，全新未拆封，出貨會使用氣泡紙妥善保護',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBWeKE4hjUDozFdyaaeeY3l_0tqUgerXLyKec7E5IiyDU-R4bMLaUYS2ft9-mdd9bidyfmp7K_nZzRPke-q1mcHR6NZ_dD8hvPy17sg9c2iyU3zw9N2Iu4qqYHhalMHQrAbrKsxyJ9FcfGc4kAjb7_pG0SjYhyvxI-hW6YipOawJLt9iM503liAWmCo2nBzpYme3WytjRHuLr86V6u41OVDaE2cP6BOAm4l93riXhaT_2FC8gHn3uRm5g',
    createdAt: 1735000200000,
    isMine: false,
  },
  {
    id: 'nct-lightstick-v2',
    title: 'NCT二代手燈',
    price: 1200,
    group: 'NCT WISH',
    category: '手燈',
    condition: '九成新',
    tradeMethod: '面交、宅配',
    description: '僅帶去過一次演唱會，燈光與藍牙功能皆正常，含外盒與手繩（不含電池）',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDj_tlF-Clh6b3ixjJxhuYOwAZaKRQqKKVG-8jYXPr2mJUTSiZOnH9fJ3N9Z29JztTMoFE9d0xuoGNgkofpa9qrlWnYWj1W_ya4pjubb-6oFDZBKALg0gQJaEf_xuEFOXMRTaymS7zBtyBCmOXDs8t0YlPP3NaK9Sy6CK7XcR8OSIoxKLv_Gd_wHB8r51aVVL3Hjqa5tvVwbFR4FRWeIcM_-49Js6hDUOWh7DfUmx5yedaVWDZPQgiiCw',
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
