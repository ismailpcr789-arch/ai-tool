import SearchBar from './SearchBar';
import { getToolCount } from '@/data/tools';
import { categories } from '@/data/categories';

export default function HeroSection() {
  const toolCount = getToolCount();

  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Updated daily with the latest AI tools
        </div>

        <h1 className="hero-title">
          <span className="hero-title-line">Discover the Best</span>
          <span className="hero-title-line">
            <span className="gradient-text">AI Tools</span> in 2026
          </span>
        </h1>

        <p className="hero-subtitle">
          Explore our curated collection of {toolCount}+ cutting-edge AI tools across {categories.length} categories. 
          Find the perfect tool to supercharge your workflow.
        </p>

        <div className="hero-search-wrapper">
          <SearchBar large />
        </div>

        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-value gradient-text">{toolCount}+</div>
            <div className="hero-stat-label">AI Tools</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value gradient-text">{categories.length}</div>
            <div className="hero-stat-label">Categories</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-value gradient-text">100%</div>
            <div className="hero-stat-label">Free to Browse</div>
          </div>
        </div>
      </div>
    </section>
  );
}
