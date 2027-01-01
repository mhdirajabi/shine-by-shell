import { Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { CategoryId } from '../types';

interface CategoryStripProps {
  activeCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
}

export function CategoryStrip({ activeCategory, onSelectCategory }: CategoryStripProps) {
  const visualCategories = CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <section id="categories" className="section">
      <div className="container">
        <div className="section-head">
          <div>
            <div className="section-kicker">
              <Sparkles size={15} />
              <span>دسته‌بندی‌های محبوب</span>
            </div>
            <h2 className="section-title">دنیای صورتی و یاسی مراقبت و زیبایی</h2>
            <p className="section-subtitle">
              دسته‌بندی مورد نظرت رو انتخاب کن تا محصولات منتخبش رو ببینی
            </p>
          </div>
        </div>

        <div className="category-grid">
          {visualCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              <div className="category-thumb">
                <img src={cat.image} alt={cat.label} loading="lazy" />
              </div>
              <h3>{cat.label}</h3>
              <p>{cat.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
