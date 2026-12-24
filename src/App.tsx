import { useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { DesktopHeader } from './components/DesktopHeader';
import {
  INITIAL_FAVORITES,
  INITIAL_PRODUCTS,
  INITIAL_PROFILE,
  loadInitialFavorites,
  loadInitialOrders,
  loadInitialProducts,
  loadInitialProfile,
  saveToStorage,
  STORAGE_KEYS,
} from './data';
import { CategoriesScreen } from './screens/CategoriesScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { PublishScreen } from './screens/PublishScreen';
import type { OrderRecord, Product, ProfileSubView, TabKey, UserProfile } from './types';

export default function App() {
  const [products, setProducts] = useState<Product[]>(loadInitialProducts);
  const [favorites, setFavorites] = useState<string[]>(loadInitialFavorites);
  const [orders, setOrders] = useState<OrderRecord[]>(loadInitialOrders);
  const [profile, setProfile] = useState<UserProfile>(loadInitialProfile);

  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [profileSubView, setProfileSubView] = useState<ProfileSubView>(null);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [activeGroup, setActiveGroup] = useState<string>('全部');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [storageWarning, setStorageWarning] = useState<string>('');

  useEffect(() => {
    const ok = saveToStorage(STORAGE_KEYS.products, products);
    if (!ok) {
      setStorageWarning('瀏覽器儲存空間已滿，部分新圖片可能無法保存。');
    } else {
      setStorageWarning('');
    }
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.favorites, favorites);
  }, [favorites]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.profile, profile);
  }, [profile]);

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId) ?? null
    : null;

  const handleSelectTab = (tab: TabKey) => {
    setSelectedProductId(null);
    setProfileSubView(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProductId(product.id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handlePublish = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    setActiveGroup('全部');
    setActiveCategory(null);
    setSearchQuery('');
    window.setTimeout(() => {
      setActiveTab('home');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 850);
  };

  const handleDeleteListing = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setFavorites((prev) => prev.filter((id) => id !== productId));
    if (selectedProductId === productId) {
      setSelectedProductId(null);
    }
  };

  const handlePurchase = (product: Product) => {
    const record: OrderRecord = {
      id: `order-${Date.now()}`,
      productId: product.id,
      productTitle: product.title,
      productGroup: product.group,
      price: product.price,
      imageUrl: product.imageUrl,
      orderedAt: Date.now(),
      status: '待賣家確認',
    };
    setOrders((prev) => [record, ...prev]);
  };

  const handlePickGroup = (group: string) => {
    setActiveGroup(group);
    setActiveCategory(null);
    setSearchQuery('');
    setActiveTab('home');
  };

  const handlePickCategory = (category: string) => {
    setActiveGroup('全部');
    setActiveCategory(category);
    setSearchQuery('');
    setActiveTab('home');
  };

  const handleResetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setFavorites(INITIAL_FAVORITES);
    setOrders([]);
    setProfile(INITIAL_PROFILE);
    setActiveGroup('全部');
    setActiveCategory(null);
    setSearchQuery('');
    setProfileSubView(null);
    setSelectedProductId(null);
    setActiveTab('home');
  };

  const showBottomNav = !selectedProduct && activeTab !== 'publish';

  return (
    <div className="min-h-screen bg-blush-bg text-ink">
      <DesktopHeader activeTab={activeTab} onSelectTab={handleSelectTab} />

      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-blush-bg md:min-h-[calc(100vh-64px)] md:max-w-5xl">
        {storageWarning && (
          <div
            role="alert"
            className="mx-5 mt-3 rounded-[16px] bg-surface-card px-4 py-2 text-center text-[12px] text-error shadow-sm md:mx-6"
          >
            {storageWarning}
          </div>
        )}

        {selectedProduct ? (
          <ProductDetailScreen
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct.id)}
            onBack={() => setSelectedProductId(null)}
            onToggleFavorite={handleToggleFavorite}
            onPurchase={handlePurchase}
            onDeleteListing={handleDeleteListing}
          />
        ) : activeTab === 'home' ? (
          <HomeScreen
            products={products}
            favorites={favorites}
            activeGroup={activeGroup}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
            onChangeGroup={setActiveGroup}
            onClearCategory={() => setActiveCategory(null)}
            onChangeSearch={setSearchQuery}
            onSelectProduct={handleSelectProduct}
            onToggleFavorite={handleToggleFavorite}
            onGoPublish={() => handleSelectTab('publish')}
          />
        ) : activeTab === 'categories' ? (
          <CategoriesScreen
            products={products}
            onPickGroup={handlePickGroup}
            onPickCategory={handlePickCategory}
          />
        ) : activeTab === 'publish' ? (
          <PublishScreen
            onBack={() => handleSelectTab('home')}
            onPublish={handlePublish}
          />
        ) : activeTab === 'favorites' ? (
          <FavoritesScreen
            products={products}
            favorites={favorites}
            onSelectProduct={handleSelectProduct}
            onToggleFavorite={handleToggleFavorite}
            onGoHome={() => handleSelectTab('home')}
          />
        ) : (
          <ProfileScreen
            profile={profile}
            products={products}
            favoritesCount={favorites.length}
            orders={orders}
            subView={profileSubView}
            onChangeSubView={setProfileSubView}
            onGoFavorites={() => handleSelectTab('favorites')}
            onGoPublish={() => handleSelectTab('publish')}
            onSelectProduct={handleSelectProduct}
            onDeleteListing={handleDeleteListing}
            onUpdateProfile={setProfile}
            onResetDemoData={handleResetDemoData}
          />
        )}
      </div>

      {showBottomNav && (
        <BottomNav activeTab={activeTab} onSelectTab={handleSelectTab} />
      )}
    </div>
  );
}
