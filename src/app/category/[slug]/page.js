import Link from 'next/link';
import { categories, getCategoryBySlug } from '@/data/categories';
import { getToolsByCategory } from '@/data/tools';
import ToolCard from '@/components/ToolCard';

export function generateStaticParams() {
  return categories.map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: 'Category Not Found — AI Tools Hub' };
  }
  return {
    title: `${category.name} AI Tools — AI Tools Hub`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h1 className="empty-state-title">Category Not Found</h1>
          <p className="empty-state-desc">
            The category you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  const toolsInCategory = getToolsByCategory(category.id);

  return (
    <div className="page-enter">
      {/* Breadcrumbs */}
      <div className="container">
        <nav className="breadcrumbs">
          <Link href="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">›</span>
          <Link href="/#all-tools" className="breadcrumb-link">Categories</Link>
          <span className="breadcrumb-separator">›</span>
          <span className="breadcrumb-current">{category.name}</span>
        </nav>
      </div>

      {/* Category Header */}
      <div className="category-page-header">
        <span className="category-page-icon">{category.icon}</span>
        <h1 className="category-page-title">
          <span className="gradient-text">{category.name}</span> Tools
        </h1>
        <p className="category-page-desc">{category.description}</p>
        <p className="category-page-count">
          {toolsInCategory.length} tool{toolsInCategory.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {/* Tools Grid */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {toolsInCategory.length > 0 ? (
            <div className="tools-grid">
              {toolsInCategory.map((tool) => (
                <ToolCard key={tool.id} tool={tool} className="stagger-item" />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <h2 className="empty-state-title">No tools yet</h2>
              <p className="empty-state-desc">
                We&apos;re adding tools to this category soon. Check back later!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
