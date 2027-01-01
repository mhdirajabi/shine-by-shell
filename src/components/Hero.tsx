import { Gift, ShieldCheck, Sparkles, Truck } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
  onBuildGiftBox: () => void;
}

export function Hero({ onShopNow, onBuildGiftBox }: HeroProps) {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-card">
          <div className="hero-content">
            <div className="hero-pill">
              <Sparkles size={15} />
              <span>کلکسیون پاستلی و مراقبتی شاین بای شل</span>
            </div>

            <h1 className="hero-title">
              درخشش لطیف هر روز با{' '}
              <span className="accent-grad">زیبایی، مراقبت و هدیه‌های خاص</span>
            </h1>

            <p className="hero-desc">
              از لوازم آرایشی و سرم‌های پوست شیشه‌ای تا پک‌های مراقبتی آماده، اکسسوری‌های مرواریدی و
              باکس‌های هدیه اختصاصی؛ همه‌چیز با عشق و ظرافت برای لحظه‌های درخشان تو.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn btn-primary" onClick={onShopNow}>
                <Sparkles size={18} />
                مشاهده محصولات
              </button>
              <button type="button" className="btn btn-secondary" onClick={onBuildGiftBox}>
                <Gift size={18} />
                ساخت باکس هدیه اختصاصی
              </button>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <ShieldCheck size={18} />
                <span>تضمین اصالت ۱۰۰٪ کالا</span>
              </div>
              <div className="trust-item">
                <Gift size={18} />
                <span>بسته‌بندی هدیه با روبان ساتن</span>
              </div>
              <div className="trust-item">
                <Truck size={18} />
                <span>ارسال سریع به سراسر ایران</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="images/hero-banner.jpg"
                alt="مجموعه لوازم آرایشی، مراقبت پوست و صدف مرواریدی Shine by Shell"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
              />
            </div>

            <div className="hero-floating-card">
              <div className="floating-icon">
                <Gift size={20} />
              </div>
              <div className="floating-text">
                <strong>باکس هدیه با کارت پیام اختصاصی</strong>
                <span>انتخاب رنگ باکس صورتی یا یاسی به سلیقه خودت</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
