import { CheckCircle2, Gift, X } from 'lucide-react';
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
            marginBottom: '16px',
            paddingBottom: '12px',
            borderBottom: 'var(--rule-butter-dim)',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: 'var(--font-gaisyr)',
              fontSize: '20px',
              color: 'var(--color-desert-butter)',
            }}
          >
            {orderCode ? 'سفارش شما با موفقیت ثبت شد' : 'تکمیل اطلاعات ارسال'}
          </h2>
          <button type="button" className="icon-close-btn" onClick={handleCloseReset} aria-label="بستن">
            <X size={16} />
          </button>
        </div>

        {orderCode ? (
          <div style={{ textAlign: 'center', padding: '24px 8px' }}>
            <CheckCircle2 size={48} color="var(--color-desert-butter)" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ margin: '0 0 8px', color: 'var(--color-white)' }}>
              سپاس از خرید شما، {fullName || 'عزیز'}
            </h3>
            <p style={{ color: 'var(--color-ash)', fontSize: '13px', marginBottom: '20px' }}>
              سفارش شما با بسته‌بندی اختصاصی در حال آماده‌سازی است. کد پیگیری سفارش:
            </p>
            <div
              style={{
                display: 'inline-block',
                padding: '10px 24px',
                border: 'var(--rule-butter)',
                color: 'var(--color-desert-butter)',
                fontWeight: 700,
                direction: 'ltr',
                marginBottom: '24px',
              }}
            >
              {toPersianDigits(orderCode)}
            </div>
            <div>
              <button type="button" className="btn-pill-filled" onClick={handleCloseReset}>
                بازگشت به فروشگاه
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ marginBottom: '16px' }}>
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
                gap: '8px',
                padding: '10px 12px',
                border: 'var(--rule-butter-dim)',
                background: 'var(--color-ink)',
                marginBottom: '16px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(e) => setGiftWrap(e.target.checked)}
              />
              <Gift size={14} color="var(--color-desert-butter)" />
              <span>بسته‌بندی هدیه اختصاصی با روبان ساتن و کارت پیام (رایگان)</span>
            </label>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderTop: 'var(--rule-butter-dim)',
                marginBottom: '16px',
              }}
            >
              <span style={{ color: 'var(--color-ash)', fontSize: '13px' }}>مبلغ نهایی سفارش:</span>
              <strong style={{ fontSize: '17px', color: 'var(--color-desert-butter)' }}>
                {formatPrice(totalAmount)}
              </strong>
            </div>

            <button type="submit" className="btn-pill-filled" style={{ width: '100%' }}>
              تایید و ثبت نهایی سفارش
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
