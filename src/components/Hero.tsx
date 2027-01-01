interface HeroProps {
  onShopNow: () => void;
  onBuildGiftBox: () => void;
}

export function Hero({ onShopNow, onBuildGiftBox }: HeroProps) {
  return (
    <section id="top" className="hero-section">
      <div className="hero-bg-media" aria-hidden="true">
        <img
          src="images/hero-banner.jpg"
          alt="مجموعه لوازم آرایشی، مراقبت پوست و صدف مرواریدی شاین بای شل"
          {...({ fetchpriority: 'high' } as Record<string, string>)}
        />
      </div>

      <div className="container hero-inner">
        <div className="hero-oversized-brand">
          <span>شاین بای شل</span>
          <span className="hero-issue-tag">کلکسیون منتخب زیبایی و مراقبت</span>
        </div>

        <div className="hero-bottom-grid">
          <div>
            <h1 className="hero-display-title">
              درخشش لطیف هر روز با مراقبت پوست، آرایش و هدیه‌های خاص
            </h1>
            <p className="hero-desc">
              از روغن‌های لب مرواریدی و سرم‌های تخصصی پوست شیشه‌ای تا پک‌های مراقبتی آماده،
              اکسسوری‌های ظریف و باکس‌های هدیه اختصاصی؛ انتخاب‌شده برای سلیقه‌های دقیق در سراسر
              ایران.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-pill-filled" onClick={onShopNow}>
                مشاهده فروشگاه
              </button>
              <button type="button" className="btn-pill-outline" onClick={onBuildGiftBox}>
                ساخت باکس هدیه اختصاصی
              </button>
            </div>
          </div>

          <div className="hero-editorial-notes">
            <div className="hero-note-row">
              <span>۰۱ / اصالت کالا</span>
              <span>تضمین ۱۰۰٪ اورجینال و تاریخ معتبر</span>
            </div>
            <div className="hero-note-row">
              <span>۰۲ / بسته‌بندی هدیه</span>
              <span>روبان ساتن و کارت پیام اختصاصی رایگان</span>
            </div>
            <div className="hero-note-row">
              <span>۰۳ / ارسال سراسری</span>
              <span>ارسال سریع و ایمن به تمامی شهرهای ایران</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
