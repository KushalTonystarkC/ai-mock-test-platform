import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

const ARTICLES = [
  { slug: 'daily-current-affairs', title: 'Daily Current Affairs — Jul 4, 2026', category: 'Current Affairs', date: 'Today' },
  { slug: 'weekly-gk', title: 'Weekly GK Digest', category: 'General Knowledge', date: 'Jul 1, 2026' },
  { slug: 'monthly-ca', title: 'Monthly Current Affairs PDF', category: 'Current Affairs', date: 'Jul 1, 2026' },
  { slug: 'static-gk', title: 'Static GK — Capitals, Currencies & Dams', category: 'GK', date: 'Jun 28, 2026' },
];

export default function GKCurrentAffairsPage() {
  return (
    <>
      <PageHero
        title="GK & Current Affairs"
        subtitle="Stay updated with daily news, monthly digests, and static GK"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'GK & Current Affairs' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={2}>
          {ARTICLES.map((article) => (
            <ContentCard
              key={article.slug}
              title={article.title}
              description={article.category}
              meta={article.date}
              to={`/blog/${article.slug}`}
              badge={article.category}
            />
          ))}
        </CardGrid>
        <div className="mt-8 flex items-center gap-3 p-5 bg-surface border border-[#e8e4dc] rounded-2xl">
          <Calendar size={20} className="text-accent shrink-0" />
          <p className="text-sm text-ink-muted">
            Daily editorials and current affairs quizzes available with{' '}
            <Link to="/pass" className="text-accent font-semibold hover:underline">Pass</Link>
          </p>
        </div>
      </div>
    </>
  );
}
