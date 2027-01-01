import { Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { CategoryStrip } from './components/CategoryStrip';
import { CheckoutModal } from './components/CheckoutModal';
import { FooterSections } from './components/FooterSections';
import { GiftBoxBuilder } from './components/GiftBoxBuilder';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProductCatalog, SortOption } from './components/ProductCatalog';
import { ProductModal } from './components/ProductModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS } from './data/products';
import { CartItem, CategoryId, Product } from './types';

const CART_STORAGE_KEY = 'shine-by-shell-cart-v1';
const WISHLIST_STORAGE_KEY = 'shine-by-shell-wishlist-v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['lip-oil-pearl', 'pink-dream-giftbox'];
    } catch {
      return ['lip-oil-pearl', 'pink-dream-giftbox'];
    }
  });

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [checkoutTotal, setCheckoutTotal] = useState<number | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistIds]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return;
    const timer = window.setTimeout(() => setToastMsg(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMsg]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveCategory(cat);
    scrollToSection('catalog');
  };

  const handleAddToCart = (product: Product, variant?: string) => {
    const chosenVariant = variant ?? product.variants?.[0]?.name;
    const itemId = chosenVariant ? `${product.id}__${chosenVariant}` : product.id;

    setCart((prev) => {
      const existing = prev.find((i) => i.id === itemId);
      if (existing) {
        return prev.map((i) => (i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: 1,
          variant: chosenVariant,
        },
      ];
    });
    showToast(`«${product.name}» به سبد خرید اضافه شد ✨`);
  };

  const handleAddCustomBox = (boxItem: CartItem) => {
    setCart((prev) => [...prev, boxItem]);
    setIsCartOpen(true);
    showToast('باکس هدیه اختصاصی شما با موفقیت ساخته شد و به سبد خرید اضافه شد 🎁');
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      if (prev.includes(id)) {
        showToast('از لیست علاقه‌مندی‌ها حذف شد');
        return prev.filter((w) => w !== id);
      }
      showToast('به لیست علاقه‌مندی‌ها اضافه شد 💖');
      return [...prev, id];
    });
  };

  return (
    <>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val.trim()) {
            const el = document.getElementById('catalog');
            if (el && window.scrollY < 200) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onNavigateSection={scrollToSection}
      />

      <main>
        <Hero
          onShopNow={() => scrollToSection('catalog')}
          onBuildGiftBox={() => scrollToSection('gift-studio')}
        />

        <CategoryStrip
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        <ProductCatalog
          products={filteredProducts}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onQuickAdd={(p) => handleAddToCart(p)}
        />

        <GiftBoxBuilder onAddCustomBox={handleAddCustomBox} />

        <FooterSections
          onSelectCategory={handleSelectCategory}
          onNotify={showToast}
        />
      </main>

      <ProductModal
        product={quickViewProduct}
        isWished={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckout={(_, finalTotal) => {
          setIsCartOpen(false);
          setCheckoutTotal(finalTotal);
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        products={wishlistProducts}
        onClose={() => setIsWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToCart={(p) => {
          handleAddToCart(p);
          setIsWishlistOpen(false);
          setIsCartOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutTotal !== null}
        totalAmount={checkoutTotal ?? 0}
        onClose={() => setCheckoutTotal(null)}
        onCompleteOrder={() => setCart([])}
      />

      {toastMsg && (
        <div className="toast-pill" role="status" aria-live="polite">
          <Sparkles size={15} color="#f5e78d" />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
