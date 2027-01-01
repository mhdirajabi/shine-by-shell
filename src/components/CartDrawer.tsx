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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={18} color="var(--color-desert-butter)" />
            <h2
              style={{
                margin: 0,
                fontFamily: 'var(--font-gaisyr)',
                fontSize: '20px',
                color: 'var(--color-desert-butter)',
              }}
            >
              سبد خرید ({toPersianDigits(items.reduce((s, i) => s + i.quantity, 0))})
            </h2>
          </div>
          <button type="button" className="icon-close-btn" onClick={onClose} aria-label="بستن سبد خرید">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {items.length > 0 && (
            <div className="free-ship-bar">
              {remainingForFreeShip === 0 ? (
                <strong style={{ color: 'var(--color-desert-butter)' }}>
                  ارسال سفارش شما کاملاً رایگان شد ✦
                </strong>
              ) : (
                <span style={{ color: 'var(--color-white)' }}>
                  فقط <strong style={{ color: 'var(--color-desert-butter)' }}>{formatPrice(remainingForFreeShip)}</strong> تا ارسال رایگان فاصله دارید.
                </span>
              )}
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          )}

          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--color-ash)' }}>
              <ShoppingBag size={40} color="var(--color-desert-butter)" style={{ margin: '0 auto 12px' }} />
              <p style={{ margin: '0 0 16px' }}>سبد خرید شما هنوز خالی است.</p>
              <button type="button" className="btn-pill-filled" onClick={onClose}>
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
                      gap: '8px',
                    }}
                  >
                    <strong style={{ fontSize: '13px', color: 'var(--color-white)' }}>
                      {item.name}
                    </strong>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label="حذف کالا"
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: 'var(--color-ash)',
                        padding: 2,
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  {item.variant && (
                    <div style={{ fontSize: '11px', color: 'var(--color-ash)', marginTop: '2px' }}>
                      رنگ: {item.variant}
                    </div>
                  )}

                  {item.isCustomGiftBox && item.customBoxDetails && (
                    <div
                      style={{
                        fontSize: '11px',
                        color: 'var(--color-desert-butter)',
                        background: 'var(--color-ink)',
                        border: 'var(--rule-butter-dim)',
                        padding: '6px 8px',
                        marginTop: '6px',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '6px',
                          fontWeight: 700,
                        }}
                      >
                        <Gift size={12} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>محتویات: {item.customBoxDetails.items.join('، ')}</span>
                      </div>
                      {item.customBoxDetails.note && (
                        <div style={{ marginTop: '4px', color: 'var(--color-ash)' }}>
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
                      marginTop: '10px',
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: '13px', color: 'var(--color-white)' }}>
                      {formatPrice(item.price * item.quantity)}
                    </span>

                    <div className="qty-control">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label="افزایش تعداد"
                      >
                        <Plus size={13} />
                      </button>
                      <span style={{ fontSize: '12px', fontWeight: 700 }}>
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label="کاهش تعداد"
                      >
                        <Minus size={13} />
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
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="کد تخفیف (مثلاً SHELL10)"
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: '0px',
                  border: 'var(--rule-butter-dim)',
                  fontSize: '12px',
                  background: 'var(--color-ink)',
                  color: 'var(--color-white)',
                }}
              />
              <button type="button" className="nav-control-btn" onClick={handleApplyPromo}>
                <Tag size={13} />
                <span>اعمال</span>
              </button>
            </div>
            {promoError && (
              <div style={{ fontSize: '11px', color: 'var(--color-desert-butter)', marginBottom: '8px' }}>
                {promoError}
              </div>
            )}
            {promoApplied && (
              <div style={{ fontSize: '11px', color: 'var(--color-desert-butter)', marginBottom: '8px', fontWeight: 700 }}>
                کد تخفیف ۱۰٪ با موفقیت اعمال شد.
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-ash)' }}>
                <span>جمع محصولات</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-desert-butter)', fontWeight: 700 }}>
                  <span>تخفیف کد ویژه</span>
                  <span>- {formatPrice(promoDiscount)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--color-ash)' }}>
                <span>هزینه ارسال</span>
                <span>{shippingCost === 0 ? 'رایگان' : formatPrice(shippingCost)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontWeight: 700,
                  fontSize: '15px',
                  paddingTop: '10px',
                  borderTop: 'var(--rule-butter-dim)',
                  color: 'var(--color-white)',
                }}
              >
                <span>مبلغ قابل پرداخت</span>
                <span style={{ color: 'var(--color-desert-butter)' }}>{formatPrice(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-pill-filled"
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
