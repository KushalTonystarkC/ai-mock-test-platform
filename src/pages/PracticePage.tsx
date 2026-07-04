import React from 'react';
import { Link } from 'react-router-dom';
import { MCQ_TOPICS } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function PracticePage() {
  return (
    <>
      <PageHero
        title="Practice"
        subtitle="Topic-wise MCQs for quick revision and concept building"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Practice' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={3}>
          {MCQ_TOPICS.map((topic) => (
            <ContentCard
              key={topic}
              title={`${topic} MCQ`}
              description={`Practice ${topic} questions with solutions`}
              meta="Free practice"
              to={`/practice/${topic.toLowerCase().replace(/\s+/g, '-')}`}
            />
          ))}
        </CardGrid>
        <div className="mt-8 text-center">
          <Link to="/free-quizzes" className="text-sm font-semibold text-accent hover:underline">
            Try free quizzes →
          </Link>
        </div>
      </div>
    </>
  );
}
