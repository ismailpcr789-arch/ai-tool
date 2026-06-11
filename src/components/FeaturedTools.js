import { getFeaturedTools } from '@/data/tools';
import ToolCard from './ToolCard';

export default function FeaturedTools() {
  const featured = getFeaturedTools();

  return (
    <section className="section featured-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="gradient-text">Featured</span> AI Tools
          </h2>
          <p className="section-subtitle">
            Hand-picked tools that stand out for their innovation, quality, and impact
          </p>
        </div>
      </div>
      <div className="featured-scroll">
        <div style={{ width: 'var(--space-lg)', flexShrink: 0 }} />
        {featured.map((tool) => (
          <ToolCard key={tool.id} tool={tool} featured />
        ))}
        <div style={{ width: 'var(--space-lg)', flexShrink: 0 }} />
      </div>
    </section>
  );
}
