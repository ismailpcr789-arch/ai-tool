'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { searchTools } from '@/data/tools';
import { getCategoryById } from '@/data/categories';

export default function SearchBar({ large = false }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (query.trim().length >= 2) {
      const matches = searchTools(query).slice(0, 6);
      setResults(matches);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="search-container" ref={containerRef}>
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          className="search-input"
          placeholder="Search AI tools by name, category, or feature..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.trim().length >= 2 && setIsOpen(true)}
          style={large ? { padding: '1.15rem 1.25rem 1.15rem 3.25rem', fontSize: '1.05rem' } : {}}
        />
      </div>

      {isOpen && results.length > 0 && (
        <div className="search-dropdown">
          {results.map((tool) => {
            const cat = getCategoryById(tool.category);
            return (
              <Link
                key={tool.id}
                href={`/tool/${tool.slug}`}
                className="search-result-item"
                onClick={() => setIsOpen(false)}
              >
                <span className="search-result-icon">{tool.icon}</span>
                <div className="search-result-info">
                  <div className="search-result-name">{tool.name}</div>
                  <div className="search-result-desc">{tool.description}</div>
                </div>
                {cat && (
                  <span className="search-result-category">{cat.name}</span>
                )}
              </Link>
            );
          })}
          <Link
            href={`/search?q=${encodeURIComponent(query)}`}
            className="search-result-item"
            onClick={() => setIsOpen(false)}
            style={{ justifyContent: 'center', color: 'var(--accent-blue)', fontWeight: 600, fontSize: '0.875rem' }}
          >
            View all results →
          </Link>
        </div>
      )}

      {isOpen && query.trim().length >= 2 && results.length === 0 && (
        <div className="search-dropdown">
          <div className="search-no-results">
            No tools found for &quot;{query}&quot;. Try a different search.
          </div>
        </div>
      )}
    </div>
  );
}
