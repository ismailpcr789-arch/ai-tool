'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-inner">
          <Link href="/" className="navbar-logo">
            <span className="navbar-logo-icon">⚡</span>
            AI Tools Hub
          </Link>

          <ul className="navbar-links">
            <li>
              <Link href="/" className="navbar-link">
                Home
              </Link>
            </li>
            <li>
              <Link href="/search" className="navbar-link">
                Explore
              </Link>
            </li>
            <li>
              <Link href="/about" className="navbar-link">
                About
              </Link>
            </li>
          </ul>

          <Link href="/search" className="navbar-cta navbar-cta-desktop">
            🔍 Search Tools
          </Link>

          <button
            className="navbar-mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <ul className="mobile-menu-links">
          <li>
            <Link
              href="/"
              className="mobile-menu-link"
              onClick={() => setMobileOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/search"
              className="mobile-menu-link"
              onClick={() => setMobileOpen(false)}
            >
              Explore All Tools
            </Link>
          </li>
          <li>
            <Link
              href="/about"
              className="mobile-menu-link"
              onClick={() => setMobileOpen(false)}
            >
              About
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
