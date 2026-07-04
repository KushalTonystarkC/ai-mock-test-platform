import React from 'react';
import { Link } from 'react-router-dom';
import { FileText } from 'lucide-react';
import { EXAMS } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function PreviousYearPapersPage() {
  return (
    <>
      <PageHero
        title="Previous Year Papers"
        subtitle="Practice with real exam papers from past years"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Previous Year Papers' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={3}>
          {EXAMS.map((exam) => (
            <ContentCard
              key={exam.slug}
              title={`${exam.name} Previous Year Papers`}
              description={`Download and practice ${exam.name} PYQs`}
              meta="Free PDFs available"
              to={`/exams/${exam.categorySlug}/${exam.slug}`}
              badge="PYQ"
            />
          ))}
        </CardGrid>
        <div className="mt-8 bg-surface border border-[#e8e4dc] rounded-2xl p-6 flex items-center gap-4">
          <FileText size={24} className="text-accent shrink-0" />
          <div>
            <p className="font-bold text-ink">Need solutions?</p>
            <p className="text-sm text-ink-muted">Attempt PYQs as mock tests with detailed solutions on our platform.</p>
          </div>
          <Link to="/test-series" className="ml-auto shrink-0 text-sm font-semibold text-accent hover:underline">
            View Test Series →
          </Link>
        </div>
      </div>
    </>
  );
}
