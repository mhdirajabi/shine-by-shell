import { Heart, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { CategoryId, Product } from '../types';
import { calcDiscountPercent, formatPrice, toPersianDigits } from '../utils/format';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchQuery: string;
  onClearSearch: () => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCatalog({
  products,
  activeCategory,
  onSelectCategory,
  sortBy,
  onSortChange,
  searchQuery,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: ProductCatalogProps) {
  return (
    <section id="catalog" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker">
              <Sparkles size={15} />
              <span>فروشگاه شاین بای شل</span>
            </div>
            <h2 className="section-title">محصولات منتخب زیبایی و مراقبت</h2>
            <p className="section-subtitle">
              انتخاب‌شده با وسواس برای پوست‌های حساس، سلیقه‌های لطیف و هدیه‌های ماندگار
            </p>
          </div>
          {searchQuery.trim() && (
            <button type="button" className="btn btn-soft" onClick={onClearSearch}>
              پاک کردن جستجو: «{searchQuery}»
            </button>
          )}
        </div>

        <div className="catalog-toolbar">
          <div className="filter-pills" role="tablist" aria-label="فیلتر دسته‌بندی محصولات">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="مرتب‌سازی محصولات"
          >
            <option value="featured">پیشنهاد شاین بای شل</option>
            <option value="rating">محبوب‌ترین‌ها</option>
            <option value="price-asc">ارزان‌ترین به گران‌ترین</option>
            <option value="price-desc">گران‌ترین به ارزان‌ترین</option>
          </select>
        </div>

        {products.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '3rem 1rem',
              background: '#fff',
              borderRadius: '24px',
              border: '1px solid var(--border-soft)',
            }}
          >
            <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)' }}>
              محصولی با این مشخصات پیدا نشد.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSelectCategory('all');
                onClearSearch();
              }}
            >
              نمایش همه محصولات
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => {
              const isWished = wishlistIds.includes(product.id);
              const discount = calcDiscountPercent(product.price, product.originalPrice);

              return (
                <article key={product.id} className="product-card">
                  <div className="product-media" onClick={() => onQuickView(product)}>
                    <img src={product.image} alt={product.name} loading="lazy" />

                    <div className="product-badges">
                      {product.badge && (
                        <span className={`badge badge-${product.badgeType ?? 'pink'}`}>
                          {product.badge}
                        </span>
                      )}
                      {discount && (
                        <span className="badge badge-discount">
                          {toPersianDigits(discount)}٪ تخفیف
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`wishlist-fab ${isWished ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      aria-label={isWished ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                    >
                      <Heart size={17} fill={isWished ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="product-body">
                    <div className="product-meta-row">
                      <span className="en-script">{product.subtitle}</span>
                      <span className="rating-pill">
                        <Star size={13} fill="currentColor" />
                        {toPersianDigits(product.rating.toFixed(1))}
                      </span>
                    </div>

                    <h3 className="product-title" onClick={() => onQuickView(product)}>
                      {product.name}
                    </h3>
                    <p className="product-short">{product.shortDesc}</p>

                    {product.variants && (
                      <div className="swatches-row" aria-label="رنگ‌بندی موجود">
                        {product.variants.map((variant) => (
                          <span
                            key={variant.name}
                            className="swatch-dot"
                            style={{ backgroundColor: variant.colorHex }}
                            title={variant.name}
                          />
                        ))}
                      </div>
                    )}

                    <div className="product-footer">
                      <div className="price-block">
                        {product.originalPrice && (
                          <span className="price-original">
                            {formatPrice(product.originalPrice)}
                          </span>
                        )}
                        <span className="price-current">{formatPrice(product.price)}</span>
                      </div>

                      <button
                        type="button"
                        className="add-mini-btn"
                        onClick={() => onQuickAdd(product)}
                      >
                        <ShoppingBag size={15} />
                        افزودن
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
