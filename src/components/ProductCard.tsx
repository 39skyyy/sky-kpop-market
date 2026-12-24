import { Heart } from 'lucide-react';
import { formatPrice } from '../data';
import type { Product } from '../types';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onSelect: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onSelect,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-[24px] bg-surface-card p-2 shadow-sm transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-petal-soft">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep"
          aria-label={`查看 ${product.title} 詳情`}
        >
          <ProductImage
            src={product.imageUrl}
            alt={product.title}
            group={product.group}
            category={product.category}
            className="h-full w-full object-cover transition-transform duration-200 ease-out hover:scale-[1.03]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          aria-label={isFavorite ? `取消收藏 ${product.title}` : `收藏 ${product.title}`}
          aria-pressed={isFavorite}
          className="absolute right-2 top-2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card/90 text-pink-deep shadow-sm backdrop-blur-xs transition-transform duration-150 ease-out hover:bg-surface-card active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep"
        >
          <Heart
            className="h-4 w-4 transition-colors duration-150"
            fill={isFavorite ? 'currentColor' : 'none'}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>
      </div>

      <button
        type="button"
        onClick={() => onSelect(product)}
        className="flex flex-1 cursor-pointer flex-col items-center justify-center gap-1 px-1 py-2.5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink rounded-b-[16px]"
      >
        <h2 className="font-title text-[16px] font-semibold leading-6 text-ink line-clamp-1">
          {product.title}
        </h2>
        <p className="font-display text-[15px] font-bold leading-5 text-pink-deep tabular-nums">
          {formatPrice(product.price)}
        </p>
      </button>
    </article>
  );
}
