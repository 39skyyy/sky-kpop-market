import type { TabKey } from '../types';

interface DesktopHeaderProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
}

const NAV_ITEMS: { key: Exclude<TabKey, 'publish'>; label: string }[] = [
  { key: 'home', label: '首頁' },
  { key: 'categories', label: '分類' },
  { key: 'favorites', label: '收藏' },
  { key: 'profile', label: '我的' },
];

export function DesktopHeader({ activeTab, onSelectTab }: DesktopHeaderProps) {
  return (
    <header className="sticky top-0 z-30 hidden border-b border-border-soft bg-blush-bg/95 backdrop-blur-md md:block">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-8 px-6 py-3.5">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="cursor-pointer font-display text-[26px] font-extrabold leading-none tracking-tight text-pink-deep whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink rounded-md"
        >
          SKY
        </button>

        <nav aria-label="主要導覽" className="flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onSelectTab(item.key)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer border-b-2 py-1 text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink rounded-sm ${
                  isActive
                    ? 'border-pink-deep text-pink-deep'
                    : 'border-transparent text-ink-muted hover:text-pink-deep'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onSelectTab('publish')}
          className="cursor-pointer rounded-full bg-brand-pink px-5 py-2 text-[15px] font-semibold text-pink-ink shadow-sm transition-transform duration-150 hover:opacity-90 active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep"
        >
          發布商品
        </button>
      </div>
    </header>
  );
}
