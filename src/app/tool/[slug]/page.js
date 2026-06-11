import Link from 'next/link';
import { tools, getToolBySlug, getToolsByCategory } from '@/data/tools';
import { getCategoryById } from '@/data/categories';
import ToolCard from '@/components/ToolCard';

export function generateStaticParams() {
  return tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) {
    return { title: 'Tool Not Found — AI Tools Hub' };
  }
  return {
    title: `${tool.name} — AI Tools Hub`,
    description: tool.description,
  };
}

export default async function ToolDetailPage({ params }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return (
      <div className="container">
        <div className="empty-state" style={{ paddingTop: 'calc(var(--nav-height) + 4rem)' }}>
          <div className="empty-state-icon">🔍</div>
          <h1 className="empty-state-title">Tool Not Found</h1>
          <p className="empty-state-desc">
            The tool you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  const category = getCategoryById(tool.category);
  const relatedTools = getToolsByCategory(tool.category)
    .filter((t) => t.id !== tool.id)
    .slice(0, 3);

  const stars = '★'.repeat(Math.floor(tool.rating));
  const pricingClass = tool.pricing.toLowerCase().replace(/\s/g, '');

  return (
    <div className="page-enter">
      <div className="container">
        {/* Breadcrumbs */}
        <nav className="breadcrumbs">
          <Link href="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">›</span>
          {category && (
            <>
              <Link href={`/category/${category.slug}`} className="breadcrumb-link">
                {category.name}
              </Link>
              <span className="breadcrumb-separator">›</span>
            </>
          )}
          <span className="breadcrumb-current">{tool.name}</span>
        </nav>

        {/* Tool Detail */}
        <div className="tool-detail" style={{ paddingTop: 0 }}>
          {/* Header */}
          <div className="tool-detail-header">
            <div className="tool-detail-icon">{tool.icon}</div>
            <div className="tool-detail-info">
              <h1 className="tool-detail-name">{tool.name}</h1>
              <div className="tool-detail-meta">
                {category && (
                  <Link href={`/category/${category.slug}`} className="tool-detail-category">
                    {category.icon} {category.name}
                  </Link>
                )}
                <span className={`tool-card-pricing ${pricingClass}`}>
                  {tool.pricing}
                </span>
                <span className="tool-detail-rating">
                  {stars} {tool.rating}
                </span>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="tool-detail-body">
            <div>
              <p className="tool-detail-description">{tool.longDescription}</p>
            </div>

            <div className="tool-detail-sidebar">
              {/* CTA */}
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tool-detail-cta"
              >
                Visit {tool.name} →
              </a>

              {/* Tags */}
              <div className="tool-detail-sidebar-card">
                <h3 className="tool-detail-sidebar-title">Tags</h3>
                <div className="tool-detail-tags">
                  {tool.tags.map((tag) => (
                    <span key={tag} className="tool-detail-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="tool-detail-sidebar-card">
                <h3 className="tool-detail-sidebar-title">Details</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Pricing</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{tool.pricing}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Rating</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-yellow)' }}>{stars} {tool.rating}/5</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginBottom: '2px' }}>Category</div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{category?.icon} {category?.name}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <div className="related-tools">
              <h2 className="related-tools-title">
                More <span className="gradient-text">{category?.name}</span> Tools
              </h2>
              <div className="tools-grid">
                {relatedTools.map((t) => (
                  <ToolCard key={t.id} tool={t} className="stagger-item" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
