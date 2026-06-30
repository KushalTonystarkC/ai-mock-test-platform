import React, { useState } from 'react';
import { ExamType } from '../types';
import { Search, Clock, Users, ChevronRight, Flame } from 'lucide-react';
import { Topbar, StepIndicator } from './Layout';

interface ExamSelectionViewProps {
  onSelectExam: (exam: ExamType) => void;
  onLogout: () => void;
}

const EXAM_META: Record<
  ExamType,
  { tagline: string; duration: string; students: string; color: string }
> = {
  NEET: {
    tagline: '180 Q · 3 hours · PCB',
    duration: '180 min',
    students: '87k',
    color: 'bg-emerald-50 text-emerald-700',
  },
  'JEE Main': {
    tagline: '90 Q · 3 hours · PCM',
    duration: '180 min',
    students: '1.6M',
    color: 'bg-orange-50 text-orange-700',
  },
  CUET: {
    tagline: 'Multi-subject · UG entrance',
    duration: 'Varies',
    students: '58k',
    color: 'bg-violet-50 text-violet-700',
  },
};

export default function ExamSelectionView({ onSelectExam, onLogout }: ExamSelectionViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const exams: ExamType[] = ['NEET', 'JEE Main', 'CUET'];
  const filtered = exams.filter((e) =>
    e.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Topbar title="Dashboard" onLogout={onLogout} />

      <div className="flex-1 max-w-3xl mx-auto w-full px-5 py-8">
        <div className="mb-8 animate-fade-up">
          <StepIndicator steps={['Pick exam', 'Briefing', 'Test', 'Results']} current={0} />
        </div>

        <div className="mb-8 animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <h1 className="text-2xl font-extrabold text-ink mb-1">Hey, ready to grind?</h1>
          <p className="text-ink-muted text-sm">Pick an exam. We'll set up a full mock for you.</p>
        </div>

        <div className="relative mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
            size={17}
          />
          <input
            type="text"
            placeholder="Search exams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#e8e4dc] bg-surface focus:outline-none focus:border-ink text-sm placeholder:text-ink-faint transition-colors"
          />
        </div>

        <div className="space-y-3">
          {filtered.map((exam, i) => {
            const meta = EXAM_META[exam];
            return (
              <button
                key={exam}
                onClick={() => onSelectExam(exam)}
                className="w-full text-left bg-surface border border-[#e8e4dc] hover:border-ink rounded-2xl p-5 transition-all hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] group animate-fade-up"
                style={{ animationDelay: `${0.15 + i * 0.05}s` }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${meta.color}`}>
                        {exam}
                      </span>
                      <span className="text-[11px] text-ink-faint flex items-center gap-1">
                        <Users size={11} />
                        {meta.students} students
                      </span>
                    </div>
                    <h3 className="font-bold text-ink text-base mb-1">{exam} Full Mock</h3>
                    <p className="text-xs text-ink-muted flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {meta.duration}
                      </span>
                      {meta.tagline}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline">
                      Start
                    </span>
                    <div className="w-9 h-9 rounded-full bg-canvas group-hover:bg-ink flex items-center justify-center transition-colors">
                      <ChevronRight
                        size={18}
                        className="text-ink-muted group-hover:text-lime transition-colors"
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 p-4 rounded-xl bg-ink text-white flex items-center gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <Flame size={20} className="text-lime shrink-0" />
          <div>
            <p className="text-sm font-semibold">0-day streak</p>
            <p className="text-xs text-white/60">Complete a mock today to start yours</p>
          </div>
        </div>
      </div>
    </div>
  );
}
