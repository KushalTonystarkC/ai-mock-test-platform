import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { getCategory, getExamsByCategory } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function ExamCategoryPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category = categorySlug ? getCategory(categorySlug) : undefined;

  if (!category) return <Navigate to="/exams" replace />;

  const exams = getExamsByCategory(category.slug);

  return (
    <>
      <PageHero
        title={category.name}
        subtitle={category.description}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Exams', path: '/exams' },
          { label: category.name },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-sm text-ink-muted mb-6">{category.examCount} exams in this category</p>

        {exams.length > 0 ? (
          <CardGrid cols={3}>
            {exams.map((exam) => (
              <ContentCard
                key={exam.slug}
                title={exam.name}
                description={exam.tagline}
                meta={`${exam.users} aspirants`}
                to={`/exams/${exam.categorySlug}/${exam.slug}`}
              />
            ))}
          </CardGrid>
        ) : (
          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-8 text-center">
            <p className="text-ink-muted mb-4">Browse all exams in {category.name}</p>
            <Link
              to="/test-series"
              className="inline-flex px-5 py-2.5 rounded-xl bg-ink text-lime font-semibold text-sm"
            >
              View Test Series
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
