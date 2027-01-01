import { Check, Gift, Heart, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { GIFT_BOX_STYLES, PRODUCTS } from '../data/products';
import { CartItem } from '../types';
import { formatPrice, toPersianDigits } from '../utils/format';

interface GiftBoxBuilderProps {
  onAddCustomBox: (item: CartItem) => void;
}

export function GiftBoxBuilder({ onAddCustomBox }: GiftBoxBuilderProps) {
  const eligibleProducts = PRODUCTS.filter((p) => p.isGiftBoxEligible);

  const [selectedBoxId, setSelectedBoxId] = useState(GIFT_BOX_STYLES[0].id);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'lip-oil-pearl',
    'shell-claw-clip',
    'hyaluronic-pearl-serum',
  ]);
  const [giftNote, setGiftNote] = useState(
    'برای قشنگ‌ترین لبخند دنیا؛ همیشه مثل مروارید بدرخش!'
  );

  const selectedBox = GIFT_BOX_STYLES.find((b) => b.id === selectedBoxId) ?? GIFT_BOX_STYLES[0];
  const selectedProducts = eligibleProducts.filter((p) => selectedIds.includes(p.id));

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  const itemsTotal = selectedProducts.reduce((sum, p) => sum + p.price, 0);
  const rawTotal = selectedBox.price + itemsTotal;
  const hasBundleDiscount = selectedProducts.length >= 3;
  const discountAmount = hasBundleDiscount ? Math.round(rawTotal * 0.1) : 0;
  const finalPrice = rawTotal - discountAmount;

  const handleAddBox = () => {
    if (selectedProducts.length < 2) return;
    onAddCustomBox({
      id: `custom-box-${Date.now()}`,
      productId: selectedBox.id,
      name: `باکس هدیه اختصاصی (${selectedBox.name})`,
      image: 'images/prod-giftbox.jpg',
      price: finalPrice,
      quantity: 1,
      isCustomGiftBox: true,
      customBoxDetails: {
        boxStyleName: selectedBox.name,
        items: selectedProducts.map((p) => p.name),
        note: giftNote.trim() || undefined,
      },
    });
  };

  return (
    <section id="gift-studio" className="section">
      <div className="container">
        <div className="gift-studio-card">
          <div className="section-head" style={{ marginBottom: '0.5rem' }}>
            <div>
              <div className="section-kicker">
                <Gift size={15} />
                <span>استودیو ساخت باکس هدیه</span>
              </div>
              <h2 className="section-title">باکس هدیه اختصاصی خودت رو بساز!</h2>
              <p className="section-subtitle">
                رنگ باکس، محصولات داخلش و متن کارت تبریک رو انتخاب کن — برای ۳ محصول یا بیشتر، ۱۰٪
                تخفیف هدیه می‌گیری
              </p>
            </div>
          </div>

          <div className="gift-studio-grid">
            <div>
              <div className="studio-step">
                <h3 className="studio-step-title">
                  <span className="step-num">۱</span>
                  انتخاب مدل و رنگ باکس هدیه
                </h3>
                <div className="box-style-grid">
                  {GIFT_BOX_STYLES.map((box) => (
                    <button
                      key={box.id}
                      type="button"
                      className={`box-style-option ${selectedBoxId === box.id ? 'selected' : ''}`}
                      style={{ background: box.gradient }}
                      onClick={() => setSelectedBoxId(box.id)}
                    >
                      <strong>{box.name}</strong>
                      <small>{box.subtitle}</small>
                      <span className="box-style-price">{formatPrice(box.price)}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="studio-step">
                <h3 className="studio-step-title">
                  <span className="step-num">۲</span>
                  انتخاب محصولات داخل باکس ({toPersianDigits(selectedProducts.length)} از ۵)
                </h3>
                <div className="gift-items-picker">
                  {eligibleProducts.map((item) => {
                    const isPicked = selectedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`gift-pick-item ${isPicked ? 'selected' : ''}`}
                        onClick={() => toggleProduct(item.id)}
                      >
                        <img src={item.image} alt={item.name} loading="lazy" />
                        <div className="gift-pick-info">
                          <strong>{item.name}</strong>
                          <span>{formatPrice(item.price)}</span>
                        </div>
                        <span
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            display: 'grid',
                            placeItems: 'center',
                            background: isPicked ? 'var(--lilac-500)' : 'var(--bg-soft-pink)',
                            color: isPicked ? '#fff' : 'var(--pink-500)',
                            flexShrink: 0,
                          }}
                        >
                          {isPicked ? <Check size={14} /> : '+'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="studio-step" style={{ marginBottom: 0 }}>
                <h3 className="studio-step-title">
                  <span className="step-num">۳</span>
                  متن کارت پستال اختصاصی (رایگان)
                </h3>
                <textarea
                  className="gift-note-input"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="پیام عاشقانه یا تبریک خودت رو اینجا بنویس تا با خط زیبا روی کارت پاستلی چاپ بشه..."
                  maxLength={200}
                />
              </div>
            </div>

            <aside className="studio-summary">
              <div className="summary-preview-img">
                <img src="images/prod-giftbox.jpg" alt="پیش‌نمایش باکس هدیه Shine by Shell" />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.35rem' }}>
                <Sparkles size={16} color="var(--pink-500)" />
                <strong>خلاصه باکس هدیه شما</strong>
              </div>

              <ul className="summary-list">
                <li>
                  <span>{selectedBox.name}</span>
                  <span>{formatPrice(selectedBox.price)}</span>
                </li>
                {selectedProducts.map((p) => (
                  <li key={p.id}>
                    <span>{p.name}</span>
                    <span>{formatPrice(p.price)}</span>
                  </li>
                ))}
              </ul>

              {giftNote.trim() && (
                <div
                  style={{
                    background: 'var(--bg-soft-pink)',
                    borderRadius: '14px',
                    padding: '0.7rem 0.85rem',
                    fontSize: '0.8rem',
                    color: 'var(--text-primary)',
                    marginBottom: '0.75rem',
                    border: '1px dashed var(--pink-300)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: 'var(--pink-600)',
                      fontWeight: 700,
                      marginBottom: '0.2rem',
                    }}
                  >
                    <Heart size={13} fill="currentColor" />
                    متن کارت پستال:
                  </div>
                  «{giftNote.trim()}»
                </div>
              )}

              <div className="summary-divider" />

              {hasBundleDiscount && (
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.84rem',
                    color: 'var(--pink-600)',
                    fontWeight: 700,
                    marginBottom: '0.45rem',
                  }}
                >
                  <span>تخفیف ساخت باکس (۱۰٪)</span>
                  <span>- {formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="summary-total">
                <span>جمع نهایی باکس</span>
                <span style={{ color: 'var(--lilac-600)' }}>{formatPrice(finalPrice)}</span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={selectedProducts.length < 2}
                onClick={handleAddBox}
              >
                <Gift size={18} />
                {selectedProducts.length < 2
                  ? 'حداقل ۲ محصول انتخاب کن'
                  : 'افزودن باکس هدیه به سبد خرید'}
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
