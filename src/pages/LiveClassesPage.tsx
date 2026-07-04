import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, Play } from 'lucide-react';
import { LIVE_CLASSES } from '../data/site';
import { PageHero } from '../components/shared/PageSections';

export default function LiveClassesPage() {
  return (
    <>
      <PageHero
        title="Free Live Classes"
        subtitle="Learn from expert teachers — SSC, Banking, Railways, Teaching, UPSC & more"
        badge="Free"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Live Classes' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid sm:grid-cols-2 gap-4">
          {LIVE_CLASSES.map((cls) => (
            <div key={cls.id} className="bg-surface border border-[#e8e4dc] rounded-2xl p-6">
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-[10px] font-bold text-accent bg-accent-soft px-2 py-0.5 rounded-md uppercase">
                  {cls.isFree ? 'Free' : 'Premium'}
                </span>
                {cls.startTime === 'Live Now' && (
                  <span className="text-[10px] font-bold text-white bg-danger px-2 py-0.5 rounded-md uppercase animate-pulse">
                    Live Now
                  </span>
                )}
              </div>
              <h3 className="font-bold text-ink text-lg mb-2">{cls.title}</h3>
              <p className="text-sm text-ink-muted mb-1">Exam: {cls.exam}</p>
              <p className="text-sm text-ink-muted mb-4">By {cls.teacher}</p>
              <p className="text-xs text-ink-faint mb-4">Starts: {cls.startTime}</p>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[#e8e4dc] text-sm font-medium text-ink-muted hover:border-ink hover:text-ink transition-colors">
                  <Bell size={14} />
                  Remind Me
                </button>
                <Link
                  to="/get-started"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-ink text-lime text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <Play size={14} />
                  {cls.startTime === 'Live Now' ? 'Join Now' : 'View Series'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
