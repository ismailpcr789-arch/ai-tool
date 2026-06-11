'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { searchTools, tools } from '@/data/tools';
import { categories } from '@/data/categories';
import ToolCard from '@/components/ToolCard';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState('all');

  let results = query.trim().length >= 1 ? searchTools(query) : tools;

  if (activeCategory !== 'all') {
    results = results.filter((t) => t.category === activeCategory);
  }

  return (
    <>
      {/* Search Input */}
      <div className="search-page-input">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name, category, tag, or feature..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ padding: '1.1rem 1.25rem 1.1rem 3.25rem' }}
            autoFocus
          />
        </div>
      </div>

      {/* Filter Pills */}
      <div className="filter-pills">
        <button
          className={`filter-pill ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => setActiveCategory('all')}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`filter-pill ${activeCategory === cat.id ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="search-results-count">
        {results.length} tool{results.length !== 1 ? 's' : ''} found
        {query.trim() && ` for "${query}"`}
      </p>

      {/* Results Grid */}
      {results.length > 0 ? (
        <div className="tools-grid">
          {results.map((tool) => (
            <ToolCard key={tool.id} tool={tool} className="stagger-item" />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h2 className="empty-state-title">No tools found</h2>
          <p className="empty-state-desc">
            Try adjusting your search terms or browse all categories.
          </p>
        </div>
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="page-enter">
      <div className="container search-page">
        <div className="search-page-header">
          <h1 className="search-page-title">
            Explore <span className="gradient-text">AI Tools</span>
          </h1>
        </div>

        <Suspense
          fallback={
            <div className="empty-state">
              <div className="empty-state-icon">⏳</div>
              <p className="empty-state-desc">Loading tools...</p>
            </div>
          }
        >
          <SearchContent />
        </Suspense>
      </div>
    </div>
  );
}
