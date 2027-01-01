import { Heart, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { toPersianDigits } from '../utils/format';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onNavigateSection: (id: string) => void;
}

export function Navbar({
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onNavigateSection,
}: NavbarProps) {
  return (
    <>
      <div className="announcement-bar">
        <Sparkles size={15} />
        <span>ارسال رایگان برای سفارش‌های بالای ۱,۵۰۰,۰۰۰ تومان + بسته‌بندی هدیه رایگان با کد</span>
        <span className="announcement-code">SHELL10</span>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-lockup"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="brand-emblem">
              <img
                src="images/logo-official.png"
                alt="لوگوی رسمی Shine by Shell"
                className="brand-logo-img"
              />
            </div>
            <div className="brand-name">
              <span className="brand-name-en">Shine by Shell</span>
              <span className="brand-name-fa">زیبایی، مراقبت پوست و باکس هدیه</span>
            </div>
          </a>

          <nav className="header-nav" aria-label="منوی اصلی">
            <button type="button" className="nav-link" onClick={() => onNavigateSection('categories')}>
              دسته‌بندی‌ها
            </button>
            <button type="button" className="nav-link" onClick={() => onNavigateSection('catalog')}>
              فروشگاه
            </button>
            <button type="button" className="nav-link" onClick={() => onNavigateSection('gift-studio')}>
              ساخت باکس هدیه
            </button>
            <button type="button" className="nav-link" onClick={() => onNavigateSection('reviews')}>
              نظرات مشتریان
            </button>
          </nav>

          <div className="header-actions">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="جستجوی محصول، پک، اکسسوری..."
                aria-label="جستجوی محصولات"
              />
            </div>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenWishlist}
              aria-label="لیست علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
            >
              <Heart size={19} />
              {wishlistCount > 0 && (
                <span className="icon-badge">{toPersianDigits(wishlistCount)}</span>
              )}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              title="سبد خرید"
            >
              <ShoppingBag size={19} />
              {cartCount > 0 && <span className="icon-badge">{toPersianDigits(cartCount)}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
