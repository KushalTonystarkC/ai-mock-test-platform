import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Target, TrendingUp, Trophy, Users } from 'lucide-react';
import {
  EXAM_CATEGORIES,
  TEST_SERIES,
  LIVE_CLASSES,
  STATS,
} from '../data/site';
import { CardGrid, ContentCard, StatBlock, CTABanner } from '../components/shared/PageSections';

const PILLARS = [
  { icon: BookOpen, label: 'Learn', desc: 'Courses by expert teachers' },
  { icon: Target, label: 'Practice', desc: '50,000+ mock tests' },
  { icon: TrendingUp, label: 'Improve', desc: 'Detailed score analysis' },
  { icon: Trophy, label: 'Succeed', desc: 'Proven selection rate' },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-surface border-b border-[#e8e4dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="max-w-3xl animate-fade-up">
            <p className="text-accent font-semibold text-sm mb-3 tracking-wide uppercase">
              One destination for complete exam preparation
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-ink leading-[1.1] mb-4">
              Learn. Practice.
              <br />
              <span className="text-ink-muted">Improve. Succeed.</span>
            </h1>
            <p className="text-ink-muted text-lg mb-8 max-w-xl leading-relaxed">
              Start your preparation for selections. Full-length mocks, live classes, and AI-powered analysis — all in one place.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-colors"
              >
                Get Started For Free
                <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/test-series"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-ink text-ink font-bold text-sm hover:bg-ink hover:text-lime transition-colors"
              >
                Explore Test Series
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 border border-[#e8e4dc] rounded-2xl bg-canvas overflow-hidden">
            <StatBlock value={STATS.students} label="Registered Students" />
            <StatBlock value={STATS.selections} label="Student Selections" />
            <StatBlock value={STATS.testsAttempted} label="Tests Attempted" />
            <StatBlock value={STATS.classesAttended} label="Classes Attended" />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-ink">Popular Exams</h2>
            <p className="text-sm text-ink-muted mt-1">Get exam-ready with the latest pattern</p>
          </div>
          <Link to="/exams" className="text-sm font-semibold text-accent hover:underline hidden sm:inline">
            Explore all exams →
          </Link>
        </div>
        <CardGrid cols={4}>
          {EXAM_CATEGORIES.slice(0, 8).map((cat) => (
            <ContentCard
              key={cat.slug}
              title={cat.name}
              description={cat.description}
              meta={`${cat.examCount} exams`}
              to={`/exams/${cat.slug}`}
            />
          ))}
        </CardGrid>
      </section>

      <section className="bg-surface border-y border-[#e8e4dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {PILLARS.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="text-center p-4">
                <div className="w-12 h-12 rounded-xl bg-lime/30 flex items-center justify-center mx-auto mb-3">
                  <Icon size={22} className="text-ink" />
                </div>
                <h3 className="font-bold text-ink mb-1">{label}</h3>
                <p className="text-sm text-ink-muted">{desc}</p>
              </div>
            ))}
          </div>
          <CTABanner
            title="Crack any government exam with SuperCoaching"
            subtitle="Courses, live classes, study material, and 50,000+ mock tests"
            ctaLabel="Explore SuperCoaching"
            ctaPath="/super-coaching"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl font-extrabold text-ink">Popular Test Series</h2>
            <p className="text-sm text-ink-muted mt-1">All India rank · Latest patterns · In-depth analysis</p>
          </div>
          <Link to="/test-series" className="text-sm font-semibold text-accent hover:underline hidden sm:inline">
            View all →
          </Link>
        </div>
        <div className="space-y-3">
          {TEST_SERIES.slice(0, 4).map((series) => (
            <Link
              key={series.slug}
              to={`/test-series/${series.slug}`}
              className="group flex items-center justify-between gap-4 bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-5 transition-all"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Users size={12} className="text-ink-faint" />
                  <span className="text-xs text-ink-faint">{series.users} users</span>
                </div>
                <h3 className="font-bold text-ink group-hover:text-accent transition-colors">{series.name}</h3>
                <p className="text-xs text-ink-muted mt-1">
                  {series.totalTests} Total Tests · {series.freeTests} Free · {series.languages.join(', ')}
                </p>
              </div>
              <span className="text-xs font-semibold text-accent shrink-0">View Series →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface border-t border-[#e8e4dc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <h2 className="text-xl font-extrabold text-ink mb-6">Free Live Classes</h2>
          <CardGrid cols={2}>
            {LIVE_CLASSES.map((cls) => (
              <Link
                key={cls.id}
                to="/live-classes"
                className="bg-canvas border border-[#e8e4dc] rounded-2xl p-5 hover:border-ink transition-colors"
              >
                <span className="text-[10px] font-bold text-accent uppercase">Free</span>
                <h3 className="font-bold text-ink mt-1 mb-2">{cls.title}</h3>
                <p className="text-xs text-ink-muted">By {cls.teacher} · {cls.startTime}</p>
              </Link>
            ))}
          </CardGrid>
        </div>
      </section>
    </>
  );
}
