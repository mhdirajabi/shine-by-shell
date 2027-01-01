import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { Product } from '../types';
import { formatPrice, toPersianDigits } from '../utils/format';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onMoveToCart: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemove,
  onMoveToCart,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="لیست علاقه‌مندی‌ها"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Heart size={18} color="var(--color-desert-butter)" fill="currentColor" />
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-gaisyr)',
                fontSize: '20px',
                color: 'var(--color-desert-butter)',
              }}
            >
              علاقه‌مندی‌ها ({toPersianDigits(products.length)})
            </h2>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="بستن">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--color-ash)' }}>
              <Heart size={40} color="var(--color-desert-butter)" style={{ margin: '0 auto 12px' }} />
              <p>هنوز محصولی به لیست علاقه‌مندی‌ها اضافه نکرده‌اید.</p>
            </div>
          ) : (
            products.map((p) => (
              <div key={p.id} className="cart-item">
                <img src={p.image} alt={p.name} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <strong style={{ fontSize: '13px', color: 'var(--color-white)' }}>{p.name}</strong>
                    <button
                      type="button"
                      onClick={() => onRemove(p.id)}
                      aria-label="حذف از علاقه‌مندی‌ها"
                      style={{ border: 'none', background: 'transparent', color: 'var(--color-ash)' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <div
                    style={{
                      fontSize: '12px',
                      color: 'var(--color-desert-butter)',
                      fontWeight: 700,
                      margin: '6px 0 10px',
                    }}
                  >
                    {formatPrice(p.price)}
                  </div>
                  <button
                    type="button"
                    className="btn-add-bag"
                    onClick={() => onMoveToCart(p)}
                  >
                    <ShoppingBag size={13} />
                    <span>انتقال به سبد خرید</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
