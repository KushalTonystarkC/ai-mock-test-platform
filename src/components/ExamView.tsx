import React, { useState, useEffect } from 'react';
import { Question, QuestionStatus, TestSubmission } from '../types';
import { User, AlertTriangle } from 'lucide-react';

interface ExamViewProps {
  questions: Question[];
  examName?: string;
  onSubmit: (submission: TestSubmission) => void;
}

function StatusBadge({ status, label, count }: { status: string, label: string, count: number }) {
  return (
    <div className="flex items-center gap-2 text-[11px] font-medium text-gray-600">
      <div className={`palette-btn status-${status} !w-6 !h-6 !m-0 !cursor-default !text-[11px]`}>{count}</div>
      <span>{label}</span>
    </div>
  );
}

export default function ExamView({ questions, examName, onSubmit }: ExamViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [statuses, setStatuses] = useState<Record<string, QuestionStatus>>({});
  const [timeLeft, setTimeLeft] = useState(180 * 60);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (isPaused || showSubmitModal) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, [isPaused, showSubmitModal]);

  useEffect(() => {
    if (currentQuestion && !statuses[currentQuestion.id]) {
      setStatuses(prev => ({...prev, [currentQuestion.id]: 'NOT_ANSWERED'}));
    }
  }, [currentIndex, currentQuestion, statuses]);

  const handleNext = (nextIndex: number) => {
    if (nextIndex < questions.length) {
      setCurrentIndex(nextIndex);
    } else {
      // Find next section or submit?
      // In NTA, it just stays on last question usually.
    }
  };

  const handleSaveAndNext = () => {
    const hasAnswer = answers[currentQuestion.id] !== undefined;
    setStatuses(prev => ({...prev, [currentQuestion.id]: hasAnswer ? 'ANSWERED' : 'NOT_ANSWERED'}));
    handleNext(currentIndex + 1);
  };

  const handleMarkAndNext = () => {
    const hasAnswer = answers[currentQuestion.id] !== undefined;
    setStatuses(prev => ({...prev, [currentQuestion.id]: hasAnswer ? 'ANSWERED_AND_MARKED' : 'MARKED'}));
    handleNext(currentIndex + 1);
  };

  const handleClearResponse = () => {
    setAnswers(prev => {
      const newAns = {...prev};
      delete newAns[currentQuestion.id];
      return newAns;
    });
    setStatuses(prev => ({...prev, [currentQuestion.id]: 'NOT_ANSWERED'}));
  };

  const formatTime = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h.toString().padStart(2, '0')} : ${m.toString().padStart(2, '0')} : ${s.toString().padStart(2, '0')}`;
  };

  const stats = {
    ANSWERED: 0,
    MARKED: 0,
    NOT_VISITED: 0,
    ANSWERED_AND_MARKED: 0,
    NOT_ANSWERED: 0
  };

  questions.forEach(q => {
    const st = statuses[q.id] || 'NOT_VISITED';
    stats[st]++;
  });

  const sectionStats = Array.from(new Set(questions.map(q => q.section))).map(sec => {
    const secQuestions = questions.filter(q => q.section === sec);
    const total = secQuestions.length;
    let answered = 0;
    let notAnswered = 0;
    let marked = 0;
    let notVisited = 0;

    secQuestions.forEach(q => {
      const st = statuses[q.id] || 'NOT_VISITED';
      if (st === 'ANSWERED' || st === 'ANSWERED_AND_MARKED') answered++;
      if (st === 'NOT_ANSWERED') notAnswered++;
      if (st === 'MARKED' || st === 'ANSWERED_AND_MARKED') marked++;
      if (st === 'NOT_VISITED') notVisited++;
    });

    return { section: sec, total, answered, notAnswered, marked, notVisited };
  });

  const activeSectionQuestions = questions.filter(q => q?.section === currentQuestion?.section);

  const handleSubmit = () => {
    onSubmit({
      answers,
      statuses,
      timeTaken: 180 * 60 - timeLeft
    });
  };

  if (!currentQuestion) {
    return (
      <div className="flex flex-col h-screen bg-canvas items-center justify-center">
        <div className="bg-surface p-8 rounded-2xl text-center max-w-md border border-[#e8e4dc]">
          <AlertTriangle size={40} className="text-accent mx-auto mb-4" />
          <h2 className="text-xl font-bold text-ink mb-2">No questions yet</h2>
          <p className="text-ink-muted text-sm">This exam doesn't have mock questions loaded. Ask your admin to add some.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#eef0eb] relative">
      {/* Topbar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-surface border-b border-[#ddd] shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-ink rounded-lg flex items-center justify-center">
            <span className="text-lime text-xs font-black">P</span>
          </div>
          <span className="font-bold text-ink text-sm">prepbest</span>
          <span className="text-ink-muted text-xs ml-3 border-l border-[#ddd] pl-3 hidden sm:inline">
            {examName ?? currentQuestion.exam} · Full Mock 1
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-ink-muted">Time</span>
            <div className={`px-2.5 py-1 rounded-lg text-sm font-mono font-bold tabular-nums ${
              timeLeft < 600 ? 'bg-red-50 text-danger' : 'bg-canvas text-ink'
            }`}>
              {formatTime(timeLeft)}
            </div>
          </div>
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="border border-[#ddd] text-ink-muted hover:text-ink hover:border-ink px-3 py-1 rounded-lg text-xs font-medium transition-colors"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>

      {/* Sections Bar */}
      <div className="flex bg-surface border-b border-[#ddd] text-sm shrink-0 overflow-x-auto">
        <div className="px-4 py-2 text-ink-faint uppercase font-bold text-[10px] flex items-center border-r border-[#eee] shrink-0">
          Sections
        </div>
        {['Physics', 'Chemistry', 'Biology', 'Mathematics', 'General Test'].filter(sec =>
          questions.some(q => q.section === sec)
        ).map(sec => (
          <button
            key={sec}
            onClick={() => {
              const idx = questions.findIndex(q => q.section === sec);
              if (idx !== -1) setCurrentIndex(idx);
            }}
            className={`px-6 py-2 font-semibold text-xs border-r border-[#eee] transition-colors shrink-0 ${
              currentQuestion.section === sec
                ? 'bg-ink text-lime'
                : 'hover:bg-canvas text-ink-muted'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden relative">
        {isPaused && (
          <div className="absolute inset-0 bg-surface/95 z-20 flex flex-col items-center justify-center backdrop-blur-sm">
            <h2 className="text-xl font-bold text-ink mb-2">Paused</h2>
            <p className="text-ink-muted text-sm mb-5">Take a breather. Timer's frozen.</p>
            <button onClick={() => setIsPaused(false)} className="bg-ink text-lime px-8 py-2.5 rounded-xl text-sm font-bold hover:bg-ink/90">
              Resume
            </button>
          </div>
        )}
        
        {/* Left Area (Question) */}
        <div className="flex-1 flex flex-col bg-surface">
          <div className="flex items-center justify-between px-6 py-2.5 border-b border-[#eee] shrink-0">
            <h3 className="font-bold text-ink text-sm">Q. {currentQuestion.number}</h3>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex gap-1 font-bold">
                <span className="text-white bg-success px-1.5 py-0.5 rounded">+4</span>
                <span className="text-white bg-danger px-1.5 py-0.5 rounded">−1</span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 md:p-8 text-ink">
            <div className="whitespace-pre-line mb-8 text-[15px] leading-relaxed">
              {currentQuestion.text}
            </div>
            <div className="space-y-3">
              {currentQuestion.options.map((opt, i) => (
                <label
                  key={i}
                  className={`flex items-center gap-3 cursor-pointer group p-3 rounded-xl border transition-all ${
                    answers[currentQuestion.id] === i
                      ? 'border-ink bg-canvas'
                      : 'border-transparent hover:border-[#e8e4dc] hover:bg-canvas/50'
                  }`}
                >
                  <div className="relative flex items-center justify-center shrink-0">
                    <input
                      type="radio"
                      name={`q-${currentQuestion.id}`}
                      checked={answers[currentQuestion.id] === i}
                      onChange={() => setAnswers(prev => ({ ...prev, [currentQuestion.id]: i }))}
                      className="peer sr-only"
                    />
                    <div className="w-5 h-5 rounded-full border-2 border-[#ccc] peer-checked:border-ink peer-checked:bg-ink flex items-center justify-center transition-colors">
                      <div className="w-2 h-2 rounded-full bg-lime opacity-0 peer-checked:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-canvas border-t border-[#ddd] p-3 px-6 flex justify-between items-center shrink-0">
            <div className="flex gap-2">
              <button onClick={handleMarkAndNext} className="bg-surface border border-[#ddd] text-ink-muted px-3 py-2 rounded-lg text-xs font-semibold hover:border-ink hover:text-ink transition-colors">
                Mark & Next
              </button>
              <button onClick={handleClearResponse} className="bg-surface border border-[#ddd] text-ink-muted px-3 py-2 rounded-lg text-xs font-semibold hover:border-ink hover:text-ink transition-colors">
                Clear
              </button>
            </div>
            <button onClick={handleSaveAndNext} className="bg-ink text-lime px-6 py-2 rounded-lg text-xs font-bold hover:bg-ink/90 transition-colors">
              Save & Next
            </button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-[300px] md:w-[320px] bg-[#e4e8e2] flex flex-col border-l border-[#ccc] shrink-0">
          <div className="p-3 bg-[#eef0eb] flex items-center gap-2.5 border-b border-[#ccc]">
            <div className="w-8 h-8 bg-ink rounded-full flex items-center justify-center">
              <User size={16} className="text-lime" />
            </div>
            <span className="font-bold text-ink text-sm">You</span>
          </div>

          <div className="p-3 grid grid-cols-2 gap-y-2 gap-x-2 border-b border-[#ccc] bg-[#eef0eb]">
            <StatusBadge status="ANSWERED" label="Answered" count={stats.ANSWERED + stats.ANSWERED_AND_MARKED} />
            <StatusBadge status="NOT_ANSWERED" label="Unanswered" count={stats.NOT_ANSWERED} />
            <StatusBadge status="MARKED" label="Marked" count={stats.MARKED + stats.ANSWERED_AND_MARKED} />
            <StatusBadge status="NOT_VISITED" label="Not visited" count={stats.NOT_VISITED} />
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            <div className="px-4 py-2 bg-[#d5dbd0] text-xs font-bold text-ink">
              {currentQuestion.section}
            </div>
            <div className="flex-1 overflow-y-auto p-4 content-start">
              <div className="flex flex-wrap gap-[6px]">
                {activeSectionQuestions.map(q => {
                  const st = statuses[q.id] || 'NOT_VISITED';
                  return (
                    <button 
                      key={q.id}
                      onClick={() => {
                        const idx = questions.findIndex(x => x.id === q.id);
                        setCurrentIndex(idx);
                      }}
                      className={`palette-btn status-${st}`}
                    >
                      {q.number}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="p-3 flex flex-col gap-2 border-t border-[#ccc]">
            <button onClick={() => setShowSubmitModal(true)} className="w-full bg-ink text-lime py-2.5 rounded-lg text-sm font-bold hover:bg-ink/90 transition-colors">
              Submit test
            </button>
          </div>

        </div>
      </div>

      {/* Submit Modal overlay */}
      {showSubmitModal && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-sm p-4">
          <div className="bg-surface rounded-2xl w-full max-w-[640px] flex flex-col overflow-hidden border border-[#e8e4dc]">
            <div className="py-4 px-6 border-b border-[#eee]">
              <h3 className="font-bold text-ink">Submit your test?</h3>
              <p className="text-xs text-ink-muted mt-1">Review your attempt summary before confirming.</p>
            </div>
            <div className="p-4 overflow-x-auto">
              <table className="w-full text-center text-sm">
                <thead>
                  <tr className="text-xs text-ink-muted">
                    <th className="py-2 px-2 font-semibold">Section</th>
                    <th className="py-2 px-2 font-semibold">Total</th>
                    <th className="py-2 px-2 font-semibold">Done</th>
                    <th className="py-2 px-2 font-semibold">Skipped</th>
                    <th className="py-2 px-2 font-semibold">Marked</th>
                  </tr>
                </thead>
                <tbody>
                  {sectionStats.map((stat, i) => (
                    <tr key={i} className="border-t border-[#f0ece4]">
                      <td className="py-3 px-2 font-medium text-ink">{stat.section}</td>
                      <td className="py-3 px-2 text-ink-muted">{stat.total}</td>
                      <td className="py-3 px-2 font-bold text-success">{stat.answered}</td>
                      <td className="py-3 px-2 text-danger">{stat.notAnswered + stat.notVisited}</td>
                      <td className="py-3 px-2 text-marked">{stat.marked}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex justify-end gap-2 p-4 border-t border-[#eee]">
              <button onClick={() => setShowSubmitModal(false)} className="px-5 py-2 rounded-lg text-sm font-medium text-ink-muted hover:text-ink transition-colors">
                Keep going
              </button>
              <button onClick={handleSubmit} className="bg-ink text-lime px-5 py-2 rounded-lg text-sm font-bold hover:bg-ink/90">
                Submit
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
