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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Heart size={20} color="var(--pink-600)" fill="currentColor" />
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>
              علاقه‌مندی‌ها ({toPersianDigits(products.length)})
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="بستن">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {products.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
              <Heart size={44} color="var(--pink-300)" style={{ margin: '0 auto 0.75rem' }} />
              <p>هنوز محصولی به علاقه‌مندی‌هات اضافه نکردی.</p>
            </div>
          ) : (
            products.map((p) => (
              <div key={p.id} className="cart-item">
                <img src={p.image} alt={p.name} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                    <strong style={{ fontSize: '0.9rem' }}>{p.name}</strong>
                    <button
                      type="button"
                      onClick={() => onRemove(p.id)}
                      aria-label="حذف از علاقه‌مندی‌ها"
                      style={{ border: 'none', background: 'transparent', color: 'var(--text-muted)' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--lilac-600)', fontWeight: 700, margin: '0.3rem 0 0.55rem' }}>
                    {formatPrice(p.price)}
                  </div>
                  <button
                    type="button"
                    className="add-mini-btn"
                    onClick={() => onMoveToCart(p)}
                  >
                    <ShoppingBag size={14} />
                    انتقال به سبد خرید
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
