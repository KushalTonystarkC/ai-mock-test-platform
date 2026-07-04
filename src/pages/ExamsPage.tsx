import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { EXAM_CATEGORIES, EXAMS } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function ExamsPage() {
  const [query, setQuery] = useState('');

  const filteredCategories = EXAM_CATEGORIES.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredExams = EXAMS.filter(
    (e) => e.name.toLowerCase().includes(query.toLowerCase()) || e.tagline.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageHero
        title="All Exams"
        subtitle="Browse 670+ exams across SSC, Banking, Railways, Teaching, Defence, and more."
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Exams' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="relative mb-8">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" size={17} />
          <input
            type="text"
            placeholder="Search exams or categories..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e8e4dc] bg-surface focus:outline-none focus:border-ink text-sm"
          />
        </div>

        <h2 className="text-lg font-bold text-ink mb-4">Exam Categories</h2>
        <CardGrid cols={3}>
          {filteredCategories.map((cat) => (
            <ContentCard
              key={cat.slug}
              title={cat.name}
              description={cat.description}
              meta={`${cat.examCount} exams`}
              to={`/exams/${cat.slug}`}
            />
          ))}
        </CardGrid>

        {filteredExams.length > 0 && (
          <>
            <h2 className="text-lg font-bold text-ink mb-4 mt-10">Popular Exams</h2>
            <CardGrid cols={4}>
              {filteredExams.map((exam) => (
                <ContentCard
                  key={exam.slug}
                  title={exam.name}
                  description={exam.tagline}
                  meta={`${exam.users} aspirants`}
                  to={`/exams/${exam.categorySlug}/${exam.slug}`}
                />
              ))}
            </CardGrid>
          </>
        )}
      </div>
    </>
  );
}
