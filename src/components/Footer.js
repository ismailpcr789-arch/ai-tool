import Link from 'next/link';
import { categories } from '@/data/categories';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-name">
              <span className="navbar-logo-icon" style={{ width: 28, height: 28, fontSize: '0.9rem' }}>⚡</span>
              AI Tools Hub
            </div>
            <p className="footer-brand-desc">
              Your curated directory of the best AI tools and platforms. Discover,
              compare, and find the perfect AI solution for your needs.
            </p>
          </div>

          <div>
            <h4 className="footer-column-title">Navigation</h4>
            <ul className="footer-links">
              <li><Link href="/" className="footer-link">Home</Link></li>
              <li><Link href="/search" className="footer-link">Explore Tools</Link></li>
              <li><Link href="/about" className="footer-link">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-column-title">Categories</h4>
            <ul className="footer-links">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.slug}`} className="footer-link">
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="footer-column-title">More</h4>
            <ul className="footer-links">
              {categories.slice(5).map((cat) => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.slug}`} className="footer-link">
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AI Tools Hub. All rights reserved.</p>
          <div className="footer-socials">
            <a href="#" className="footer-social" aria-label="Twitter">𝕏</a>
            <a href="#" className="footer-social" aria-label="GitHub">⌨</a>
            <a href="#" className="footer-social" aria-label="Discord">💬</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
