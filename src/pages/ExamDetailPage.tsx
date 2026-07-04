import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { Clock, Users, FileText, BookOpen } from 'lucide-react';
import { getExam, getCategory, getTestSeriesByExam } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function ExamDetailPage() {
  const { categorySlug, examSlug } = useParams<{ categorySlug: string; examSlug: string }>();
  const exam = examSlug ? getExam(examSlug) : undefined;
  const category = categorySlug ? getCategory(categorySlug) : undefined;

  if (!exam || !category || exam.categorySlug !== category.slug) {
    return <Navigate to="/exams" replace />;
  }

  const testSeries = getTestSeriesByExam(exam.slug);

  const tabs = [
    { label: 'Test Series', path: `/test-series?exam=${exam.slug}`, icon: FileText },
    { label: 'Live Classes', path: '/live-classes', icon: BookOpen },
    { label: 'Previous Year Papers', path: '/previous-year-papers', icon: FileText },
    { label: 'Study Notes', path: '/study-notes', icon: BookOpen },
  ];

  return (
    <>
      <PageHero
        title={exam.name}
        subtitle={exam.tagline}
        badge={category.name}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Exams', path: '/exams' },
          { label: category.name, path: `/exams/${category.slug}` },
          { label: exam.name },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-wrap gap-4 mb-8 text-sm text-ink-muted">
          <span className="flex items-center gap-1.5">
            <Users size={14} /> {exam.users} aspirants
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> Updated for 2026
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
          {tabs.map(({ label, path, icon: Icon }) => (
            <Link
              key={label}
              to={path}
              className="flex items-center gap-3 bg-surface border border-[#e8e4dc] hover:border-ink rounded-xl p-4 transition-colors"
            >
              <Icon size={18} className="text-accent shrink-0" />
              <span className="font-semibold text-sm text-ink">{label}</span>
            </Link>
          ))}
        </div>

        <h2 className="text-lg font-bold text-ink mb-4">Test Series for {exam.name}</h2>
        {testSeries.length > 0 ? (
          <CardGrid cols={2}>
            {testSeries.map((series) => (
              <ContentCard
                key={series.slug}
                title={series.name}
                description={series.highlights.join(' · ')}
                meta={`${series.totalTests} tests · ${series.freeTests} free`}
                to={`/test-series/${series.slug}`}
                badge={`${series.freeTests} Free`}
              />
            ))}
          </CardGrid>
        ) : (
          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 text-center">
            <p className="text-ink-muted mb-4">Test series coming soon for {exam.name}</p>
            <Link to="/test-series" className="text-accent font-semibold text-sm hover:underline">
              Browse all test series →
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
