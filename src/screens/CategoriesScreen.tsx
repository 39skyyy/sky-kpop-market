import { ChevronRight } from 'lucide-react';
import { GROUPS, MERCH_CATEGORIES, type Product } from '../types';

interface CategoriesScreenProps {
  products: Product[];
  onPickGroup: (group: string) => void;
  onPickCategory: (category: string) => void;
}

export function CategoriesScreen({
  products,
  onPickGroup,
  onPickCategory,
}: CategoriesScreenProps) {
  return (
    <div className="flex flex-1 flex-col pb-28 md:pb-12">
      <header className="px-5 pb-3 pt-5 md:px-6 md:pt-7">
        <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
          分類
        </h1>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-5 md:px-6">
        <section aria-label="依團體瀏覽" className="flex flex-col gap-3">
          <h2 className="font-title text-[16px] font-semibold text-ink-muted">
            團體分類
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-4">
            {GROUPS.map((group) => {
              const count = products.filter((p) => p.group === group).length;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => onPickGroup(group)}
                  className="flex min-h-[84px] cursor-pointer flex-col items-start justify-between rounded-[20px] bg-surface-card p-4 text-left shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
                >
                  <span className="font-display text-[17px] font-bold text-ink">
                    {group}
                  </span>
                  <span className="text-[13px] font-medium text-pink-deep tabular-nums">
                    {count} 件商品
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section aria-label="依商品種類瀏覽" className="flex flex-col gap-3">
          <h2 className="font-title text-[16px] font-semibold text-ink-muted">
            周邊種類
          </h2>
          <div className="flex flex-col gap-3">
            {MERCH_CATEGORIES.map((category) => {
              const count = products.filter((p) => p.category.includes(category)).length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onPickCategory(category)}
                  className="flex min-h-[58px] cursor-pointer items-center justify-between rounded-[20px] bg-surface-card px-5 py-4 text-left shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-title text-[16px] font-semibold text-ink">
                      {category}
                    </span>
                    <span className="text-[13px] text-ink-subtle tabular-nums">
                      {count} 件
                    </span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
