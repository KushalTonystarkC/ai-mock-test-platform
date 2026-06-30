import React, { useState, useEffect } from 'react';
import { Question, TestSubmission } from '../types';
import { Topbar, StepIndicator } from './Layout';
import { Trophy, Target, Clock, Sparkles, Loader2, AlertCircle, BookOpen } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Markdown from 'react-markdown';

interface ReviewViewProps {
  questions: Question[];
  submission: TestSubmission;
  examName?: string;
  onGoHome: () => void;
}

export default function ReviewView({ questions, submission, examName, onGoHome }: ReviewViewProps) {
  let score = 0;
  let attempted = 0;
  let correct = 0;

  const [aiAnalysis, setAiAnalysis] = useState('');
  const [loadingAi, setLoadingAi] = useState(true);
  const [aiError, setAiError] = useState<string | null>(null);
  const [studyPlan, setStudyPlan] = useState('');
  const [loadingStudyPlan, setLoadingStudyPlan] = useState(false);
  const [studyPlanError, setStudyPlanError] = useState<string | null>(null);
  const [showStudyPlan, setShowStudyPlan] = useState(false);

  const sections = Array.from(new Set(questions.map((q) => q.section)));
  const secStats: Record<string, { score: number; attempted: number; total: number; maxScore: number; correct: number; incorrect: number }> = {};
  sections.forEach((sec) => {
    const total = questions.filter((q) => q.section === sec).length;
    secStats[sec] = { score: 0, attempted: 0, total, maxScore: total * 4, correct: 0, incorrect: 0 };
  });

  const topicStats: Record<string, { attempted: number; correct: number }> = {};

  const resultsSummary = questions.map((q) => {
    if (q.topic && !topicStats[q.topic]) {
      topicStats[q.topic] = { attempted: 0, correct: 0 };
    }
    const ans = submission.answers[q.id];
    let status = 'unattempted';
    if (ans !== undefined) {
      status = ans === q.correctOptionIndex ? 'correct' : 'incorrect';
      attempted++;
      secStats[q.section].attempted++;
      if (q.topic) topicStats[q.topic].attempted++;

      if (status === 'correct') {
        score += 4;
        correct++;
        secStats[q.section].score += 4;
        secStats[q.section].correct++;
        if (q.topic) topicStats[q.topic].correct++;
      } else {
        score -= 1;
        secStats[q.section].score -= 1;
        secStats[q.section].incorrect++;
      }
    }
    return {
      question: q.text,
      userAnswer: ans !== undefined ? q.options[ans] : null,
      correctAnswer: q.options[q.correctOptionIndex],
      status,
    };
  });

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ results: resultsSummary }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to analyze results.');
        setAiAnalysis(data.analysis);
      } catch (err: unknown) {
        setAiError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoadingAi(false);
      }
    };
    fetchAnalysis();
  }, []);

  const generateStudyPlan = async () => {
    setShowStudyPlan(true);
    setLoadingStudyPlan(true);
    setStudyPlanError(null);
    try {
      const incorrectAnswers = resultsSummary.filter((r) => r.status === 'incorrect');
      const response = await fetch('/api/study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ incorrectAnswers }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate study plan.');
      setStudyPlan(data.studyPlan);
    } catch (err: unknown) {
      setStudyPlanError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoadingStudyPlan(false);
    }
  };

  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
  const maxScore = questions.length * 4;
  const timeStr = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}s`;
  };

  const topicAccuracyData = Object.entries(topicStats)
    .map(([topic, stats]) => ({
      name: topic.length > 14 ? topic.slice(0, 14) + '…' : topic,
      Accuracy: stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0,
    }))
    .sort((a, b) => a.Accuracy - b.Accuracy)
    .slice(0, 8);

  const weakTopics = Object.entries(topicStats)
    .filter(([, s]) => s.attempted > 0 && s.correct / s.attempted < 0.5)
    .map(([topic, s]) => ({
      topic,
      accuracy: Math.round((s.correct / s.attempted) * 100),
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 5);

  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <Topbar title="Results" onGoHome={onGoHome} />

      <div className="max-w-3xl mx-auto w-full px-5 py-8">
        <div className="mb-8">
          <StepIndicator steps={['Pick exam', 'Briefing', 'Test', 'Results']} current={3} />
        </div>

        {/* Score hero */}
        <div className="bg-ink text-white rounded-2xl p-8 mb-6 animate-fade-up">
          <p className="text-white/60 text-sm font-medium mb-1">{examName ?? 'Mock test'} · Full Mock 1</p>
          <div className="flex items-end gap-3 mb-6">
            <span className="text-5xl font-extrabold tabular-nums">{score}</span>
            <span className="text-white/50 text-lg mb-1.5">/ {maxScore}</span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Target, label: 'Accuracy', value: `${accuracy}%` },
              { icon: BookOpen, label: 'Attempted', value: `${attempted}/${questions.length}` },
              { icon: Clock, label: 'Time', value: timeStr(submission.timeTaken) },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <Icon size={16} className="text-lime mb-1" />
                <p className="font-bold text-sm">{value}</p>
                <p className="text-white/50 text-xs">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section breakdown */}
        <div className="bg-surface border border-[#e8e4dc] rounded-2xl overflow-hidden mb-6 animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <div className="px-5 py-4 border-b border-[#f0ece4]">
            <h2 className="font-bold text-ink text-sm">Section breakdown</h2>
          </div>
          <div className="divide-y divide-[#f0ece4]">
            {sections.map((sec) => {
              const s = secStats[sec];
              const acc = s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
              return (
                <div key={sec} className="px-5 py-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm text-ink">{sec}</p>
                    <p className="text-xs text-ink-faint">{s.attempted}/{s.total} attempted</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm text-ink">{s.score} pts</p>
                    <p className="text-xs text-ink-muted">{acc}% accuracy</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Topic chart */}
        {topicAccuracyData.length > 0 && (
          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-5 mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <h2 className="font-bold text-ink text-sm mb-4">Topic accuracy</h2>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topicAccuracyData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0ece4" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#949494' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#949494' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip formatter={(v) => [`${v}%`, 'Accuracy']} />
                  <Bar dataKey="Accuracy" fill="#141414" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Weak topics */}
        {weakTopics.length > 0 && (
          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-5 mb-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={16} className="text-accent" />
              <h2 className="font-bold text-ink text-sm">Needs work</h2>
            </div>
            <div className="space-y-3">
              {weakTopics.map(({ topic, accuracy: acc }) => (
                <div key={topic}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-ink">{topic}</span>
                    <span className="text-ink-faint">{acc}%</span>
                  </div>
                  <div className="h-1.5 bg-canvas rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${acc}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Analysis */}
        <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles size={18} className="text-accent" />
            <h2 className="font-bold text-ink text-sm">What went wrong (and how to fix it)</h2>
          </div>
          {loadingAi ? (
            <div className="flex items-center gap-3 py-8 justify-center text-ink-faint">
              <Loader2 size={20} className="animate-spin" />
              <p className="text-sm">Analyzing your attempt…</p>
            </div>
          ) : aiError ? (
            <div className="flex items-center gap-2 p-3 bg-red-50 text-danger rounded-xl text-sm">
              <AlertCircle size={16} />
              {aiError}
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-ink-muted">
              <Markdown>{aiAnalysis}</Markdown>
            </div>
          )}
        </div>

        {/* Study plan */}
        <div className="mb-10 animate-fade-up" style={{ animationDelay: '0.25s' }}>
          {!showStudyPlan ? (
            <button
              onClick={generateStudyPlan}
              className="w-full bg-accent-soft border border-accent/20 text-accent hover:bg-accent/10 py-3.5 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2"
            >
              <BookOpen size={16} />
              Get a personalized study plan
            </button>
          ) : (
            <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6">
              <h2 className="font-bold text-ink text-sm mb-4">Your study plan</h2>
              {loadingStudyPlan ? (
                <div className="flex items-center gap-3 py-6 justify-center text-ink-faint">
                  <Loader2 size={20} className="animate-spin" />
                  <p className="text-sm">Building your plan…</p>
                </div>
              ) : studyPlanError ? (
                <div className="flex items-center gap-2 p-3 bg-red-50 text-danger rounded-xl text-sm">
                  <AlertCircle size={16} />
                  {studyPlanError}
                </div>
              ) : (
                <div className="prose prose-sm max-w-none text-ink-muted">
                  <Markdown>{studyPlan}</Markdown>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={onGoHome}
          className="w-full bg-ink text-lime py-3 rounded-xl text-sm font-bold hover:bg-ink/90 transition-colors mb-8"
        >
          Back to dashboard
        </button>
      </div>
    </div>
  );
}
