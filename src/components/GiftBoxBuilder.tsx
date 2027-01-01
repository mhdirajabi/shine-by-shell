import { Check, Gift } from 'lucide-react';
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
    <section id="gift-studio" className="section section-charcoal">
      <div className="container">
        <div className="gift-studio-card">
          <div style={{ borderBottom: 'var(--rule-butter)', paddingBottom: '20px' }}>
            <div className="section-kicker">فصل سوم / استودیو ساخت هدیه</div>
            <h2 className="campaign-display-title">باکس هدیه اختصاصی خودت را بساز</h2>
            <p className="section-subtitle">
              مدل جعبه، ۲ تا ۵ محصول داخل آن و متن کارت پستال را انتخاب کن — با انتخاب ۳ محصول یا
              بیشتر، ۱۰٪ تخفیف خودکار روی کل باکس می‌گیری.
            </p>
          </div>

          <div className="gift-studio-grid">
            <div>
              <div className="studio-step">
                <h3 className="studio-step-title">
                  <span className="step-num">۱</span>
                  <span>انتخاب مدل و رنگ باکس هدیه</span>
                </h3>
                <div className="box-style-grid">
                  {GIFT_BOX_STYLES.map((box) => (
                    <button
                      key={box.id}
                      type="button"
                      className={`box-style-option ${selectedBoxId === box.id ? 'selected' : ''}`}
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
                  <span>
                    انتخاب محصولات داخل باکس ({toPersianDigits(selectedProducts.length)} از ۵)
                  </span>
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
                            width: 22,
                            height: 22,
                            display: 'grid',
                            placeItems: 'center',
                            border: 'var(--rule-butter)',
                            background: isPicked ? 'var(--color-desert-butter)' : 'transparent',
                            color: isPicked ? 'var(--color-void)' : 'var(--color-desert-butter)',
                            flexShrink: 0,
                          }}
                        >
                          {isPicked ? <Check size={13} /> : '+'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="studio-step" style={{ marginBottom: 0 }}>
                <h3 className="studio-step-title">
                  <span className="step-num">۳</span>
                  <span>متن کارت پستال اختصاصی (رایگان)</span>
                </h3>
                <textarea
                  className="gift-note-input"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="پیام عاشقانه یا تبریک خودت را اینجا بنویس تا با خط زیبا روی کارت چاپ شود..."
                  maxLength={200}
                />
              </div>
            </div>

            <aside className="studio-summary">
              <div className="summary-preview-img">
                <img src="images/prod-giftbox.jpg" alt="پیش‌نمایش باکس هدیه شاین بای شل" />
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-gaisyr)',
                  fontSize: '18px',
                  fontWeight: 700,
                  color: 'var(--color-desert-butter)',
                  marginBottom: '8px',
                }}
              >
                خلاصه باکس هدیه شما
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
                    background: 'var(--color-ink)',
                    padding: '10px 12px',
                    fontSize: '12px',
                    color: 'var(--color-white)',
                    marginBottom: '12px',
                    border: 'var(--rule-butter-dim)',
                  }}
                >
                  <div
                    style={{
                      color: 'var(--color-desert-butter)',
                      fontWeight: 700,
                      marginBottom: '4px',
                    }}
                  >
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
                    fontSize: '12px',
                    color: 'var(--color-desert-butter)',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}
                >
                  <span>تخفیف ساخت باکس (۱۰٪)</span>
                  <span>- {formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="summary-total">
                <span>جمع نهایی باکس</span>
                <span style={{ color: 'var(--color-desert-butter)' }}>{formatPrice(finalPrice)}</span>
              </div>

              <button
                type="button"
                className="btn-pill-filled"
                style={{ width: '100%' }}
                disabled={selectedProducts.length < 2}
                onClick={handleAddBox}
              >
                <Gift size={15} />
                <span>
                  {selectedProducts.length < 2
                    ? 'حداقل ۲ محصول انتخاب کن'
                    : 'افزودن باکس هدیه به سبد خرید'}
                </span>
              </button>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
