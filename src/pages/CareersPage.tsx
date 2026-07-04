import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, MapPin } from 'lucide-react';
import { PageHero } from '../components/shared/PageSections';

const JOBS = [
  { title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Noida', type: 'Full-time' },
  { title: 'Content Writer — SSC/Banking', dept: 'Content', location: 'Remote', type: 'Full-time' },
  { title: 'Video Editor', dept: 'Media', location: 'Noida', type: 'Full-time' },
  { title: 'Teach Online on Prepbest', dept: 'Education', location: 'Remote', type: 'Contract' },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        title="Careers"
        subtitle="Join us in helping millions of students achieve their dreams"
        badge="We are hiring"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Careers' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-4">
          {JOBS.map((job) => (
            <div
              key={job.title}
              className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 flex items-start justify-between gap-4"
            >
              <div>
                <h3 className="font-bold text-ink mb-1">{job.title}</h3>
                <p className="text-sm text-ink-muted">{job.dept} · {job.type}</p>
                <p className="text-xs text-ink-faint flex items-center gap-1 mt-2">
                  <MapPin size={12} /> {job.location}
                </p>
              </div>
              <button className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-lg border border-ink text-ink text-sm font-semibold hover:bg-ink hover:text-lime transition-colors">
                <Briefcase size={14} />
                Apply
              </button>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-ink-muted mt-8">
          Want to teach?{' '}
          <Link to="/super-coaching" className="text-accent font-semibold hover:underline">
            Teach Online
          </Link>
        </p>
      </div>
    </>
  );
}
