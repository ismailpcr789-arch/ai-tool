// ═══════════════════════════════════════════════════════
// AI TOOLS HUB — Application Logic
// ═══════════════════════════════════════════════════════

// ─── State ───
let currentActiveFilter = 'all';
let currentSearchQuery = '';
let searchDebounceTimer = null;

// ─── Initialization ───
document.addEventListener('DOMContentLoaded', () => {
  // Initialize UI components
  renderCategoriesGrid();
  renderFeaturedTools();
  renderFilterPills('filterPills');
  renderAllTools('all');
  renderFooter();

  // Set initial state
  document.getElementById('heroToolCount').textContent = tools.length;
  document.getElementById('statToolCount').textContent = `${tools.length}+`;

  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 20) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  // Handle browser back/forward buttons
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page) {
      showPage(e.state.page, e.state.param, false);
    } else {
      showPage('home', null, false);
    }
  });

  // Initial routing based on hash
  handleHashRoute();
});

// ─── Routing ───
function handleHashRoute() {
  const hash = window.location.hash;
  if (!hash) {
    showPage('home', null, false);
    return;
  }

  const parts = hash.replace('#', '').split('/');
  const page = parts[0];
  const param = parts[1];

  if (['home', 'search', 'about', 'category', 'tool'].includes(page)) {
    showPage(page, param, false);
  } else {
    showPage('home', null, false);
  }
}

function showPage(pageId, param = null, updateHistory = true) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(page => {
    page.style.display = 'none';
  });

  // Show target page
  const targetPage = document.getElementById(`page-${pageId}`);
  if (targetPage) {
    targetPage.style.display = 'block';
    window.scrollTo(0, 0);
  }

  // Update navbar links
  document.querySelectorAll('.navbar-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === pageId) {
      link.classList.add('active');
    }
  });

  // Page specific logic
  if (pageId === 'category' && param) {
    renderCategoryPage(param);
  } else if (pageId === 'tool' && param) {
    renderToolPage(param);
  } else if (pageId === 'search') {
    renderSearchPage();
  } else if (pageId === 'about') {
    renderAboutPage();
  }

  // Update URL history
  if (updateHistory) {
    let hash = `#${pageId}`;
    if (param) hash += `/${param}`;
    window.history.pushState({ page: pageId, param }, '', hash);
  }
}

// ─── UI Rendering ───

function renderToolCard(tool, container) {
  const category = getCategoryById(tool.category);
  const stars = '★'.repeat(Math.floor(tool.rating));
  const pricingClass = tool.pricing.toLowerCase().replace(/\s/g, '');
  const isFeatured = tool.featured ? '<div class="featured-badge">Featured</div>' : '';
  const featuredClass = tool.featured ? 'featured' : '';

  const domain = new URL(tool.url).hostname;
  const logoUrl = `https://logo.clearbit.com/${domain}`;
  const iconHtml = `<img src="${logoUrl}" alt="${tool.name} logo" style="width: 100%; height: 100%; object-fit: contain; border-radius: var(--radius-md);" onerror="this.onerror=null; this.src='https://www.google.com/s2/favicons?domain=${domain}&sz=128'; this.setAttribute('onerror', 'this.onerror=null; this.outerHTML=\\'<div style=\\'font-size: 1.5rem;\\'>${tool.icon}</div>\\';');" />`;

  return `
    <div class="tool-card ${featuredClass} stagger-item" onclick="showPage('tool', '${tool.slug}')">
      ${isFeatured}
      <div class="tool-card-header">
        <div class="tool-card-icon" style="background: white; overflow: hidden; padding: 4px;">${iconHtml}</div>
        <span class="tool-card-pricing ${pricingClass}">${tool.pricing}</span>
      </div>
      <h3 class="tool-card-name">${tool.name}</h3>
      <p class="tool-card-desc">${tool.description}</p>
      <div class="tool-card-footer">
        <div class="tool-card-category">
          ${category ? `${category.icon} ${category.name}` : ''}
        </div>
        <div class="tool-card-rating">
          ${stars} <span>${tool.rating}</span>
        </div>
      </div>
    </div>
  `;
}

function renderFeaturedTools() {
  const container = document.getElementById('featuredScroll');
  const featured = getFeaturedTools();
  container.innerHTML = featured.map(tool => renderToolCard(tool)).join('');
}

