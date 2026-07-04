import React from 'react';
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import { TEST_SERIES } from '../data/site';
import { PageHero } from '../components/shared/PageSections';

export default function TestSeriesPage() {
  return (
    <>
      <PageHero
        title="Test Series"
        subtitle="670+ exams · All India rank · Latest patterns · In-depth performance analysis"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Test Series' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-4">
          {TEST_SERIES.map((series) => (
            <Link
              key={series.slug}
              to={`/test-series/${series.slug}`}
              className="group block bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-6 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={13} className="text-ink-faint" />
                    <span className="text-xs text-ink-faint">{series.users} users</span>
                    <span className="text-[11px] font-bold text-accent bg-accent-soft px-2 py-0.5 rounded-md">
                      {series.freeTests} Free Tests
                    </span>
                  </div>
                  <h3 className="font-bold text-lg text-ink group-hover:text-accent transition-colors">
                    {series.name}
                  </h3>
                  <p className="text-sm text-ink-muted mt-1">
                    {series.totalTests} Total Tests · {series.languages.join(', ')}
                  </p>
                  <ul className="flex flex-wrap gap-2 mt-3">
                    {series.highlights.map((h) => (
                      <li key={h} className="text-xs bg-canvas px-2.5 py-1 rounded-md text-ink-muted">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="shrink-0 text-sm font-semibold text-accent">View Test Series →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
