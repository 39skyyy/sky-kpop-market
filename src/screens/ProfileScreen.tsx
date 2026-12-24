import { type FormEvent, useState } from 'react';
import { ArrowLeft, ChevronRight, Trash2 } from 'lucide-react';
import { ProductImage } from '../components/ProductImage';
import { formatDate, formatPrice } from '../data';
import type { OrderRecord, Product, ProfileSubView, UserProfile } from '../types';

interface ProfileScreenProps {
  profile: UserProfile;
  products: Product[];
  favoritesCount: number;
  orders: OrderRecord[];
  subView: ProfileSubView;
  onChangeSubView: (view: ProfileSubView) => void;
  onGoFavorites: () => void;
  onGoPublish: () => void;
  onSelectProduct: (product: Product) => void;
  onDeleteListing: (productId: string) => void;
  onUpdateProfile: (profile: UserProfile) => void;
  onResetDemoData: () => void;
}

export function ProfileScreen({
  profile,
  products,
  favoritesCount,
  orders,
  subView,
  onChangeSubView,
  onGoFavorites,
  onGoPublish,
  onSelectProduct,
  onDeleteListing,
  onUpdateProfile,
  onResetDemoData,
}: ProfileScreenProps) {
  const myListings = products.filter((p) => p.isMine);
  const [nicknameDraft, setNicknameDraft] = useState(profile.nickname);
  const [bioDraft, setBioDraft] = useState(profile.bio);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const openSettings = () => {
    setNicknameDraft(profile.nickname);
    setBioDraft(profile.bio);
    setSavedNotice(false);
    setConfirmReset(false);
    onChangeSubView('settings');
  };

  const handleSaveSettings = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextNickname = nicknameDraft.trim() || 'sky';
    const nextBio = bioDraft.trim() || 'NCTzen・台灣';
    onUpdateProfile({ nickname: nextNickname, bio: nextBio });
    setSavedNotice(true);
  };

  if (subView === 'listings') {
    return (
      <div className="flex flex-1 flex-col pb-28 md:pb-12">
        <header className="flex items-center gap-2 px-5 pb-3 pt-5 md:px-6 md:pt-7">
          <button
            type="button"
            onClick={() => onChangeSubView(null)}
            aria-label="返回我的頁面"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card text-ink shadow-sm transition-colors hover:bg-petal-tint"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
            我的發布
          </h1>
        </header>

        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-3 px-5 md:px-6">
          {myListings.length > 0 ? (
            myListings.map((item) => (
              <article
                key={item.id}
                className="flex items-center gap-3 rounded-[20px] bg-surface-card p-3 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-[12px] bg-petal-soft"
                >
                  <ProductImage
                    src={item.imageUrl}
                    alt={item.title}
                    group={item.group}
                    category={item.category}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(item)}
                  className="flex min-w-0 flex-1 cursor-pointer flex-col items-start gap-0.5 text-left"
                >
                  <h2 className="truncate w-full font-title text-[16px] font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="text-[13px] text-ink-muted">
                    {item.group}・{item.category}
                  </p>
                  <p className="font-display text-[15px] font-bold text-pink-deep tabular-nums">
                    {formatPrice(item.price)}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteListing(item.id)}
                  aria-label={`下架 ${item.title}`}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-petal-tint hover:text-error"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </article>
            ))
          ) : (
            <section className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[24px] bg-surface-card px-6 py-14 text-center shadow-sm">
              <p className="font-title text-[16px] font-semibold text-ink">
                你還沒有上架任何商品
              </p>
              <p className="text-[14px] text-ink-muted">
                把閒置的小卡、娃娃或手燈放上來吧！
              </p>
              <button
                type="button"
                onClick={onGoPublish}
                className="mt-2 min-h-[44px] cursor-pointer rounded-full bg-brand-pink px-6 py-2.5 text-[14px] font-semibold text-pink-ink shadow-sm transition-transform hover:opacity-90 active:scale-95"
              >
                立即發布
              </button>
            </section>
          )}
        </main>
      </div>
    );
  }

  if (subView === 'transactions') {
    return (
      <div className="flex flex-1 flex-col pb-28 md:pb-12">
        <header className="flex items-center gap-2 px-5 pb-3 pt-5 md:px-6 md:pt-7">
          <button
            type="button"
            onClick={() => onChangeSubView(null)}
            aria-label="返回我的頁面"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card text-ink shadow-sm transition-colors hover:bg-petal-tint"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
            交易紀錄
          </h1>
        </header>

        <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-3 px-5 md:px-6">
          {orders.length > 0 ? (
            orders.map((order) => (
              <article
                key={order.id}
                className="flex items-center gap-3 rounded-[20px] bg-surface-card p-3 shadow-sm"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[12px] bg-petal-soft">
                  <ProductImage
                    src={order.imageUrl}
                    alt={order.productTitle}
                    group={order.productGroup}
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="truncate font-title text-[16px] font-semibold text-ink">
                      {order.productTitle}
                    </h2>
                    <span className="shrink-0 font-display text-[15px] font-bold text-pink-deep tabular-nums">
                      {formatPrice(order.price)}
                    </span>
                  </div>
                  <p className="text-[13px] text-ink-muted">
                    {order.productGroup}・{order.status}
                  </p>
                  <p className="text-[12px] text-ink-subtle tabular-nums">
                    {formatDate(order.orderedAt)}
                  </p>
                </div>
              </article>
            ))
          ) : (
            <section className="flex flex-1 flex-col items-center justify-center gap-3 rounded-[24px] bg-surface-card px-6 py-14 text-center shadow-sm">
              <p className="font-title text-[16px] font-semibold text-ink">
                目前沒有交易紀錄
              </p>
              <p className="text-[14px] text-ink-muted">
                在商品詳情點擊「立即購買」後，購買紀錄會顯示在這裡。
              </p>
            </section>
          )}
        </main>
      </div>
    );
  }

  if (subView === 'settings') {
    return (
      <div className="flex flex-1 flex-col pb-28 md:pb-12">
        <header className="flex items-center gap-2 px-5 pb-3 pt-5 md:px-6 md:pt-7">
          <button
            type="button"
            onClick={() => onChangeSubView(null)}
            aria-label="返回我的頁面"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card text-ink shadow-sm transition-colors hover:bg-petal-tint"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
            設定
          </h1>
        </header>

        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-5 px-5 md:px-6">
          <form onSubmit={handleSaveSettings} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
              <span className="font-title text-[16px] font-semibold text-ink">
                暱稱
              </span>
              <input
                type="text"
                value={nicknameDraft}
                onChange={(e) => {
                  setNicknameDraft(e.target.value);
                  setSavedNotice(false);
                }}
                className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] text-ink shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-title text-[16px] font-semibold text-ink">
                個人簡介
              </span>
              <input
                type="text"
                value={bioDraft}
                onChange={(e) => {
                  setBioDraft(e.target.value);
                  setSavedNotice(false);
                }}
                className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] text-ink shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
              />
            </label>

            {savedNotice && (
              <p
                role="status"
                className="rounded-[20px] bg-surface-card px-4 py-3 text-center text-[13px] font-medium text-pink-deep shadow-sm"
              >
                個人資料已儲存！
              </p>
            )}

            <button
              type="submit"
              className="min-h-[48px] cursor-pointer rounded-full bg-brand-pink px-6 py-3 text-[15px] font-semibold text-pink-ink shadow-sm transition-transform hover:opacity-90 active:scale-95"
            >
              儲存設定
            </button>
          </form>

          <div className="border-t border-border-soft pt-5">
            {confirmReset ? (
              <div className="flex items-center justify-between gap-3 rounded-[20px] bg-surface-card p-4 shadow-sm">
                <p className="text-[13px] text-ink">
                  確定要清除自訂資料並還原預設商品嗎？
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[36px] cursor-pointer rounded-full bg-petal-tint px-3 text-[13px] font-medium text-ink"
                  >
                    取消
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetDemoData();
                      setConfirmReset(false);
                    }}
                    className="min-h-[36px] cursor-pointer rounded-full bg-error px-3 text-[13px] font-semibold text-on-error"
                  >
                    重設
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="min-h-[48px] w-full cursor-pointer rounded-[20px] bg-surface-card px-5 py-3 text-left text-[15px] font-semibold text-error shadow-sm transition-colors hover:bg-petal-tint"
              >
                重設預設資料
              </button>
            )}
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col pb-28 md:pb-12">
      <header className="px-5 pb-3 pt-5 md:px-6 md:pt-7">
        <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
          我的
        </h1>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-5 px-5 md:px-6">
        <section aria-label="個人資料" className="flex items-center gap-4">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-petal-soft font-display text-[28px] font-extrabold text-pink-deep shadow-sm"
            role="img"
            aria-label={`${profile.nickname} 的粉紅色頭像`}
          >
            {profile.nickname.slice(0, 1).toUpperCase()}
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-[18px] font-bold leading-[26px] text-ink">
              暱稱：{profile.nickname}
            </h2>
            <p className="text-[14px] leading-[22px] text-ink-muted">
              {profile.bio}
            </p>
          </div>
        </section>

        <section aria-label="交易統計" className="grid grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => onChangeSubView('listings')}
            className="flex cursor-pointer flex-col items-center gap-1 rounded-[20px] bg-surface-card p-4 text-center shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <p className="font-display text-[24px] font-extrabold leading-8 text-pink-deep tabular-nums">
              {myListings.length}
            </p>
            <p className="text-[13px] font-medium leading-[18px] text-ink-muted">
              發布
            </p>
          </button>

          <button
            type="button"
            onClick={onGoFavorites}
            className="flex cursor-pointer flex-col items-center gap-1 rounded-[20px] bg-surface-card p-4 text-center shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <p className="font-display text-[24px] font-extrabold leading-8 text-pink-deep tabular-nums">
              {favoritesCount}
            </p>
            <p className="text-[13px] font-medium leading-[18px] text-ink-muted">
              收藏
            </p>
          </button>

          <button
            type="button"
            onClick={() => onChangeSubView('transactions')}
            className="flex cursor-pointer flex-col items-center gap-1 rounded-[20px] bg-surface-card p-4 text-center shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <p className="font-display text-[24px] font-extrabold leading-8 text-pink-deep tabular-nums">
              {orders.length}
            </p>
            <p className="text-[13px] font-medium leading-[18px] text-ink-muted">
              購買
            </p>
          </button>
        </section>

        <nav aria-label="個人功能選單" className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onChangeSubView('listings')}
            className="flex min-h-[58px] cursor-pointer items-center justify-between rounded-[20px] bg-surface-card px-5 py-4 text-left shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <span className="font-title text-[16px] font-semibold text-ink">
              我的發布
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onGoFavorites}
            className="flex min-h-[58px] cursor-pointer items-center justify-between rounded-[20px] bg-surface-card px-5 py-4 text-left shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <span className="font-title text-[16px] font-semibold text-ink">
              我的收藏
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onChangeSubView('transactions')}
            className="flex min-h-[58px] cursor-pointer items-center justify-between rounded-[20px] bg-surface-card px-5 py-4 text-left shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <span className="font-title text-[16px] font-semibold text-ink">
              交易紀錄
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openSettings}
            className="flex min-h-[58px] cursor-pointer items-center justify-between rounded-[20px] bg-surface-card px-5 py-4 text-left shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
          >
            <span className="font-title text-[16px] font-semibold text-ink">
              設定
            </span>
            <ChevronRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          </button>
        </nav>
      </main>
    </div>
  );
}