function renderCategoriesGrid() {
  const container = document.getElementById('categoriesGrid');
  container.innerHTML = categories.map(cat => {
    const count = getToolsByCategory(cat.id).length;
    return `
      <div class="category-card stagger-item" style="--cat-color: ${cat.color}" onclick="showPage('category', '${cat.slug}')">
        <div class="category-card-icon">${cat.icon}</div>
        <h3 class="category-card-name">${cat.name}</h3>
        <p class="category-card-count">${count} tools</p>
        <span class="category-card-arrow">→</span>
      </div>
    `;
  }).join('');
}

function renderFilterPills(containerId, activeFilter = 'all', onClickFn = 'handleFilterClick') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const allActive = activeFilter === 'all' ? 'active' : '';
  let html = `<button class="filter-pill ${allActive}" onclick="${onClickFn}('all')">All Tools</button>`;

  html += categories.map(cat => {
    const isActive = activeFilter === cat.id ? 'active' : '';
    return `<button class="filter-pill ${isActive}" onclick="${onClickFn}('${cat.id}')">${cat.icon} ${cat.name}</button>`;
  }).join('');

  container.innerHTML = html;
}

function renderAllTools(categoryId = 'all') {
  currentActiveFilter = categoryId;
  const container = document.getElementById('allToolsGrid');
  
  let toolsToRender = tools;
  if (categoryId !== 'all') {
    toolsToRender = getToolsByCategory(categoryId);
  }

  if (toolsToRender.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <div class="empty-state-icon">📭</div>
        <h3 class="empty-state-title">No tools found</h3>
        <p class="empty-state-desc">We don't have any tools in this category yet.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = toolsToRender.map(tool => renderToolCard(tool)).join('');
}

function handleFilterClick(categoryId) {
  renderFilterPills('filterPills', categoryId, 'handleFilterClick');
  renderAllTools(categoryId);
  
  // Smooth scroll to the tools section if we're not already there
  const section = document.getElementById('all-tools-section');
  if (section) {
    const yOffset = -80; // Offset for navbar
    const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
    window.scrollTo({top: y, behavior: 'smooth'});
  }
}

// ─── Search Functionality ───
function handleHeroSearch(query) {
  const dropdown = document.getElementById('heroSearchDropdown');
  
  if (!query || query.trim() === '') {
    dropdown.classList.remove('active');
    return;
  }

  const results = searchTools(query).slice(0, 5); // Show top 5
  
  if (results.length === 0) {
    dropdown.innerHTML = `
      <div style="padding: 1.5rem; text-align: center; color: var(--text-tertiary)">
        No tools found matching "${query}"
      </div>
    `;
  } else {
    dropdown.innerHTML = results.map(tool => {
      const category = getCategoryById(tool.category);
      return `
        <div class="search-result-item" onclick="showPage('tool', '${tool.slug}'); document.getElementById('heroSearchDropdown').classList.remove('active'); document.getElementById('heroSearchInput').value='';">
          <div class="search-result-icon" style="width: 32px; height: 32px; border-radius: 6px; background: white; display: flex; align-items: center; justify-content: center; overflow: hidden; padding: 2px;">
            <img src="https://logo.clearbit.com/${new URL(tool.url).hostname}" style="width: 100%; height: 100%; object-fit: contain;" onerror="this.onerror=null; this.src='https://www.google.com/s2/favicons?domain=${new URL(tool.url).hostname}&sz=128'; this.setAttribute('onerror', 'this.onerror=null; this.outerHTML=\\'<div style=\\'font-size: 1.2rem;\\'>${tool.icon}</div>\\';');" />
          </div>
          <div class="search-result-info">
            <div class="search-result-name">${tool.name}</div>
            <div class="search-result-desc">${tool.description}</div>
          </div>
          <div class="search-result-category">${category ? category.name : ''}</div>
        </div>
      `;
    }).join('');
    
    // Add "See all results" option
    dropdown.innerHTML += `
      <div class="search-result-item" style="justify-content: center; background: var(--bg-glass-strong); color: var(--accent-blue); font-weight: 600;" onclick="showPage('search'); document.getElementById('searchPageInput').value='${query}'; handleSearchPage(); document.getElementById('heroSearchDropdown').classList.remove('active'); document.getElementById('heroSearchInput').value='';">
        See all results for "${query}" →
      </div>
    `;
  }
  
  dropdown.classList.add('active');
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  const searchContainer = document.getElementById('heroSearch');
  const dropdown = document.getElementById('heroSearchDropdown');
  if (searchContainer && dropdown && !searchContainer.contains(e.target)) {
    dropdown.classList.remove('active');
  }
});

