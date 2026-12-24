import { Plus } from 'lucide-react';
import type { TabKey } from '../types';

interface BottomNavProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  const navBtnClass = (tab: TabKey) =>
    `flex min-h-[44px] cursor-pointer flex-col items-center justify-center py-1 text-[13px] font-medium leading-[18px] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink rounded-lg ${
      activeTab === tab
        ? 'text-pink-deep font-semibold'
        : 'text-ink-muted hover:text-pink-deep'
    }`;

  return (
    <nav
      aria-label="主要導覽列"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-border-soft bg-surface-card/95 px-3 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 shadow-lg backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 items-end text-center">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={navBtnClass('home')}
        >
          首頁
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('categories')}
          aria-current={activeTab === 'categories' ? 'page' : undefined}
          className={navBtnClass('categories')}
        >
          分類
        </button>

        <div className="flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectTab('publish')}
            aria-label="發布商品"
            aria-current={activeTab === 'publish' ? 'page' : undefined}
            className="-mt-7 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-brand-pink text-pink-ink shadow-md transition-transform duration-150 hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep focus-visible:ring-offset-2"
          >
            <Plus className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
          </button>
          <span
            className={`text-[13px] leading-[18px] ${
              activeTab === 'publish' ? 'font-semibold text-pink-deep' : 'font-medium text-ink-muted'
            }`}
          >
            發布
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('favorites')}
          aria-current={activeTab === 'favorites' ? 'page' : undefined}
          className={navBtnClass('favorites')}
        >
          收藏
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          aria-current={activeTab === 'profile' ? 'page' : undefined}
          className={navBtnClass('profile')}
        >
          我的
        </button>
      </div>
    </nav>
  );
}
