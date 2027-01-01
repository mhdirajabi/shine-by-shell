import { Check, Heart, ShoppingBag, Star, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/format';

interface ProductModalProps {
  product: Product | null;
  isWished: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, variant?: string) => void;
}

export function ProductModal({
  product,
  isWished,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductModalProps) {
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(undefined);

  useEffect(() => {
    setSelectedVariant(product?.variants?.[0]?.name);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="overlay-backdrop overlay-center"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
          }}
        >
          <span className="en-script" style={{ color: 'var(--lilac-600)', fontWeight: 600 }}>
            {product.subtitle}
          </span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="بستن">
            <X size={18} />
          </button>
        </div>

        <div className="quickview-grid">
          <div className="quickview-img">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
              {product.badge && (
                <span className={`badge badge-${product.badgeType ?? 'pink'}`}>{product.badge}</span>
              )}
              <span className="rating-pill" style={{ fontSize: '0.84rem' }}>
                <Star size={14} fill="currentColor" />
                {toPersianDigits(product.rating.toFixed(1))} ({toPersianDigits(product.reviewsCount)}{' '}
                دیدگاه)
              </span>
            </div>

            <h2 style={{ margin: '0 0 0.65rem', fontSize: '1.45rem' }}>{product.name}</h2>
            <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              {product.fullDesc}
            </p>

            {product.variants && (
              <div style={{ marginBottom: '1.1rem' }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  انتخاب رنگ: <span style={{ color: 'var(--pink-600)' }}>{selectedVariant}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {product.variants.map((variant) => (
                    <button
                      key={variant.name}
                      type="button"
                      className={`variant-chip ${selectedVariant === variant.name ? 'active' : ''}`}
                      onClick={() => setSelectedVariant(variant.name)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ backgroundColor: variant.colorHex, width: 14, height: 14 }}
                      />
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '0 0 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                fontSize: '0.86rem',
                color: 'var(--text-secondary)',
              }}
            >
              {product.highlights.map((h) => (
                <li key={h} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Check size={15} color="var(--pink-500)" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-soft)',
              }}
            >
              <div className="price-block">
                {product.originalPrice && (
                  <span className="price-original">{formatPrice(product.originalPrice)}</span>
                )}
                <span className="price-current" style={{ fontSize: '1.2rem' }}>
                  {formatPrice(product.price)}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem' }}>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="علاقه‌مندی"
                  style={{
                    color: isWished ? 'var(--pink-600)' : undefined,
                    background: isWished ? 'var(--pink-100)' : undefined,
                  }}
                >
                  <Heart size={18} fill={isWished ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    onAddToCart(product, selectedVariant);
                    onClose();
                  }}
                >
                  <ShoppingBag size={18} />
                  افزودن به سبد خرید
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
