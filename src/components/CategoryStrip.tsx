import { ArrowLeft } from 'lucide-react';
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
            <div className="section-kicker">فصل اول / دسته‌بندی‌ها</div>
            <h2 className="section-title">مجموعه‌های منتخب شاین بای شل</h2>
            <p className="section-subtitle">
              دسته‌بندی دلخواهت را انتخاب کن تا محصولات اختصاصی آن را ببینی
            </p>
          </div>
          <button
            type="button"
            className="editorial-link"
            onClick={() => onSelectCategory('all')}
          >
            <span>مشاهده همه کلکسیون</span>
            <ArrowLeft size={15} />
          </button>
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
              <div className="category-caption">
                <h3>{cat.label}</h3>
                <p>{cat.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
