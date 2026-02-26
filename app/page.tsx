import { companies, trendingCompanies, browseCompanies } from '@/data/companies';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      {/* HERO */}
      <div className="hero">
        <h1>The <span className="keyword">Humanoid</span> Index</h1>
        <p className="subtitle">Tracking every humanoid robot company on the planet.</p>
        <div className="search-bar">
          <span className="search-icon">&#128269;</span>
          <input type="text" placeholder="Search companies, technologies, investors..." />
        </div>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-number">84</div>
            <div className="stat-label">Companies</div>
          </div>
          <div className="stat">
            <div className="stat-number">$14.2B</div>
            <div className="stat-label">Total Funding</div>
          </div>
          <div className="stat">
            <div className="stat-number">18</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat">
            <div className="stat-number">Feb 26</div>
            <div className="stat-label">Last Updated</div>
          </div>
        </div>
      </div>

      <hr className="divider" />

      {/* RECENTLY FUNDED */}
      <section className="section">
        <div className="section-header">
          <h2>&#128293; Recently Funded</h2>
          <Link href="/companies">View all &rarr;</Link>
        </div>
        <div className="trending-grid">
          {trendingCompanies.map((company) => (
            <Link href={`/companies/${company.slug}`} className="trending-card" key={company.slug}>
              <div className="card-top">
                <div className="card-logo" style={{ color: company.logoColor }}>
                  {company.logoLetter}
                </div>
                <div className="card-info">
                  <h3>{company.name}</h3>
                  <div className="card-location">{company.countryCode} {company.hq}</div>
                </div>
                <span className="card-funding">{company.totalFunding}</span>
              </div>
              <div className="card-meta">
                {company.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="card-status">
                <span className={`status-badge status-${company.status}`}>
                  {company.status === 'rnd' ? 'R&D' : company.status}
                </span>
                <span className="card-updated">Updated {company.updatedAt}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* BROWSE COMPANIES */}
      <section className="section">
        <div className="section-header">
          <h2>Browse Companies</h2>
          <Link href="/companies">84 companies &rarr;</Link>
        </div>

        <div className="filter-bar">
          <span className="filter-chip active">All</span>
          <span className="filter-chip">Bipedal Humanoid</span>
          <span className="filter-chip">Upper-Body</span>
          <span className="filter-chip">Quadruped</span>
          <span className="filter-chip">Wheeled</span>
          <span className="filter-chip">USA</span>
          <span className="filter-chip">China</span>
          <span className="filter-chip">Europe</span>
        </div>

        <div className="main-layout">
          <aside className="sidebar">
            <div className="sidebar-section">
              <h4>Status</h4>
              <label><input type="checkbox" /> Commercial <span className="count">12</span></label>
              <label><input type="checkbox" /> Pilot <span className="count">18</span></label>
              <label><input type="checkbox" /> Prototype <span className="count">24</span></label>
              <label><input type="checkbox" /> R&amp;D <span className="count">30</span></label>
            </div>
            <div className="sidebar-section">
              <h4>Funding Stage</h4>
              <label><input type="checkbox" /> Public / IPO <span className="count">4</span></label>
              <label><input type="checkbox" /> Series C+ <span className="count">8</span></label>
              <label><input type="checkbox" /> Series A-B <span className="count">22</span></label>
              <label><input type="checkbox" /> Seed <span className="count">31</span></label>
              <label><input type="checkbox" /> Self-funded <span className="count">19</span></label>
            </div>
            <div className="sidebar-section">
              <h4>Use Case</h4>
              <label><input type="checkbox" /> Warehouse / Logistics</label>
              <label><input type="checkbox" /> Manufacturing</label>
              <label><input type="checkbox" /> Home / Consumer</label>
              <label><input type="checkbox" /> Healthcare</label>
              <label><input type="checkbox" /> Research</label>
              <label><input type="checkbox" /> Entertainment</label>
            </div>
            <div className="sidebar-section">
              <h4>Country</h4>
              <label><input type="checkbox" /> USA <span className="count">28</span></label>
              <label><input type="checkbox" /> China <span className="count">32</span></label>
              <label><input type="checkbox" /> Europe <span className="count">12</span></label>
              <label><input type="checkbox" /> Other <span className="count">12</span></label>
            </div>
          </aside>

          <div className="company-grid">
            {browseCompanies.map((company) => (
              <Link href={`/companies/${company.slug}`} className="company-card" key={company.slug}>
                <div className="card-top">
                  <div className="card-logo" style={{ color: company.logoColor }}>
                    {company.logoLetter}
                  </div>
                  <div className="card-right">
                    <div>
                      <div className="card-title">{company.name}</div>
                      <div className="card-location">{company.countryCode} {company.hq}</div>
                    </div>
                    <span className={`status-badge status-${company.status}`}>
                      {company.status === 'rnd' ? 'R&D' : company.status}
                    </span>
                  </div>
                </div>
                <div className="card-desc">{company.description}</div>
                <div className="card-meta">
                  {company.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* MARKET SNAPSHOT */}
      <section className="section">
        <div className="section-header">
          <h2>&#128200; Market Snapshot</h2>
          <Link href="/reports">Full report &rarr;</Link>
        </div>
        <div className="snapshot-grid">
          <div className="snapshot-card">
            <div className="snap-value">$14.2B</div>
            <div className="snap-label">Total VC Funding (2020-2025)</div>
            <div className="mini-bar-chart">
              <div className="mini-bar" style={{ height: 15 }} />
              <div className="mini-bar" style={{ height: 20 }} />
              <div className="mini-bar" style={{ height: 25 }} />
              <div className="mini-bar" style={{ height: 35 }} />
              <div className="mini-bar" style={{ height: 50 }} />
              <div className="mini-bar" style={{ height: 60 }} />
            </div>
          </div>
          <div className="snapshot-card">
            <div className="snap-value">9,300+</div>
            <div className="snap-label">Units Shipped in 2025</div>
            <div className="mini-bar-chart">
              <div className="mini-bar" style={{ height: 5 }} />
              <div className="mini-bar" style={{ height: 8 }} />
              <div className="mini-bar" style={{ height: 12 }} />
              <div className="mini-bar" style={{ height: 22 }} />
              <div className="mini-bar" style={{ height: 38 }} />
              <div className="mini-bar" style={{ height: 60 }} />
            </div>
          </div>
          <div className="snapshot-card">
            <div className="snap-value">$38B</div>
            <div className="snap-label">Projected Market by 2035</div>
            <div style={{ marginTop: 12 }}>
              <div className="geo-labels">
                <span>China 48%</span>
                <span>USA 32%</span>
                <span>EU 12%</span>
              </div>
              <div className="geo-bar">
                <div style={{ width: '48%', background: 'var(--orange)' }} />
                <div style={{ width: '32%', background: 'var(--accent)' }} />
                <div style={{ width: '12%', background: 'var(--green)' }} />
                <div style={{ width: '8%', background: 'var(--text-muted)' }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* COMPARE */}
      <section className="section">
        <div className="compare-section">
          <h2>Compare Companies</h2>
          <p>Side-by-side specs, funding, deployment status, and more.</p>
          <div className="compare-inputs">
            <select className="compare-select">
              <option>Select company...</option>
              {companies.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <span className="compare-vs">vs</span>
            <select className="compare-select">
              <option>Select company...</option>
              {companies.map((c) => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
            <button className="compare-btn">Compare &rarr;</button>
          </div>
        </div>
      </section>

      <hr className="divider" />

      {/* NEWSLETTER CTA */}
      <section className="section">
        <div className="newsletter-cta">
          <h2>Get the weekly Humanoid briefing</h2>
          <p>Funding rounds, deployments, market moves. One email, every Sunday.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="you@example.com" />
            <button>Subscribe</button>
          </div>
          <div className="newsletter-powered">
            Powered by <strong>Unscarcity</strong> &middot; Join 1,200+ readers
          </div>
        </div>
      </section>
    </>
  );
}
