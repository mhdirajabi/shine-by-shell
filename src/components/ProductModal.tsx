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
            marginBottom: '16px',
            paddingBottom: '12px',
            borderBottom: 'var(--rule-butter-dim)',
          }}
        >
          <span style={{ color: 'var(--color-desert-butter)', fontSize: '12px', fontWeight: 700 }}>
            {product.subtitle}
          </span>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="بستن">
            <X size={16} />
          </button>
        </div>

        <div className="quickview-grid">
          <div className="quickview-img">
            <img src={product.image} alt={product.name} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              {product.badge && <span className="badge">{product.badge}</span>}
              <span className="rating-pill" style={{ fontSize: '12px' }}>
                <Star size={13} fill="currentColor" />
                {toPersianDigits(product.rating.toFixed(1))} ({toPersianDigits(product.reviewsCount)}{' '}
                دیدگاه)
              </span>
            </div>

            <h2
              style={{
                margin: '0 0 10px',
                fontFamily: 'var(--font-gaisyr)',
                fontSize: '24px',
                color: 'var(--color-desert-butter)',
              }}
            >
              {product.name}
            </h2>
            <p style={{ margin: '0 0 16px', color: 'var(--color-ash)', fontSize: '13px', lineHeight: 1.7 }}>
              {product.fullDesc}
            </p>

            {product.variants && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, marginBottom: '8px', color: 'var(--color-white)' }}>
                  انتخاب رنگ:{' '}
                  <span style={{ color: 'var(--color-desert-butter)' }}>{selectedVariant}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {product.variants.map((variant) => (
                    <button
                      key={variant.name}
                      type="button"
                      className={`variant-chip ${selectedVariant === variant.name ? 'active' : ''}`}
                      onClick={() => setSelectedVariant(variant.name)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ backgroundColor: variant.colorHex, width: 12, height: 12 }}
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
                margin: '0 0 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '12px',
                color: 'var(--color-white)',
              }}
            >
              {product.highlights.map((h) => (
                <li key={h} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Check size={14} color="var(--color-desert-butter)" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                paddingTop: '16px',
                borderTop: 'var(--rule-butter-dim)',
              }}
            >
              <div className="price-block">
                {product.originalPrice && (
                  <span className="price-original">{formatPrice(product.originalPrice)}</span>
                )}
                <span className="price-current" style={{ fontSize: '18px', color: 'var(--color-desert-butter)' }}>
                  {formatPrice(product.price)}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="علاقه‌مندی"
                  style={{
                    backgroundColor: isWished ? 'var(--color-desert-butter)' : 'transparent',
                    color: isWished ? 'var(--color-void)' : 'var(--color-desert-butter)',
                  }}
                >
                  <Heart size={15} fill={isWished ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  className="btn-pill-filled"
                  onClick={() => {
                    onAddToCart(product, selectedVariant);
                    onClose();
                  }}
                >
                  <ShoppingBag size={14} />
                  <span>افزودن به سبد خرید</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
