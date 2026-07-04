import React from 'react';
import { Link, useParams, useNavigate, Navigate } from 'react-router-dom';
import { Users, Play } from 'lucide-react';
import { getTestSeries, getExam } from '../data/site';
import { useApp } from '../context/AppContext';
import { PageHero, CTABanner } from '../components/shared/PageSections';

export default function TestSeriesDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { role, openAuthModal } = useApp();
  const series = slug ? getTestSeries(slug) : undefined;

  if (!series) return <Navigate to="/test-series" replace />;

  const exam = getExam(series.examSlug);
  const pretestPath = series.mockExam
    ? `/mock/${series.mockExam.toLowerCase().replace(' ', '-')}/pretest`
    : null;

  const handleAttempt = () => {
    if (!pretestPath) return;
    if (role) {
      navigate(pretestPath);
    } else {
      openAuthModal(pretestPath);
    }
  };

  return (
    <>
      <PageHero
        title={series.name}
        subtitle={`${series.totalTests} tests · ${series.freeTests} free · ${series.languages.join(', ')}`}
        badge={`${series.freeTests} Free Tests`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Test Series', path: '/test-series' },
          { label: series.name },
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-2 text-sm text-ink-muted mb-6">
          <Users size={14} />
          <span>{series.users} users enrolled</span>
          {exam && (
            <>
              <span className="text-ink-faint">·</span>
              <Link to={`/exams/${exam.categorySlug}/${exam.slug}`} className="text-accent hover:underline">
                {exam.name}
              </Link>
            </>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {series.highlights.map((h) => (
            <div key={h} className="bg-surface border border-[#e8e4dc] rounded-xl p-4 text-center">
              <p className="font-bold text-ink text-sm">{h}</p>
            </div>
          ))}
        </div>

        <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 mb-8">
          <h2 className="font-bold text-ink mb-4">Available Tests</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-canvas rounded-xl">
              <div>
                <p className="font-semibold text-ink">Full Mock Test 1</p>
                <p className="text-xs text-ink-muted">Free · All India Rank · AI Analysis</p>
              </div>
              {pretestPath ? (
                <button
                  type="button"
                  onClick={handleAttempt}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors"
                >
                  <Play size={14} />
                  Attempt
                </button>
              ) : (
                <span className="text-xs text-ink-faint">Coming soon</span>
              )}
            </div>
            <div className="flex items-center justify-between p-4 bg-canvas rounded-xl opacity-75">
              <div>
                <p className="font-semibold text-ink">Sectional Test — Reasoning</p>
                <p className="text-xs text-ink-muted">Pass required</p>
              </div>
              <Link to="/pass" className="text-sm font-semibold text-accent hover:underline">
                Get Pass
              </Link>
            </div>
            <div className="flex items-center justify-between p-4 bg-canvas rounded-xl opacity-75">
              <div>
                <p className="font-semibold text-ink">Live Test — All India</p>
                <p className="text-xs text-ink-muted">Scheduled · Pass required</p>
              </div>
              <Link to="/pass" className="text-sm font-semibold text-accent hover:underline">
                Get Pass
              </Link>
            </div>
          </div>
        </div>

        <CTABanner
          title="Get unlimited access with Pass"
          subtitle="All India rank, latest patterns, multilingual mocks, and in-depth analysis"
          ctaLabel="Explore Pass"
          ctaPath="/pass"
        />
      </div>
    </>
  );
}
