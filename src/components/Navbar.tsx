import { Heart, Search, ShoppingBag } from 'lucide-react';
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

const MARQUEE_MESSAGES = [
  'ارسال رایگان برای سفارش‌های بالای ۱,۵۰۰,۰۰۰ تومان در سراسر ایران',
  'بسته‌بندی هدیه رایگان با روبان ساتن و کارت پیام اختصاصی',
  '۱۰٪ تخفیف اولین خرید با کد SHELL10',
  'تضمین اصالت ۱۰۰٪ تمامی محصولات آرایشی و مراقبت پوست',
];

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
      <div className="announcement-marquee" aria-label="اطلاعیه‌های فروشگاه">
        <div className="announcement-track">
          {[...MARQUEE_MESSAGES, ...MARQUEE_MESSAGES].map((msg, idx) => (
            <span key={idx} className="announcement-item">
              <span>{msg}</span>
              <span className="announcement-sep" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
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
            <span className="brand-wordmark">شاین بای شل</span>
            <span className="brand-tagline">زیبایی، مراقبت پوست و باکس هدیه</span>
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
              <Search size={14} className="search-icon" />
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
              className="nav-control-btn"
              onClick={onOpenWishlist}
              aria-label="لیست علاقه‌مندی‌ها"
              title="علاقه‌مندی‌ها"
            >
              <Heart size={14} />
              <span>علاقه‌مندی</span>
              {wishlistCount > 0 && (
                <span className="nav-count">({toPersianDigits(wishlistCount)})</span>
              )}
            </button>

            <button
              type="button"
              className="nav-control-btn"
              onClick={onOpenCart}
              aria-label="سبد خرید"
              title="سبد خرید"
            >
              <ShoppingBag size={14} />
              <span>سبد خرید</span>
              {cartCount > 0 && <span className="nav-count">({toPersianDigits(cartCount)})</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