function renderSearchPage() {
  renderFilterPills('searchFilterPills', 'all', 'handleSearchFilterClick');
  
  // If there's an existing value (e.g. from hero search transfer), trigger search
  const input = document.getElementById('searchPageInput');
  if (input && input.value) {
    handleSearchPage();
  } else {
    // Show all tools initially
    document.getElementById('searchResultsCount').textContent = `Showing all ${tools.length} tools`;
    const container = document.getElementById('searchResultsGrid');
    container.innerHTML = tools.map(tool => renderToolCard(tool)).join('');
  }
}

function handleSearchFilterClick(categoryId) {
  currentActiveFilter = categoryId;
  renderFilterPills('searchFilterPills', categoryId, 'handleSearchFilterClick');
  handleSearchPage(); // Re-run search with new filter
}

function handleSearchPage() {
  const query = document.getElementById('searchPageInput').value;
  const container = document.getElementById('searchResultsGrid');
  const countLabel = document.getElementById('searchResultsCount');
  
  let results = tools;
  
  // Apply text search
  if (query && query.trim() !== '') {
    results = searchTools(query);
  }
  
  // Apply category filter
  if (currentActiveFilter !== 'all') {
    results = results.filter(t => t.category === currentActiveFilter);
  }
  
  if (results.length === 0) {
    countLabel.textContent = `0 results found`;
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <div class="empty-state-icon">🔍</div>
        <h3 class="empty-state-title">No matching tools</h3>
        <p class="empty-state-desc">Try adjusting your search terms or filters.</p>
      </div>
    `;
  } else {
    countLabel.textContent = `Showing ${results.length} tools`;
    container.innerHTML = results.map(tool => renderToolCard(tool)).join('');
  }
}

// ─── Specific Page Rendering ───

function renderCategoryPage(slug) {
  const category = getCategoryBySlug(slug);
  if (!category) {
    showPage('home'); // Fallback
    return;
  }

  // Update Breadcrumb
  document.getElementById('categoryBreadcrumb').textContent = category.name;
  
  // Update Header
  document.getElementById('categoryIcon').textContent = category.icon;
  document.getElementById('categoryName').textContent = category.name;
  document.getElementById('categoryName').style.color = category.color; // Custom color if not using gradient
  document.getElementById('categoryDesc').textContent = category.description;
  
  const catTools = getToolsByCategory(category.id);
  document.getElementById('categoryCount').textContent = `${catTools.length} tool${catTools.length !== 1 ? 's' : ''} available`;
  
  // Render Tools
  const container = document.getElementById('categoryToolsGrid');
  if (catTools.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <div class="empty-state-icon">📭</div>
        <h3 class="empty-state-title">No tools yet</h3>
        <p class="empty-state-desc">We're adding tools to this category soon. Check back later!</p>
      </div>
    `;
  } else {
    container.innerHTML = catTools.map(tool => renderToolCard(tool)).join('');
  }
}

