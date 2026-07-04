import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs?: { label: string; path?: string }[];
}

export function PageHero({ title, subtitle, badge, breadcrumbs }: PageHeroProps) {
  return (
    <div className="bg-surface border-b border-[#e8e4dc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1 text-xs text-ink-faint mb-4 flex-wrap">
            {breadcrumbs.map((crumb, i) => (
              <React.Fragment key={i}>
                {i > 0 && <ChevronRight size={12} />}
                {crumb.path ? (
                  <Link to={crumb.path} className="hover:text-ink transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-ink-muted">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}
        {badge && (
          <span className="inline-block text-xs font-bold text-accent bg-accent-soft px-2.5 py-1 rounded-md mb-3 uppercase tracking-wide">
            {badge}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">{title}</h1>
        {subtitle && <p className="text-ink-muted max-w-2xl">{subtitle}</p>}
      </div>
    </div>
  );
}

interface CardGridProps {
  children: React.ReactNode;
  cols?: 2 | 3 | 4;
}

export function CardGrid({ children, cols = 3 }: CardGridProps) {
  const colClass =
    cols === 2 ? 'sm:grid-cols-2' : cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3';
  return <div className={`grid gap-4 ${colClass}`}>{children}</div>;
}

interface ContentCardProps {
  title: string;
  description?: string;
  meta?: string;
  to: string;
  badge?: string;
}

export function ContentCard({ title, description, meta, to, badge }: ContentCardProps) {
  return (
    <Link
      to={to}
      className="group block bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-5 transition-all hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)]"
    >
      {badge && (
        <span className="text-[11px] font-bold text-accent bg-accent-soft px-2 py-0.5 rounded-md mb-2 inline-block">
          {badge}
        </span>
      )}
      <h3 className="font-bold text-ink text-base mb-1 group-hover:text-accent transition-colors">{title}</h3>
      {description && <p className="text-sm text-ink-muted mb-2 line-clamp-2">{description}</p>}
      {meta && <p className="text-xs text-ink-faint">{meta}</p>}
    </Link>
  );
}

interface StatBlockProps {
  value: string;
  label: string;
}

export function StatBlock({ value, label }: StatBlockProps) {
  return (
    <div className="text-center p-4">
      <p className="text-2xl sm:text-3xl font-extrabold text-ink mb-1">{value}</p>
      <p className="text-sm text-ink-muted">{label}</p>
    </div>
  );
}

interface CTABannerProps {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaPath: string;
}

export function CTABanner({ title, subtitle, ctaLabel, ctaPath }: CTABannerProps) {
  return (
    <div className="bg-ink text-white rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold mb-2">{title}</h2>
        <p className="text-white/60 text-sm">{subtitle}</p>
      </div>
      <Link
        to={ctaPath}
        className="shrink-0 px-6 py-3 rounded-xl bg-lime text-ink font-bold text-sm hover:opacity-90 transition-opacity"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
