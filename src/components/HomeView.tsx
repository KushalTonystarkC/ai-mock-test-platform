import React from 'react';
import { GraduationCap, Settings2, ArrowUpRight } from 'lucide-react';
import { Role } from '../types';
import { Logo } from './Layout';

interface HomeViewProps {
  onSelectRole: (role: Role) => void;
}

export default function HomeView({ onSelectRole }: HomeViewProps) {
  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <nav className="px-6 py-5 flex items-center justify-between max-w-5xl mx-auto w-full">
        <Logo />
        <span className="text-xs font-medium text-ink-faint bg-canvas-warm px-3 py-1 rounded-full">
          NEET · JEE · CUET
        </span>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center px-6 pb-16">
        <div className="max-w-2xl w-full animate-fade-up">
          <p className="text-accent font-semibold text-sm mb-3 tracking-wide uppercase">
            Mock tests, real results
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-ink leading-[1.1] mb-4">
            Study smarter.
            <br />
            <span className="text-ink-muted">Not harder.</span>
          </h1>
          <p className="text-ink-muted text-lg mb-10 max-w-md leading-relaxed">
            Full-length mocks with AI breakdowns after every attempt. Built for students who actually want to improve.
          </p>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={() => onSelectRole('STUDENT')}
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
              onClick={() => onSelectRole('ADMIN')}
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
      </main>
    </div>
  );
}
