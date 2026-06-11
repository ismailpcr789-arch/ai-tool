import Link from 'next/link';
import { getToolsByCategory } from '@/data/tools';

export default function CategoryCard({ category, className = '' }) {
  const toolCount = getToolsByCategory(category.id).length;

  return (
    <Link
      href={`/category/${category.slug}`}
      className={`category-card ${className}`}
      style={{ '--cat-color': category.color }}
    >
      <div className="category-card-icon">{category.icon}</div>
      <h3 className="category-card-name">{category.name}</h3>
      <span className="category-card-count">
        {toolCount} tool{toolCount !== 1 ? 's' : ''}
      </span>
      <span className="category-card-arrow">→</span>
    </Link>
  );
}
