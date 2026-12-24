import { useState } from 'react';
import { ArrowLeft, Heart, Trash2 } from 'lucide-react';
import { ProductImage } from '../components/ProductImage';
import { formatPrice } from '../data';
import type { Product } from '../types';

interface ProductDetailScreenProps {
  product: Product;
  isFavorite: boolean;
  onBack: () => void;
  onToggleFavorite: (productId: string) => void;
  onPurchase: (product: Product) => void;
  onDeleteListing?: (productId: string) => void;
}

export function ProductDetailScreen({
  product,
  isFavorite,
  onBack,
  onToggleFavorite,
  onPurchase,
  onDeleteListing,
}: ProductDetailScreenProps) {
  const [purchased, setPurchased] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleBuy = () => {
    onPurchase(product);
    setPurchased(true);
  };

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-blush-bg pb-28 md:min-h-0 md:pb-12">
      <header className="flex items-center justify-between gap-2 px-5 pb-3 pt-5 md:px-6 md:pt-7">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="返回"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card text-ink shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
            商品詳情
          </h1>
        </div>

        {product.isMine && onDeleteListing && (
          <div className="flex items-center gap-2">
            {confirmDelete ? (
              <>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="min-h-[36px] cursor-pointer rounded-full bg-surface-card px-3 text-[13px] font-medium text-ink-muted shadow-sm hover:bg-petal-tint"
                >
                  取消
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteListing(product.id)}
                  className="min-h-[36px] cursor-pointer rounded-full bg-error px-3 text-[13px] font-semibold text-on-error shadow-sm hover:opacity-90"
                >
                  確認下架
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label="下架商品"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card text-ink-muted shadow-sm transition-colors hover:bg-petal-tint hover:text-error"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-5 px-5 md:grid md:grid-cols-2 md:items-start md:gap-8 md:px-6 md:pt-2">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px] bg-petal-soft shadow-sm">
          <ProductImage
            src={product.imageUrl}
            alt={`${product.title}實拍照片`}
            group={product.group}
            category={product.category}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-label={isFavorite ? '取消收藏商品' : '收藏商品'}
            aria-pressed={isFavorite}
            className="absolute right-4 top-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-surface-card/90 text-pink-deep shadow-sm backdrop-blur-xs transition-transform duration-150 hover:bg-surface-card active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep"
          >
            <Heart
              className="h-5 w-5"
              fill={isFavorite ? 'currentColor' : 'none'}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
        </div>

        <section className="flex flex-col gap-4 md:rounded-[24px] md:bg-surface-card md:p-6 md:shadow-sm">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-headline text-[24px] font-bold leading-8 text-ink">
              {product.title}
            </h2>
            <p className="font-display text-[24px] font-extrabold leading-8 text-pink-deep tabular-nums shrink-0">
              {formatPrice(product.price)}
            </p>
          </div>

          <dl className="flex flex-col gap-1.5 text-[16px] leading-6 text-ink">
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-muted shrink-0">團體：</dt>
              <dd className="font-semibold text-ink">{product.group}</dd>
            </div>
            {product.category && (
              <div className="flex items-baseline gap-2">
                <dt className="text-ink-muted shrink-0">種類：</dt>
                <dd className="font-semibold text-ink">{product.category}</dd>
              </div>
            )}
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-muted shrink-0">狀態：</dt>
              <dd className="font-semibold text-ink">{product.condition}</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="text-ink-muted shrink-0">交易方式：</dt>
              <dd className="font-semibold text-ink">{product.tradeMethod}</dd>
            </div>
          </dl>

          <p className="text-[14px] leading-[22px] text-ink-muted text-pretty">
            說明：{product.description}
          </p>

          {purchased && (
            <div
              role="status"
              className="rounded-[20px] bg-surface-card px-4 py-3 text-center text-[13px] font-medium leading-[18px] text-pink-deep shadow-sm md:bg-petal-tint"
            >
              已將「{product.title}」加入購買確認，正在為您聯繫賣家！
            </div>
          )}

          {/* Desktop action row */}
          <div className="mt-2 hidden grid-cols-3 items-center gap-3 md:grid">
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              aria-pressed={isFavorite}
              className="col-span-1 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-petal-soft px-4 py-3 text-[15px] font-semibold text-pink-ink transition-colors hover:bg-petal-tint active:scale-95"
            >
              <Heart
                className="h-4 w-4 text-pink-deep"
                fill={isFavorite ? 'currentColor' : 'none'}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{isFavorite ? '已收藏' : '收藏'}</span>
            </button>

            <button
              type="button"
              onClick={handleBuy}
              className="col-span-2 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-brand-pink px-6 py-3 text-[15px] font-semibold text-pink-ink shadow-sm transition-transform hover:opacity-90 active:scale-95"
            >
              {purchased ? '已加入購買確認' : '立即購買'}
            </button>
          </div>
        </section>
      </main>

      {/* Mobile fixed footer CTA matching Stitch ItemDetail */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-soft bg-surface-card/95 px-5 pb-[max(env(safe-area-inset-bottom),12px)] pt-3 shadow-lg backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            aria-pressed={isFavorite}
            className="col-span-1 inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1 rounded-full bg-petal-soft px-4 py-3 text-[15px] font-semibold text-pink-ink transition-colors duration-150 hover:bg-petal-tint active:scale-95"
          >
            <Heart
              className="h-4 w-4 text-pink-deep"
              fill={isFavorite ? 'currentColor' : 'none'}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{isFavorite ? '已收藏' : '收藏'}</span>
          </button>

          <button
            type="button"
            onClick={handleBuy}
            className="col-span-2 inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-full bg-brand-pink px-6 py-3 text-[15px] font-semibold text-pink-ink shadow-sm transition-transform duration-150 hover:opacity-90 active:scale-95"
          >
            {purchased ? '已加入購買確認' : '立即購買'}
          </button>
        </div>
      </footer>
    </div>
  );
}
