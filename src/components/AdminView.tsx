import React, { useState } from 'react';
import { Question, ExamType } from '../types';
import { Topbar } from './Layout';
import { Sparkles, Database, Plus, Loader2 } from 'lucide-react';
import { mockQuestions } from '../data';
import { PREDEFINED_EXAMS, EXAM_SECTIONS, PREDEFINED_TOPICS } from '../constants';

interface AdminViewProps {
  onLogout: () => void;
}

export default function AdminView({ onLogout }: AdminViewProps) {
  const [exam, setExam] = useState<ExamType>('NEET');
  const [section, setSection] = useState(EXAM_SECTIONS['NEET'][0]);
  const [topic, setTopic] = useState(PREDEFINED_TOPICS[EXAM_SECTIONS['NEET'][0]][0]);
  const [loading, setLoading] = useState(false);
  const [generatedQuestion, setGeneratedQuestion] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [questionsBank, setQuestionsBank] = useState<Question[]>(mockQuestions);

  const filteredQuestions = questionsBank.filter((q) => q.exam === exam);

  const generateQuestion = async () => {
    if (!topic) return;
    setLoading(true);
    setError(null);
    setGeneratedQuestion(null);
    try {
      const response = await fetch('/api/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exam, topic, section }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to generate question.');
      setGeneratedQuestion(data.question);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const addGeneratedQuestion = () => {
    if (!generatedQuestion) return;
    const gq = generatedQuestion as {
      exam?: ExamType;
      section: string;
      topic: string;
      text: string;
      options: string[];
      correctOptionIndex: number;
    };
    const newQuestion: Question = {
      id: `q${Date.now()}`,
      number: questionsBank.length + 1,
      exam: gq.exam || exam,
      section: gq.section,
      topic: gq.topic,
      text: gq.text,
      options: gq.options,
      correctOptionIndex: gq.correctOptionIndex,
    };
    setQuestionsBank([...questionsBank, newQuestion]);
    setGeneratedQuestion(null);
  };

  const selectClass =
    'w-full border border-[#e8e4dc] rounded-xl p-2.5 focus:outline-none focus:border-ink text-sm bg-surface transition-colors';

  return (
    <div className="min-h-screen bg-canvas flex flex-col">
      <Topbar variant="admin" onLogout={onLogout} />

      <div className="flex-1 max-w-6xl mx-auto w-full p-5 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generator */}
        <div className="lg:col-span-1">
          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 sticky top-6">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={20} className="text-accent" />
              <h2 className="font-bold text-ink">Generate question</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5">Exam</label>
                <select
                  value={exam}
                  onChange={(e) => {
                    const newExam = e.target.value as ExamType;
                    setExam(newExam);
                    const newSection = EXAM_SECTIONS[newExam][0];
                    setSection(newSection);
                    setTopic(PREDEFINED_TOPICS[newSection]?.[0] || '');
                  }}
                  className={selectClass}
                >
                  {PREDEFINED_EXAMS.map((e) => (
                    <option key={e} value={e}>{e}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5">Section</label>
                <select
                  value={section}
                  onChange={(e) => {
                    const newSection = e.target.value;
                    setSection(newSection);
                    setTopic(PREDEFINED_TOPICS[newSection]?.[0] || '');
                  }}
                  className={selectClass}
                >
                  {EXAM_SECTIONS[exam].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink-muted mb-1.5">Topic</label>
                <select value={topic} onChange={(e) => setTopic(e.target.value)} className={selectClass}>
                  {(PREDEFINED_TOPICS[section] || []).map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={generateQuestion}
                disabled={loading || !topic}
                className="w-full bg-ink text-lime py-2.5 rounded-xl font-bold text-sm transition-colors disabled:opacity-40 flex items-center justify-center gap-2 hover:bg-ink/90"
              >
                {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
                {loading ? 'Generating…' : 'Generate with AI'}
              </button>
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 text-danger text-sm rounded-xl">{error}</div>
            )}

            {generatedQuestion && (
              <div className="mt-6 p-4 bg-canvas rounded-xl border border-[#e8e4dc]">
                <h3 className="font-bold text-ink text-sm mb-2">Preview</h3>
                <p className="text-sm text-ink-muted mb-3">{String(generatedQuestion.text)}</p>
                <div className="space-y-1.5 mb-4">
                  {(generatedQuestion.options as string[]).map((opt, i) => (
                    <div
                      key={i}
                      className={`p-2 rounded-lg text-xs ${
                        i === generatedQuestion.correctOptionIndex
                          ? 'bg-emerald-50 text-emerald-800 font-medium border border-emerald-200'
                          : 'bg-surface border border-[#eee] text-ink-muted'
                      }`}
                    >
                      {String.fromCharCode(65 + i)}. {opt}
                    </div>
                  ))}
                </div>
                <button
                  onClick={addGeneratedQuestion}
                  className="w-full border-2 border-ink text-ink hover:bg-ink hover:text-lime py-2 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <Plus size={16} /> Add to bank
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Question bank */}
        <div className="lg:col-span-2">
          <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Database size={20} className="text-ink-muted" />
                <h2 className="font-bold text-ink">Question bank</h2>
              </div>
              <span className="text-xs text-ink-faint font-medium">
                {filteredQuestions.length} for {exam}
              </span>
            </div>

            <div className="space-y-3 max-h-[calc(100vh-180px)] overflow-y-auto pr-1">
              {filteredQuestions.map((q, idx) => (
                <div key={q.id} className="border border-[#e8e4dc] rounded-xl p-4 hover:border-ink/20 transition-colors">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="bg-canvas text-ink-muted text-[10px] font-bold px-2 py-0.5 rounded">Q{idx + 1}</span>
                    <span className="bg-canvas text-ink-muted text-[10px] font-bold px-2 py-0.5 rounded">{q.section}</span>
                    {q.topic && (
                      <span className="bg-accent-soft text-accent text-[10px] font-bold px-2 py-0.5 rounded">{q.topic}</span>
                    )}
                  </div>
                  <p className="text-sm text-ink mb-3">{q.text}</p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {q.options.map((opt, i) => (
                      <div
                        key={i}
                        className={`text-xs p-2 rounded-lg ${
                          i === q.correctOptionIndex
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-canvas text-ink-muted'
                        }`}
                      >
                        {String.fromCharCode(65 + i)}. {opt}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
