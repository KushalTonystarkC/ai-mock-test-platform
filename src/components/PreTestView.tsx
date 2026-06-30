import React, { useState } from 'react';
import { ExamType } from '../types';
import { Topbar, StepIndicator } from './Layout';
import { Clock, Target, CheckCircle2 } from 'lucide-react';

interface PreTestViewProps {
  exam: ExamType;
  onStart: () => void;
  onCancel: () => void;
}

const EXAM_CONFIG: Record<ExamType, { questions: number; duration: number; marks: number; marking: string }> = {
  NEET: { questions: 180, duration: 180, marks: 720, marking: '+4 correct · −1 wrong · 0 skipped' },
  'JEE Main': { questions: 90, duration: 180, marks: 300, marking: '+4 correct · −1 wrong · 0 skipped' },
  CUET: { questions: 125, duration: 120, marks: 500, marking: 'Varies by section' },
};

export default function PreTestView({ exam, onStart, onCancel }: PreTestViewProps) {
  const [agreed, setAgreed] = useState(false);
  const config = EXAM_CONFIG[exam];

  const rules = [
    'Timer starts as soon as you begin — no pausing the clock.',
    'Use Save & Next to lock your answer before moving on.',
    'Mark for Review lets you revisit questions later.',
    'Only saved answers count toward your final score.',
    'You can jump between sections anytime via the palette.',
  ];

  const paletteLegend = [
    { cls: 'status-NOT_VISITED', label: 'Not visited' },
    { cls: 'status-NOT_ANSWERED', label: 'Not answered' },
    { cls: 'status-ANSWERED', label: 'Answered' },
    { cls: 'status-MARKED', label: 'Marked for review' },
  ];

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Topbar title="Pre-test briefing" onGoHome={onCancel} />

      <div className="flex-1 max-w-2xl mx-auto w-full px-5 py-8">
        <div className="mb-8">
          <StepIndicator steps={['Pick exam', 'Briefing', 'Test', 'Results']} current={1} />
        </div>

        <div className="animate-fade-up">
          <p className="text-accent text-sm font-semibold mb-1">{exam}</p>
          <h1 className="text-2xl font-extrabold text-ink mb-6">Full Mock Test 1</h1>

          <div className="grid grid-cols-3 gap-3 mb-8">
            {[
              { icon: Target, label: 'Questions', value: config.questions },
              { icon: Clock, label: 'Duration', value: `${config.duration} min` },
              { icon: CheckCircle2, label: 'Max marks', value: config.marks },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-surface border border-[#e8e4dc] rounded-xl p-4 text-center">
                <Icon size={18} className="text-ink-muted mx-auto mb-2" />
                <p className="text-lg font-bold text-ink">{value}</p>
                <p className="text-[11px] text-ink-faint font-medium">{label}</p>
              </div>
            ))}
          </div>

          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 mb-6">
            <h2 className="font-bold text-ink text-sm mb-4">How it works</h2>
            <ul className="space-y-2.5">
              {rules.map((rule, i) => (
                <li key={i} className="flex gap-3 text-sm text-ink-muted">
                  <span className="text-ink-faint font-bold text-xs mt-0.5 w-4 shrink-0">{i + 1}.</span>
                  {rule}
                </li>
              ))}
            </ul>
            <p className="text-xs text-ink-faint mt-4 pt-4 border-t border-[#f0ece4]">
              Marking: {config.marking}
            </p>
          </div>

          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 mb-6">
            <h2 className="font-bold text-ink text-sm mb-4">Question palette</h2>
            <div className="grid grid-cols-2 gap-3">
              {paletteLegend.map(({ cls, label }) => (
                <div key={cls} className="flex items-center gap-2.5 text-xs text-ink-muted">
                  <div className={`palette-btn ${cls} !w-7 !h-7 !text-[10px] !cursor-default`}>1</div>
                  {label}
                </div>
              ))}
            </div>
          </div>

          <label className="flex items-start gap-3 bg-accent-soft border border-accent/20 rounded-xl p-4 cursor-pointer mb-8">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-accent rounded"
            />
            <div>
              <p className="text-sm font-semibold text-ink">I'm ready</p>
              <p className="text-xs text-ink-muted mt-0.5">
                I've read the rules and I'm good to go.
              </p>
            </div>
          </label>
        </div>
      </div>

      <footer className="sticky bottom-0 bg-surface/90 backdrop-blur-sm border-t border-[#e8e4dc] px-5 py-4">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={onCancel}
            className="text-sm font-medium text-ink-muted hover:text-ink transition-colors"
          >
            ← Back to exams
          </button>
          <button
            onClick={onStart}
            disabled={!agreed}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              agreed
                ? 'bg-ink text-lime hover:bg-ink/90'
                : 'bg-canvas-warm text-ink-faint cursor-not-allowed'
            }`}
          >
            Start test
          </button>
        </div>
      </footer>
    </div>
  );
}
