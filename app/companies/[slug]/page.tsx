import { companies } from '@/data/companies';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return companies.map((company) => ({
    slug: company.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = companies.find((c) => c.slug === slug);
  if (!company) return { title: 'Company Not Found' };
  return {
    title: `${company.name} — Humanoid Index`,
    description: company.description,
  };
}

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = companies.find((c) => c.slug === slug);
  if (!company) notFound();

  return (
    <div className="section" style={{ maxWidth: 800, margin: '0 auto', padding: '3rem 2rem' }}>
      <Link href="/" style={{ color: 'var(--accent)', fontSize: '0.875rem', fontWeight: 500, display: 'inline-block', marginBottom: '2rem' }}>
        &larr; Back to Index
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: '2rem' }}>
        <div className="card-logo" style={{ color: company.logoColor, width: 64, height: 64, fontSize: '1.5rem', minWidth: 64 }}>
          {company.logoLetter}
        </div>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 4 }}>
            {company.name}
          </h1>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            {company.countryCode} {company.hq} &middot; Founded {company.founded}
          </div>
        </div>
        <span className={`status-badge status-${company.status}`} style={{ fontSize: '0.8rem', padding: '4px 12px' }}>
          {company.status === 'rnd' ? 'R&D' : company.status}
        </span>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '2rem' }}>
        {company.description}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <InfoCard label="Total Funding" value={company.totalFunding} />
        <InfoCard label="Valuation" value={company.valuation} />
        <InfoCard label="CEO" value={company.ceo} />
        <InfoCard label="Employees" value={company.employees} />
        <InfoCard label="Last Round" value={company.lastRound} />
        <InfoCard label="Units Shipped" value={company.unitsShipped} />
        <InfoCard label="Robot Models" value={company.robotModels.join(', ')} />
        <InfoCard label="Robot Type" value={company.robotType.charAt(0).toUpperCase() + company.robotType.slice(1)} />
      </div>

      {company.keyInvestors.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>Key Investors</h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {company.keyInvestors.map((investor) => (
              <span key={investor} className="card-meta" style={{ marginBottom: 0 }}>
                <span>{investor}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: 8 }}>Tags</h3>
        <div className="card-meta" style={{ marginBottom: 0 }}>
          {company.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>

      {company.website && (
        <a
          href={company.website}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            background: 'var(--accent)',
            color: 'white',
            padding: '12px 24px',
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          Visit Website &rarr;
        </a>
      )}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '1rem',
    }}>
      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: '0.95rem', fontWeight: 600 }}>
        {value}
      </div>
    </div>
  );
}
