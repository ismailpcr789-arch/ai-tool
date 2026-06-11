'use client';

import { useState } from 'react';
import HeroSection from '@/components/HeroSection';
import FeaturedTools from '@/components/FeaturedTools';
import CategoryCard from '@/components/CategoryCard';
import ToolCard from '@/components/ToolCard';
import { categories } from '@/data/categories';
import { tools } from '@/data/tools';

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredTools =
    activeFilter === 'all'
      ? tools
      : tools.filter((t) => t.category === activeFilter);

  return (
    <div className="page-enter">
      {/* Hero */}
      <HeroSection />

      {/* Featured Tools */}
      <FeaturedTools />

      {/* Browse by Category */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              Browse by <span className="gradient-text">Category</span>
            </h2>
            <p className="section-subtitle">
              Find the right AI tool for your specific needs across our carefully organized categories
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((cat, i) => (
              <CategoryCard
                key={cat.id}
                category={cat}
                className="stagger-item"
              />
            ))}
          </div>
        </div>
      </section>

      {/* All Tools */}
      <section className="section" id="all-tools">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">
              All <span className="gradient-text">AI Tools</span>
            </h2>
            <p className="section-subtitle">
              Explore our complete collection of AI-powered tools and platforms
            </p>
          </div>

          {/* Filter Pills */}
          <div className="filter-pills">
            <button
              className={`filter-pill ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              All Tools
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-pill ${activeFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Tools Grid */}
          <div className="tools-grid">
            {filteredTools.map((tool, i) => (
              <ToolCard key={tool.id} tool={tool} className="stagger-item" />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="section">
        <div className="container">
          <div className="newsletter">
            <div className="newsletter-content">
              <h2 className="newsletter-title">
                Stay Updated with <span className="gradient-text">New AI Tools</span>
              </h2>
              <p className="newsletter-subtitle">
                Get weekly updates on the latest AI tools, trends, and exclusive reviews delivered to your inbox.
              </p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email"
                />
                <button type="submit" className="newsletter-btn">
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