function renderToolPage(slug) {
  const tool = getToolBySlug(slug);
  if (!tool) {
    showPage('home'); // Fallback
    return;
  }

  const category = getCategoryById(tool.category);
  const stars = '★'.repeat(Math.floor(tool.rating));
  const pricingClass = tool.pricing.toLowerCase().replace(/\s/g, '');
  
  // Update Breadcrumb
  const catLink = document.getElementById('toolCategoryLink');
  catLink.textContent = category ? category.name : 'Category';
  catLink.onclick = (e) => { e.preventDefault(); showPage('category', category.slug); };
  document.getElementById('toolBreadcrumb').textContent = tool.name;

  // Build Layout
  let relatedHtml = '';
  if (category) {
    const related = getToolsByCategory(tool.category).filter(t => t.id !== tool.id).slice(0, 3);
    if (related.length > 0) {
      relatedHtml = `
        <div class="related-tools">
          <h2 class="related-tools-title">More <span class="gradient-text">${category.name}</span> Tools</h2>
          <div class="tools-grid">
            ${related.map(t => renderToolCard(t)).join('')}
          </div>
        </div>
      `;
    }
  }

  const domain = new URL(tool.url).hostname;
  const logoUrl = `https://logo.clearbit.com/${domain}`;
  const iconHtml = `<img src="${logoUrl}" alt="${tool.name} logo" style="width: 100%; height: 100%; object-fit: contain; border-radius: var(--radius-lg);" onerror="this.onerror=null; this.src='https://www.google.com/s2/favicons?domain=${domain}&sz=128'; this.setAttribute('onerror', 'this.onerror=null; this.outerHTML=\\'<div style=\\'font-size: 2.5rem;\\'>${tool.icon}</div>\\';');" />`;

  const html = `
    <div class="tool-detail-header">
      <div class="tool-detail-icon" style="background: white; overflow: hidden; padding: 8px;">${iconHtml}</div>
      <div class="tool-detail-info">
        <h1 class="tool-detail-name">${tool.name}</h1>
        <div class="tool-detail-meta">
          ${category ? `
            <span class="tool-detail-category" onclick="showPage('category', '${category.slug}')">
              ${category.icon} ${category.name}
            </span>
          ` : ''}
          <span class="tool-card-pricing ${pricingClass}">${tool.pricing}</span>
          <span class="tool-detail-rating">${stars} <span>${tool.rating}</span></span>
        </div>
      </div>
    </div>

    <div class="tool-detail-body">
      <div>
        <div class="tool-detail-description" style="white-space: pre-line;">${tool.longDescription}</div>
      </div>

      <div class="tool-detail-sidebar">
        <a href="${tool.url}" target="_blank" rel="noopener noreferrer" class="tool-detail-cta">
          Visit ${tool.name} →
        </a>

        <div class="tool-detail-sidebar-card stagger-item">
          <h3 class="tool-detail-sidebar-title">Tags</h3>
          <div class="tool-detail-tags">
            ${tool.tags.map(tag => `<span class="tool-detail-tag">${tag}</span>`).join('')}
          </div>
        </div>

        <div class="tool-detail-sidebar-card stagger-item">
          <h3 class="tool-detail-sidebar-title">Details</h3>
          <div class="tool-detail-info-row">
            <div>
              <div class="tool-detail-info-item-label">Pricing Model</div>
              <div class="tool-detail-info-item-value">${tool.pricing}</div>
            </div>
            <div>
              <div class="tool-detail-info-item-label">User Rating</div>
              <div class="tool-detail-info-item-value" style="color: var(--accent-yellow)">${stars} ${tool.rating}/5</div>
            </div>
            ${category ? `
              <div>
                <div class="tool-detail-info-item-label">Category</div>
                <div class="tool-detail-info-item-value">${category.icon} ${category.name}</div>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    </div>
    
    ${relatedHtml}
  `;

  document.getElementById('toolDetailContent').innerHTML = html;
}

function renderAboutPage() {
  const statsContainer = document.getElementById('aboutStats');
  statsContainer.innerHTML = `
    <div class="about-stat-card stagger-item">
      <div class="about-stat-value gradient-text">${tools.length}+</div>
      <div class="about-stat-label">Curated Tools</div>
    </div>
    <div class="about-stat-card stagger-item">
      <div class="about-stat-value gradient-text">${categories.length}</div>
      <div class="about-stat-label">Categories</div>
    </div>
    <div class="about-stat-card stagger-item">
      <div class="about-stat-value gradient-text">100%</div>
      <div class="about-stat-label">Independent Reviews</div>
    </div>
  `;
}

function renderFooter() {
  const container = document.getElementById('footerGrid');
  
  const catLinks = categories.slice(0, 5).map(cat => 
    `<a href="#" class="footer-link" onclick="showPage('category', '${cat.slug}')">${cat.name}</a>`
  ).join('');

  container.innerHTML = `
    <div class="footer-brand">
      <div class="footer-brand-name">
        <span class="navbar-logo-icon">⚡</span> AI Tools Hub
      </div>
      <p class="footer-brand-desc">Your curated directory of the best artificial intelligence tools and platforms. Discover the perfect AI solution for your workflow.</p>
    </div>
    <div>
      <h4 class="footer-column-title">Categories</h4>
      <div class="footer-links">
        ${catLinks}
        <a href="#" class="footer-link" onclick="showPage('search')">View all categories →</a>
      </div>
    </div>
    <div>
      <h4 class="footer-column-title">Company</h4>
      <div class="footer-links">
        <a href="#" class="footer-link" onclick="showPage('about')">About Us</a>
        <a href="#" class="footer-link">Submit a Tool</a>
        <a href="#" class="footer-link">Advertising</a>
        <a href="#" class="footer-link">Contact</a>
      </div>
    </div>
    <div>
      <h4 class="footer-column-title">Legal</h4>
      <div class="footer-links">
        <a href="#" class="footer-link">Privacy Policy</a>
        <a href="#" class="footer-link">Terms of Service</a>
        <a href="#" class="footer-link">Cookie Policy</a>
      </div>
    </div>
  `;
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  menu.classList.toggle('open');
}
