import { Gift, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CartItem } from '../types';
import { formatPrice, toPersianDigits } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: (promoApplied: boolean, finalTotal: number) => void;
}

const FREE_SHIPPING_THRESHOLD = 1500000;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shippingCost = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 75000;
  const grandTotal = subtotal - promoDiscount + shippingCost;
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SHELL10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('کد تخفیف معتبر نیست (کد فعال: SHELL10)');
    }
  };

  return (
    <div
      className="overlay-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingBag size={20} color="var(--pink-600)" />
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>
              سبد خرید ({toPersianDigits(items.reduce((s, i) => s + i.quantity, 0))})
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="بستن سبد خرید">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length > 0 && (
            <div className="free-ship-bar">
              {remainingForFreeShip === 0 ? (
                <strong style={{ color: 'var(--lilac-600)' }}>
                  تبریک! ارسال سفارش شما کاملاً رایگان شد ✨
                </strong>
              ) : (
                <span>
                  فقط <strong>{formatPrice(remainingForFreeShip)}</strong> تا ارسال رایگان فاصله
                  دارید!
                </span>
              )}
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-secondary)' }}>
              <ShoppingBag size={44} color="var(--pink-300)" style={{ margin: '0 auto 0.75rem' }} />
              <p style={{ margin: '0 0 1rem' }}>سبد خریدت هنوز خالیه!</p>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                شروع خرید
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '0.5rem',
                    }}
                  >
                    <strong style={{ fontSize: '0.9rem' }}>{item.name}</strong>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="حذف کالا"
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--text-muted)',
                        padding: 2,
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {item.variant && (
                    <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                      رنگ: {item.variant}
                    </div>
                  )}

                  {item.isCustomGiftBox && item.customBoxDetails && (
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--lilac-600)',
                        background: 'var(--bg-soft-lilac)',
                        borderRadius: '10px',
                        padding: '0.4rem 0.6rem',
                        marginTop: '0.35rem',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.4rem',
                          fontWeight: 700,
                        }}
                      >
                        <Gift size={13} style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>محتویات: {item.customBoxDetails.items.join('، ')}</span>
                      </div>
                      {item.customBoxDetails.note && (
                        <div style={{ marginTop: '0.2rem', color: 'var(--text-secondary)' }}>
                          کارت: «{item.customBoxDetails.note}»
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: '0.6rem',
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: '0.88rem' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>

                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="افزایش تعداد"
                      >
                        <Plus size={14} />
                      </button>
                      <span style={{ fontSize: '0.86rem', fontWeight: 700 }}>
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="کاهش تعداد"
                      >
                        <Minus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: 'flex', gap: '0.45rem', marginBottom: '0.5rem' }}>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="کد تخفیف (مثلاً SHELL10)"
                style={{
                  flex: 1,
                  padding: '0.52rem 0.8rem',
                  borderRadius: '12px',
                  border: '1px solid var(--border-soft)',
                  fontSize: '0.83rem',
                  background: '#fff',
                }}
              />
              <button type="button" className="btn btn-soft" onClick={handleApplyPromo}>
                <Tag size={14} />
                اعمال
              </button>
            </div>
            {promoError && (
              <div style={{ fontSize: '0.76rem', color: 'var(--pink-600)', marginBottom: '0.5rem' }}>
                {promoError}
              </div>
            )}
            {promoApplied && (
              <div style={{ fontSize: '0.78rem', color: 'var(--lilac-600)', marginBottom: '0.5rem', fontWeight: 600 }}>
                کد تخفیف ۱۰٪ با موفقیت اعمال شد!
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.85rem', marginBottom: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>جمع محصولات</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--pink-600)', fontWeight: 600 }}>
                  <span>تخفیف کد SHELL10</span>
                  <span>- {formatPrice(promoDiscount)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>هزینه ارسال</span>
                <span>{shippingCost === 0 ? 'رایگان' : formatPrice(shippingCost)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 800,
                  fontSize: '1.02rem',
                  paddingTop: '0.45rem',
                  borderTop: '1px solid var(--border-soft)',
                }}
              >
                <span>مبلغ قابل پرداخت</span>
                <span style={{ color: 'var(--lilac-600)' }}>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => onCheckout(promoApplied, grandTotal)}
            >
              تکمیل و ثبت سفارش
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
