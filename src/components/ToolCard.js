import Link from 'next/link';
import { getCategoryById } from '@/data/categories';

export default function ToolCard({ tool, featured = false, className = '' }) {
  const category = getCategoryById(tool.category);
  const pricingClass = tool.pricing.toLowerCase().replace(/\s/g, '');

  const stars = '★'.repeat(Math.floor(tool.rating)) + (tool.rating % 1 >= 0.5 ? '½' : '');

  return (
    <Link
      href={`/tool/${tool.slug}`}
      className={`tool-card ${featured ? 'featured' : ''} ${className}`}
    >
      {featured && <span className="featured-badge">Featured</span>}

      <div className="tool-card-header">
        <div className="tool-card-icon">{tool.icon}</div>
        <span className={`tool-card-pricing ${pricingClass}`}>
          {tool.pricing}
        </span>
      </div>

      <h3 className="tool-card-name">{tool.name}</h3>
      <p className="tool-card-desc">{tool.description}</p>

      <div className="tool-card-footer">
        <span className="tool-card-category">
          {category?.icon} {category?.name}
        </span>
        <span className="tool-card-rating">
          {stars} <span>{tool.rating}</span>
        </span>
      </div>
    </Link>
  );
}
