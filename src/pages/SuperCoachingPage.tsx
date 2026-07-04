import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Video, FileText, MessageCircle, Target, Users } from 'lucide-react';
import { PageHero, CTABanner } from '../components/shared/PageSections';

const FEATURES = [
  { icon: BookOpen, title: 'Courses by Super Teachers', desc: 'Structured courses for every major exam' },
  { icon: Video, title: 'Daily Live Classes', desc: 'Learn from experts in real time' },
  { icon: FileText, title: 'Complete Study Material', desc: 'Notes, PDFs, and revision sheets' },
  { icon: Target, title: 'Practice Questions', desc: 'Topic-wise and sectional practice' },
  { icon: MessageCircle, title: 'Quick Doubt Resolution', desc: 'Get doubts cleared by experts' },
  { icon: Users, title: '50,000+ Mock Tests', desc: 'Full tests, sectional, and live tests' },
];

const COURSES = [
  { name: 'SSC CGL 2026: Final Selection Live Batch', classes: '325 Live Classes', lang: 'Hinglish' },
  { name: 'RRB Group D अभियान 2.0 Live Course', classes: '200 Live Classes', lang: 'Hinglish' },
  { name: 'UPSC PrepLab Foundation Batch', classes: 'Integrated NCERT', lang: 'English' },
  { name: 'UGC NET Paper 1 Super Access', classes: 'Complete Paper 1', lang: 'Hinglish' },
];

export default function SuperCoachingPage() {
  return (
    <>
      <PageHero
        title="SuperCoaching"
        subtitle="Crack any government exam with India's Super Teachers"
        badge="Live"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'SuperCoaching' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-surface border border-[#e8e4dc] rounded-2xl p-5">
              <div className="w-10 h-10 rounded-xl bg-lime/30 flex items-center justify-center mb-3">
                <Icon size={20} className="text-ink" />
              </div>
              <h3 className="font-bold text-ink mb-1">{title}</h3>
              <p className="text-sm text-ink-muted">{desc}</p>
            </div>
          ))}
        </div>

        <h2 className="text-lg font-bold text-ink mb-4">Top Live Courses</h2>
        <div className="space-y-3 mb-10">
          {COURSES.map((course) => (
            <Link
              key={course.name}
              to="/live-classes"
              className="flex items-center justify-between bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-5 transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold text-accent uppercase">Live Class</span>
                <h3 className="font-bold text-ink mt-1">{course.name}</h3>
                <p className="text-xs text-ink-muted">{course.classes} · {course.lang}</p>
              </div>
              <span className="text-sm font-semibold text-accent shrink-0">Enroll →</span>
            </Link>
          ))}
        </div>

        <CTABanner
          title="Start your SuperCoaching journey"
          subtitle="Courses, live classes, study material, and unlimited mock tests"
          ctaLabel="Get Started"
          ctaPath="/get-started"
        />
      </div>
    </>
  );
}
