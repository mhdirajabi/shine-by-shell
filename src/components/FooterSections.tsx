import { Gift, Heart, Instagram, Mail, Phone, ShieldCheck, Sparkles, Star, Truck } from 'lucide-react';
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
    onNotify('به کلاب زیبایی شاین بای شل خوش اومدی! کد تخفیف SHELL10 برات فعاله ✨');
  };

  return (
    <>
      <section className="section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <ShieldCheck size={24} />
              </div>
              <h3>اصالت و سلامت کالا</h3>
              <p>تمامی محصولات آرایشی و مراقبت پوست اورجینال و دارای تاریخ انقضای معتبر هستند.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Gift size={24} />
              </div>
              <h3>بسته‌بندی هدیه رویایی</h3>
              <p>همه سفارش‌ها با کاغذ پوستی معطر، روبان ساتن و کارت پیام اختصاصی ارسال می‌شوند.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Sparkles size={24} />
              </div>
              <h3>مشاوره روتین پوستی</h3>
              <p>انتخاب هوشمندانه پک‌های مراقبتی متناسب با نوع پوست خشک، چرب یا حساس.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Truck size={24} />
              </div>
              <h3>ارسال سریع و ایمن</h3>
              <p>بسته‌بندی ضدضربه و ارسال فوری به سراسر ایران با امکان پیگیری آنلاین.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="reviews" className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="section-kicker">
                <Heart size={15} />
                <span>تجربه همراهان ما</span>
              </div>
              <h2 className="section-title">نظرات مشتریان شاین بای شل</h2>
            </div>
          </div>

          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="testimonial-card">
                <div className="testimonial-stars" aria-label="امتیاز ۵ از ۵">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="currentColor" />
                  ))}
                </div>
                <p className="testimonial-text">«{t.text}»</p>
                <div className="testimonial-author">
                  <strong>
                    {t.name} — {t.city}
                  </strong>
                  <span style={{ color: 'var(--pink-600)' }}>{t.item}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="container">
        <div className="newsletter-banner">
          <div>
            <h2 style={{ margin: '0 0 0.35rem', fontSize: '1.45rem' }}>
              عضویت در کلاب زیبایی <span className="en-script">Shine by Shell</span>
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              از جدیدترین پک‌های مراقبتی، تخفیف‌های فصلی و کلکسیون‌های محدود زودتر باخبر شو.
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
            <button type="submit" className="btn btn-primary">
              عضویت رایگان
            </button>
          </form>
        </div>
      </div>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="brand-lockup" style={{ marginBottom: '0.8rem' }}>
                <div className="brand-emblem">
                  <img
                    src="images/logo-official.png"
                    alt="لوگوی رسمی Shine by Shell"
                    className="brand-logo-img"
                  />
                </div>
                <div className="brand-name">
                  <span className="brand-name-en">Shine by Shell</span>
                  <span className="brand-name-fa">زیبایی لطیف، مراقبت با عشق</span>
                </div>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0 }}>
                فروشگاه تخصصی لوازم آرایشی، مراقبت پوست، پک‌های مراقبتی، اکسسوری‌های مرواریدی و
                باکس‌های هدیه اختصاصی با تم صورتی و یاسی.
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
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Instagram size={16} color="var(--pink-500)" />
                  <span dir="ltr">@shinebyshell.shop</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Phone size={16} color="var(--lilac-500)" />
                  <span>۰۲۱-۸۸۰۰۱۲۳۴</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Mail size={16} color="var(--pink-500)" />
                  <span dir="ltr">hello@shinebyshell.ir</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© ۲۰۲۵ تمامی حقوق برای فروشگاه Shine by Shell محفوظ است.</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              ساخته‌شده با <Heart size={14} color="var(--pink-500)" fill="currentColor" /> برای درخشش
              تو
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
