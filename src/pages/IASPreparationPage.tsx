import React from 'react';
import { Link } from 'react-router-dom';
import { Map, BookOpen, FileText, Video } from 'lucide-react';
import { PageHero, CTABanner } from '../components/shared/PageSections';

const RESOURCES = [
  { icon: BookOpen, title: 'NCERT Foundation', desc: 'Integrated NCERT batches for UPSC Prelims', path: '/super-coaching' },
  { icon: Video, title: 'Daily Editorials', desc: 'Current affairs analysis for Mains', path: '/gk-current-affairs' },
  { icon: FileText, title: 'Previous Year Papers', desc: 'UPSC Prelims & Mains PYQs', path: '/previous-year-papers' },
  { icon: Map, title: 'Test Series', desc: 'Full-length UPSC mock tests', path: '/test-series' },
];

export default function IASPreparationPage() {
  return (
    <>
      <PageHero
        title="IAS Preparation"
        subtitle="Complete UPSC Civil Services preparation — Prelims, Mains & Interview"
        badge="UPSC"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'IAS Preparation' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {RESOURCES.map(({ icon: Icon, title, desc, path }) => (
            <Link
              key={title}
              to={path}
              className="flex items-start gap-4 bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-5 transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-lime/30 flex items-center justify-center shrink-0">
                <Icon size={20} className="text-ink" />
              </div>
              <div>
                <h3 className="font-bold text-ink mb-1">{title}</h3>
                <p className="text-sm text-ink-muted">{desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/exams/civil-services/upsc-cse"
          className="block bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-6 mb-8 transition-colors"
        >
          <h3 className="font-bold text-ink text-lg mb-1">UPSC Civil Services 2026</h3>
          <p className="text-sm text-ink-muted">Prelims · Mains · Interview — Complete preparation hub</p>
        </Link>

        <CTABanner
          title="Nirnay IAS 2027 — Foundation Batch"
          subtitle="Structured program with live classes, tests, and mentorship"
          ctaLabel="Explore SuperCoaching"
          ctaPath="/super-coaching"
        />
      </div>
    </>
  );
}
