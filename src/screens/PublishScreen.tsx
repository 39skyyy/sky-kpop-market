import { type ChangeEvent, type FormEvent, useRef, useState } from 'react';
import { ArrowLeft, Camera, X } from 'lucide-react';
import { compressImageFile } from '../data';
import { GROUPS, type Product } from '../types';

interface PublishScreenProps {
  onBack: () => void;
  onPublish: (product: Product) => void;
}

export function PublishScreen({ onBack, onPublish }: PublishScreenProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [title, setTitle] = useState('');
  const [group, setGroup] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState('');
  const [tradeMethod, setTradeMethod] = useState('面交、郵寄');
  const [description, setDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('請選擇圖片檔案。');
      return;
    }
    try {
      setErrorMsg('');
      const compressed = await compressImageFile(file);
      setImagePreview(compressed);
    } catch {
      setErrorMsg('圖片讀取失敗，請換一張圖片再試。');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    const trimmedTitle = title.trim();
    const numericPrice = Number(price);

    if (!trimmedTitle) {
      setErrorMsg('請輸入商品名稱。');
      return;
    }
    if (!group) {
      setErrorMsg('請選擇團體。');
      return;
    }
    if (!price || Number.isNaN(numericPrice) || numericPrice <= 0) {
      setErrorMsg('請輸入有效的商品價格。');
      return;
    }

    setErrorMsg('');
    setSubmitting(true);

    const newProduct: Product = {
      id: `item-${Date.now()}`,
      title: trimmedTitle,
      group,
      category: category.trim() || '周邊',
      price: Math.round(numericPrice),
      condition: condition.trim() || '近全新',
      tradeMethod: tradeMethod.trim() || '面交、郵寄',
      description: description.trim() || '歡迎私訊確認商品細節與出貨時間。',
      imageUrl: imagePreview || undefined,
      createdAt: Date.now(),
      isMine: true,
    };

    onPublish(newProduct);
    setSuccessMsg('商品已成功上架至 SKY 市集！');
    setTitle('');
    setGroup('');
    setCategory('');
    setPrice('');
    setCondition('');
    setDescription('');
    setImagePreview('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-1 flex-col pb-28 md:pb-12">
      <header className="flex items-center gap-2 px-5 pb-3 pt-5 md:px-6 md:pt-7">
        <button
          type="button"
          onClick={onBack}
          aria-label="返回首頁"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-surface-card text-ink shadow-sm transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-pink"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <h1 className="font-headline text-[24px] font-bold leading-8 text-ink">
          發布・上架商品
        </h1>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-5 px-5 md:px-6">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="選擇商品照片"
          />

          {imagePreview ? (
            <div className="relative h-52 w-full overflow-hidden rounded-[24px] bg-petal-soft shadow-sm">
              <img
                src={imagePreview}
                alt="商品預覽照片"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImagePreview('');
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                aria-label="移除照片"
                className="absolute right-3 top-3 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-surface-card/90 text-ink shadow-sm hover:bg-surface-card"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-3 right-3 cursor-pointer rounded-full bg-surface-card/90 px-3.5 py-1.5 text-[13px] font-medium text-pink-deep shadow-sm hover:bg-surface-card"
              >
                更換照片
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex h-44 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-[24px] bg-petal-soft text-pink-deep transition-colors duration-150 hover:bg-petal-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-deep"
            >
              <Camera className="h-7 w-7" aria-hidden="true" />
              <span className="font-title text-[16px] font-semibold text-pink-deep">
                + 上傳照片
              </span>
              <span className="text-[12px] text-pink-deep/80">
                可選擇實拍圖片（選填）
              </span>
            </button>
          )}

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              商品名稱
            </span>
            <input
              type="text"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="請輸入商品名稱"
              required
              className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              團體
            </span>
            <select
              name="group"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              required
              className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            >
              <option value="">請選擇團體</option>
              {GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              種類
            </span>
            <input
              type="text"
              name="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="小卡・專輯・娃娃・手燈"
              className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              價格
            </span>
            <input
              type="number"
              name="price"
              inputMode="numeric"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="NT$"
              required
              className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle tabular-nums shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              狀態
            </span>
            <input
              type="text"
              name="condition"
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              placeholder="近全新・有使用痕跡"
              className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              交易方式
            </span>
            <input
              type="text"
              name="tradeMethod"
              value={tradeMethod}
              onChange={(e) => setTradeMethod(e.target.value)}
              placeholder="面交・郵寄・賣貨便"
              className="w-full rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </label>

          <label className="flex flex-col gap-2">
            <span className="font-title text-[16px] font-semibold text-ink">
              說明
            </span>
            <textarea
              name="description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="補充商品狀況、包裝方式或注意事項（選填）"
              className="w-full resize-none rounded-[20px] border-0 bg-surface-card px-4 py-3 text-[14px] leading-[22px] text-ink placeholder:text-ink-subtle shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-pink"
            />
          </label>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-[20px] bg-surface-card px-4 py-3 text-center text-[13px] font-medium text-error shadow-sm"
            >
              {errorMsg}
            </div>
          )}

          {successMsg && (
            <div
              role="status"
              className="rounded-[20px] bg-surface-card px-4 py-3 text-center text-[13px] font-medium text-pink-deep shadow-sm"
            >
              {successMsg}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center rounded-full bg-brand-pink px-6 py-4 text-[15px] font-semibold text-pink-ink shadow-sm transition-transform duration-150 hover:opacity-90 active:scale-95 disabled:opacity-60"
          >
            上架商品
          </button>
        </form>
      </main>
    </div>
  );
}
