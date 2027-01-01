import { CheckCircle2, Gift, Sparkles, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { formatPrice, toPersianDigits } from '../utils/format';

interface CheckoutModalProps {
  isOpen: boolean;
  totalAmount: number;
  onClose: () => void;
  onCompleteOrder: () => void;
}

export function CheckoutModal({
  isOpen,
  totalAmount,
  onClose,
  onCompleteOrder,
}: CheckoutModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);
  const [orderCode, setOrderCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomCode = `SH-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderCode(randomCode);
    onCompleteOrder();
  };

  const handleCloseReset = () => {
    setOrderCode(null);
    onClose();
  };

  return (
    <div
      className="overlay-backdrop overlay-center"
      role="dialog"
      aria-modal="true"
      aria-label="ثبت نهایی سفارش"
      onClick={handleCloseReset}
    >
      <div className="modal-panel" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Sparkles size={19} color="var(--pink-500)" />
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>
              {orderCode ? 'سفارش شما ثبت شد!' : 'تکمیل اطلاعات ارسال'}
            </h2>
          </div>
          <button type="button" className="icon-btn" onClick={handleCloseReset} aria-label="بستن">
            <X size={18} />
          </button>
        </div>

        {orderCode ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
            <CheckCircle2 size={56} color="var(--lilac-500)" style={{ margin: '0 auto 0.85rem' }} />
            <h3 style={{ margin: '0 0 0.5rem' }}>ممنون از خریدت، {fullName || 'عزیز'}!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
              سفارشت با عشق و بسته‌بندی پاستلی در حال آماده‌سازی است. کد پیگیری شما:
            </p>
            <div
              style={{
                display: 'inline-block',
                padding: '0.6rem 1.4rem',
                borderRadius: '999px',
                background: 'var(--bg-soft-lilac)',
                color: 'var(--lilac-600)',
                fontWeight: 800,
                letterSpacing: '0.06em',
                direction: 'ltr',
                marginBottom: '1.5rem',
              }}
            >
              {toPersianDigits(orderCode)}
            </div>
            <div>
              <button type="button" className="btn btn-primary" onClick={handleCloseReset}>
                بازگشت به فروشگاه
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ marginBottom: '1rem' }}>
              <div className="form-field">
                <label htmlFor="chk-name">نام و نام خانوادگی</label>
                <input
                  id="chk-name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثلاً سارا محمدی"
                />
              </div>
              <div className="form-field">
                <label htmlFor="chk-phone">شماره تماس</label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                />
              </div>
              <div className="form-field full">
                <label htmlFor="chk-city">استان و شهر</label>
                <input
                  id="chk-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="مثلاً تهران"
                />
              </div>
              <div className="form-field full">
                <label htmlFor="chk-address">نشانی دقیق پستی</label>
                <textarea
                  id="chk-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="خیابان، کوچه، پلاک، واحد..."
                />
              </div>
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.75rem 0.9rem',
                borderRadius: '14px',
                background: 'var(--bg-soft-pink)',
                marginBottom: '1.1rem',
                fontSize: '0.86rem',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
              />
              <Gift size={16} color="var(--pink-600)" />
              <span>بسته‌بندی هدیه صورتی/یاسی با روبان ساتن (رایگان)</span>
            </label>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '0.85rem 0',
                borderTop: '1px solid var(--border-soft)',
                marginBottom: '1rem',
              }}
            >
              <span style={{ color: 'var(--text-secondary)' }}>مبلغ نهایی سفارش:</span>
              <strong style={{ fontSize: '1.1rem', color: 'var(--lilac-600)' }}>
                {formatPrice(totalAmount)}
              </strong>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              تایید و ثبت نهایی سفارش
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
