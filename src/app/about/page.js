import { getToolCount } from '@/data/tools';
import { categories } from '@/data/categories';

export const metadata = {
  title: 'About — AI Tools Hub',
  description:
    'Learn about AI Tools Hub, our mission to help you discover the best AI tools, and how we curate our directory.',
};

export default function AboutPage() {
  const toolCount = getToolCount();

  return (
    <div className="page-enter">
      <div className="container about-page">
        {/* Hero */}
        <div className="about-hero">
          <h1 className="about-title">
            About <span className="gradient-text">AI Tools Hub</span>
          </h1>
          <p className="about-subtitle">
            We&apos;re on a mission to make it easy for everyone to discover, compare, and
            choose the best AI tools. Our curated directory helps you navigate the
            rapidly evolving AI landscape with confidence.
          </p>
        </div>

        {/* Stats */}
        <div className="about-stats">
          <div className="about-stat-card">
            <div className="about-stat-value gradient-text">{toolCount}+</div>
            <div className="about-stat-label">Curated AI Tools</div>
          </div>
          <div className="about-stat-card">
            <div className="about-stat-value gradient-text">{categories.length}</div>
            <div className="about-stat-label">Categories</div>
          </div>
          <div className="about-stat-card">
            <div className="about-stat-value gradient-text">Weekly</div>
            <div className="about-stat-label">Updates</div>
          </div>
          <div className="about-stat-card">
            <div className="about-stat-value gradient-text">Free</div>
            <div className="about-stat-label">Always</div>
          </div>
        </div>

        {/* Content */}
        <div className="about-content">
          <div className="about-section">
            <h2 className="about-section-title">Our Mission</h2>
            <p className="about-section-text">
              The AI tool landscape is exploding. Every day, new tools and platforms
              emerge promising to transform how we work, create, and communicate.
              But with so many options, finding the right tool for your needs can be
              overwhelming. That&apos;s where AI Tools Hub comes in.
            </p>
            <br />
            <p className="about-section-text">
              We carefully evaluate and curate each tool in our directory, considering
              factors like functionality, ease of use, pricing, and user reviews. Our
              goal is to save you time and help you make informed decisions about
              which AI tools to integrate into your workflow.
            </p>
          </div>

          <div className="about-section">
            <h2 className="about-section-title">How We Curate</h2>
            <div className="about-features">
              <div className="about-feature">
                <div className="about-feature-icon">🔍</div>
                <h3 className="about-feature-title">Research</h3>
                <p className="about-feature-desc">
                  We continuously scan the AI ecosystem for new and noteworthy tools,
                  evaluating each one against our quality standards.
                </p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">✅</div>
                <h3 className="about-feature-title">Verify</h3>
                <p className="about-feature-desc">
                  Every tool is tested and verified before inclusion. We check features,
                  pricing accuracy, and overall quality.
                </p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">📊</div>
                <h3 className="about-feature-title">Categorize</h3>
                <p className="about-feature-desc">
                  Tools are organized into intuitive categories and tagged with relevant
                  keywords to make discovery effortless.
                </p>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">🔄</div>
                <h3 className="about-feature-title">Update</h3>
                <p className="about-feature-desc">
                  Our directory is updated weekly to reflect new tools, pricing changes,
                  and feature updates across all listed platforms.
                </p>
              </div>
            </div>
          </div>

          <div className="about-section">
            <h2 className="about-section-title">Want to Contribute?</h2>
            <p className="about-section-text">
              Know of an amazing AI tool that should be in our directory? We&apos;d love
              to hear from you! Reach out to us with your suggestions, and our team
              will review and consider adding them to the collection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
