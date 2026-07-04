import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Settings2, ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHero } from '../components/shared/PageSections';

export default function GetStartedPage() {
  const navigate = useNavigate();
  const { login } = useApp();

  return (
    <>
      <PageHero
        title="Get Started"
        subtitle="Choose how you want to use the platform"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Get Started' }]}
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid sm:grid-cols-2 gap-3">
          <button
            onClick={() => {
              login('Student');
              navigate('/test-series');
            }}
            className="group text-left bg-surface border-2 border-[#e8e4dc] hover:border-ink rounded-2xl p-6 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
          >
            <div className="w-10 h-10 rounded-xl bg-lime/30 flex items-center justify-center mb-4 group-hover:bg-lime/50 transition-colors">
              <GraduationCap size={20} className="text-ink" />
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-bold text-ink text-lg mb-1">I'm a student</h2>
                <p className="text-sm text-ink-muted leading-snug">
                  Take mocks, track weak spots, get AI feedback
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-ink-faint group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
              />
            </div>
          </button>

          <button
            onClick={() => navigate('/admin')}
            className="group text-left bg-surface border-2 border-[#e8e4dc] hover:border-ink rounded-2xl p-6 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
          >
            <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center mb-4 group-hover:bg-accent/10 transition-colors">
              <Settings2 size={20} className="text-accent" />
            </div>
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-bold text-ink text-lg mb-1">I'm an admin</h2>
                <p className="text-sm text-ink-muted leading-snug">
                  Manage question banks, generate with AI
                </p>
              </div>
              <ArrowUpRight
                size={18}
                className="text-ink-faint group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
              />
            </div>
          </button>
        </div>

        <p className="text-center text-xs text-ink-faint mt-8">
          Free to use · No signup needed for now
        </p>
      </div>
    </>
  );
}
