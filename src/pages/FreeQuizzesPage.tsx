import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

const QUIZZES = [
  { title: 'Daily Current Affairs Quiz', questions: 10, time: '5 min' },
  { title: 'SSC CGL Speed Quiz', questions: 15, time: '10 min' },
  { title: 'Banking Awareness Quick Test', questions: 20, time: '12 min' },
  { title: 'General Science — Railways', questions: 15, time: '8 min' },
];

export default function FreeQuizzesPage() {
  return (
    <>
      <PageHero
        title="Free Quizzes"
        subtitle="Quick quizzes to test your knowledge — no signup required"
        badge="Free"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Free Quizzes' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={2}>
          {QUIZZES.map((quiz) => (
            <ContentCard
              key={quiz.title}
              title={quiz.title}
              description={`${quiz.questions} questions · ${quiz.time}`}
              meta="Free · Instant results"
              to="/practice"
              badge="Free"
            />
          ))}
        </CardGrid>
        <div className="mt-8 flex items-center gap-3 p-5 bg-ink text-white rounded-2xl">
          <Zap size={20} className="text-lime shrink-0" />
          <p className="text-sm flex-1">Want unlimited quizzes and mocks?</p>
          <Link to="/pass" className="shrink-0 text-sm font-semibold text-lime hover:underline">
            Get Pass →
          </Link>
        </div>
      </div>
    </>
  );
}
