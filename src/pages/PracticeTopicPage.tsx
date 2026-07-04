import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { MCQ_TOPICS } from '../data/site';
import { PageHero } from '../components/shared/PageSections';

export default function PracticeTopicPage() {
  const { topicSlug } = useParams<{ topicSlug: string }>();
  const topic = MCQ_TOPICS.find((t) => t.toLowerCase().replace(/\s+/g, '-') === topicSlug);

  if (!topic) return <Navigate to="/practice" replace />;

  const questions = Array.from({ length: 5 }, (_, i) => ({
    id: i + 1,
    text: `Sample ${topic} question ${i + 1}: Which of the following is correct?`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
  }));

  return (
    <>
      <PageHero
        title={`${topic} MCQ`}
        subtitle="Practice questions with instant feedback"
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Practice', path: '/practice' },
          { label: topic },
        ]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="bg-surface border border-[#e8e4dc] rounded-2xl p-6">
            <p className="text-xs font-bold text-ink-faint mb-2">Q{q.id}</p>
            <p className="font-medium text-ink mb-4">{q.text}</p>
            <div className="space-y-2">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  className="w-full text-left px-4 py-2.5 rounded-xl border border-[#e8e4dc] hover:border-ink text-sm text-ink-muted hover:text-ink transition-colors"
                >
                  {String.fromCharCode(65 + i)}. {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
        <div className="text-center">
          <Link to="/get-started" className="text-sm font-semibold text-accent hover:underline">
            Sign up for unlimited practice →
          </Link>
        </div>
      </div>
    </>
  );
}
