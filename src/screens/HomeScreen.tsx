import { Search, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { GROUPS, type Product } from '../types';

interface HomeScreenProps {
  products: Product[];
  favorites: string[];
  activeGroup: string;
  activeCategory: string | null;
  searchQuery: string;
  onChangeGroup: (group: string) => void;
  onClearCategory: () => void;
  onChangeSearch: (query: string) => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onGoPublish: () => void;
}

const FILTER_GROUPS = ['全部', ...GROUPS];

export function HomeScreen({
  products,
  favorites,
  activeGroup,
  activeCategory,
  searchQuery,
  onChangeGroup,
  onClearCategory,
  onChangeSearch,
  onSelectProduct,
  onToggleFavorite,
  onGoPublish,
}: HomeScreenProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    const matchGroup = activeGroup === '全部' || product.group === activeGroup;
    const matchCategory = !activeCategory || product.category.includes(activeCategory);
    const matchQuery =
      !normalizedQuery ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.group.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);
    return matchGroup && matchCategory && matchQuery;
  });

  const handleResetFilters = () => {
    onChangeGroup('全部');
    onClearCategory();
    onChangeSearch('');
  };

  return (
    <div className="flex flex-1 flex-col">
      <header className="flex flex-col gap-3 px-5 pb-2 pt-5 md:px-6 md:pt-7">
        <h1 className="font-display text-[28px] font-extrabold leading-[34px] tracking-tight text-pink-deep md:hidden">
          SKY
        </h1>

        <div className="relative flex items-center md:max-w-xl">
          <span className="sr-only">搜尋商品</span>
          <Search
            className="pointer-events-none absolute left-4 h-[18px] w-[18px] text-ink-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder="搜尋小卡、娃娃、專輯"
            aria-label="搜尋商品"
            className="w-full rounded-full border-0 bg-surface-card py-3 pl-11 pr-10 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearch('')}
              aria-label="清除搜尋"
              className="absolute right-2 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ink-subtle hover:bg-petal-tint hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-4 px-5 pb-28 pt-3 md:gap-5 md:px-6 md:pb-12">
        <nav
          aria-label="團體分類"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto py-1"
        >
          {FILTER_GROUPS.map((group) => {
            const isActive = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChangeGroup(group)}
                className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full px-4 py-2 text-[13px] font-medium leading-[18px] shadow-sm transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep ${
                  isActive
                    ? 'bg-brand-pink font-semibold text-pink-ink'
                    : 'bg-surface-card text-ink hover:bg-petal-tint'
                }`}
              >
                {group}
              </button>
            );
          })}

          {activeCategory && (
            <button
              type="button"
              onClick={onClearCategory}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 rounded-full bg-petal-soft px-3.5 py-2 text-[13px] font-medium leading-[18px] text-pink-ink transition-colors hover:bg-petal-tint whitespace-nowrap"
              aria-label={`移除種類篩選：${activeCategory}`}
            >
              <span>種類：{activeCategory}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </nav>

        {filteredProducts.length > 0 ? (
          <section
            aria-label="熱門周邊商品"
            className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-5"
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onSelect={onSelectProduct}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </section>
        ) : (
          <section className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[24px] bg-surface-card px-6 py-14 text-center shadow-sm">
            <p className="font-title text-[16px] font-semibold text-ink">
              找不到符合條件的商品
            </p>
            <p className="text-[14px] text-ink-muted">
              試試其他關鍵字、切換團體分類，或立即上架你的周邊商品。
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[42px] cursor-pointer rounded-full bg-petal-soft px-5 py-2 text-[14px] font-semibold text-pink-ink transition-colors hover:bg-petal-tint"
              >
                顯示全部商品
              </button>
              <button
                type="button"
                onClick={onGoPublish}
                className="min-h-[42px] cursor-pointer rounded-full bg-brand-pink px-5 py-2 text-[14px] font-semibold text-pink-ink shadow-sm transition-transform hover:opacity-90 active:scale-95"
              >
                發布商品
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
