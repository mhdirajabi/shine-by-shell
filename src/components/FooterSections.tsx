import { Instagram, Mail, Phone, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { TESTIMONIALS } from '../data/products';

interface FooterSectionsProps {
  onSelectCategory: (id: 'makeup' | 'skincare' | 'carepacks' | 'accessories' | 'giftboxes') => void;
  onNotify: (msg: string) => void;
}

export function FooterSections({ onSelectCategory, onNotify }: FooterSectionsProps) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
    onNotify('عضویت شما در باشگاه زیبایی شاین بای شل ثبت شد. کد تخفیف SHELL10 فعال است ✦');
  };

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-index">۰۱</span>
              <h3>اصالت و سلامت کالا</h3>
              <p>تمامی محصولات آرایشی و مراقبت پوست اورجینال و دارای تاریخ انقضای معتبر هستند.</p>
            </div>
            <div className="feature-card">
              <span className="feature-index">۰۲</span>
              <h3>بسته‌بندی هدیه اختصاصی</h3>
              <p>همه سفارش‌ها با کاغذ پوستی معطر، روبان ساتن و کارت پیام اختصاصی ارسال می‌شوند.</p>
            </div>
            <div className="feature-card">
              <span className="feature-index">۰۳</span>
              <h3>مشاوره روتین پوستی</h3>
              <p>انتخاب دقیق پک‌های مراقبتی متناسب با نوع پوست خشک، چرب یا حساس.</p>
            </div>
            <div className="feature-card">
              <span className="feature-index">۰۴</span>
              <h3>ارسال سریع سراسری</h3>
              <p>بسته‌بندی ایمن و ضدضربه همراه با ارسال سریع به تمامی شهرهای ایران.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">فصل چهارم / تجربه همراهان</div>
              <h2 className="section-title">نظرات مشتریان شاین بای شل</h2>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="testimonial-card">
                <div>
                  <div className="testimonial-stars" aria-label="امتیاز ۵ از ۵">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} size={13} fill="currentColor" />
                    ))}
                  </div>
                  <p className="testimonial-text">«{t.text}»</p>
                </div>
                <div className="testimonial-author">
                  <strong style={{ color: 'var(--color-white)' }}>
                    {t.name} — {t.city}
                  </strong>
                  <span style={{ color: 'var(--color-desert-butter)' }}>{t.item}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="newsletter-banner">
          <div>
            <div className="section-kicker">باشگاه مشتریان</div>
            <h2
              style={{
                margin: '0 0 8px',
                fontFamily: 'var(--font-gaisyr)',
                fontSize: '26px',
                color: 'var(--color-desert-butter)',
              }}
            >
              عضویت در خبرنامه شاین بای شل
            </h2>
            <p style={{ margin: 0, color: 'var(--color-ash)', fontSize: '13px' }}>
              از جدیدترین پک‌های مراقبتی، تخفیف‌های فصلی و کلکسیون‌های محدود زودتر از همه باخبر شو.
            </p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ایمیل خود را وارد کنید..."
              aria-label="ایمیل برای عضویت در خبرنامه"
            />
            <button type="submit" className="btn-pill-filled">
              عضویت رایگان
            </button>
          </form>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div style={{ marginBottom: '12px' }}>
                <span className="brand-wordmark">شاین بای شل</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--color-ash)', margin: 0 }}>
                فروشگاه تخصصی لوازم آرایشی، مراقبت پوست، پک‌های مراقبتی، اکسسوری‌های مرواریدی و
                باکس‌های هدیه اختصاصی برای مشتریان داخل ایران.
              </p>
            </div>

            <div className="footer-col">
              <h4>دسته‌بندی فروشگاه</h4>
              <ul>
                <li>
                  <a href="#catalog" onClick={() => onSelectCategory('makeup')}>
                    لوازم آرایشی
                  </a>
                </li>
                <li>
                  <a href="#catalog" onClick={() => onSelectCategory('skincare')}>
                    مراقبت پوست
                  </a>
                </li>
                <li>
                  <a href="#catalog" onClick={() => onSelectCategory('carepacks')}>
                    پک‌های مراقبتی
                  </a>
                </li>
                <li>
                  <a href="#catalog" onClick={() => onSelectCategory('accessories')}>
                    اکسسوری مرواریدی
                  </a>
                </li>
                <li>
                  <a href="#catalog" onClick={() => onSelectCategory('giftboxes')}>
                    باکس‌های هدیه
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>خدمات مشتریان</h4>
              <ul>
                <li>
                  <a href="#gift-studio">ساخت باکس هدیه اختصاصی</a>
                </li>
                <li>
                  <a href="#reviews">نظرات خریداران</a>
                </li>
                <li>تضمین اصالت تمامی محصولات</li>
                <li>ارسال رایگان بالای ۱.۵ میلیون تومان</li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>ارتباط با ما</h4>
              <ul>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Instagram size={14} color="var(--color-desert-butter)" />
                  <span dir="ltr">@shinebyshell.shop</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Phone size={14} color="var(--color-desert-butter)" />
                  <span>۰۲۱-۸۸۰۰۱۲۳۴</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Mail size={14} color="var(--color-desert-butter)" />
                  <span dir="ltr">hello@shinebyshell.ir</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© ۱۴۰۵ تمامی حقوق برای فروشگاه شاین بای شل محفوظ است.</span>
            <span style={{ color: 'var(--color-desert-butter)' }}>
              زیبایی، مراقبت و هدیه‌های خاص ✦
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
