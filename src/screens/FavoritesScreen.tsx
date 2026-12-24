import { Heart } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../types';

interface FavoritesScreenProps {
  products: Product[];
  favorites: string[];
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onGoHome: () => void;
}

export function FavoritesScreen({
  products,
  favorites,
  onSelectProduct,
  onToggleFavorite,
  onGoHome,
}: FavoritesScreenProps) {
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <div className="flex flex-1 flex-col pb-28 md:pb-12">
      <header className="flex items-baseline justify-between px-5 pb-3 pt-5 md:px-6 md:pt-7">
        <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
          收藏
        </h1>
        <span className="text-[13px] font-medium text-ink-muted tabular-nums">
          共 {favoriteProducts.length} 件
        </span>
      </header>

      <main className="flex flex-1 flex-col px-5 md:px-6">
        {favoriteProducts.length > 0 ? (
          <section
            aria-label="已收藏商品"
            className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-5"
          >
            {favoriteProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite
                onSelect={onSelectProduct}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </section>
        ) : (
          <section className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[24px] bg-surface-card px-6 py-14 text-center shadow-sm">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-petal-tint text-pink-deep">
              <Heart className="h-5 w-5" aria-hidden="true" />
            </div>
            <p className="font-title text-[16px] font-semibold text-ink">
              還沒有收藏的商品
            </p>
            <p className="text-[14px] text-ink-muted">
              點擊商品右上角的愛心，就能把喜歡的周邊收進這裡。
            </p>
            <button
              type="button"
              onClick={onGoHome}
              className="mt-2 min-h-[44px] cursor-pointer rounded-full bg-brand-pink px-6 py-2.5 text-[14px] font-semibold text-pink-ink shadow-sm transition-transform hover:opacity-90 active:scale-95"
            >
              去逛逛首頁
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
