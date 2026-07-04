import React from 'react';
import { Link } from 'react-router-dom';
import { EXAM_CATEGORIES } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function StudyNotesPage() {
  return (
    <>
      <PageHero
        title="Study Notes"
        subtitle="Concise, exam-focused notes for quick revision"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Study Notes' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={3}>
          {EXAM_CATEGORIES.map((cat) => (
            <ContentCard
              key={cat.slug}
              title={`${cat.name} Notes`}
              description={`Chapter-wise notes for ${cat.name}`}
              meta="Free & Premium"
              to={`/exams/${cat.slug}`}
            />
          ))}
        </CardGrid>
        <p className="text-center text-sm text-ink-muted mt-8">
          Premium notes included with{' '}
          <Link to="/pass" className="text-accent font-semibold hover:underline">
            Pass
          </Link>{' '}
          and{' '}
          <Link to="/super-coaching" className="text-accent font-semibold hover:underline">
            SuperCoaching
          </Link>
        </p>
      </div>
    </>
  );
}
