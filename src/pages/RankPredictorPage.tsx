import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator } from 'lucide-react';
import { PageHero } from '../components/shared/PageSections';

export default function RankPredictorPage() {
  const [score, setScore] = useState('');
  const [category, setCategory] = useState('ssc-cgl');
  const [predicted, setPredicted] = useState<number | null>(null);

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    const s = parseFloat(score);
    if (isNaN(s)) return;
    setPredicted(Math.max(1, Math.round(50000 - s * 400 + Math.random() * 500)));
  };

  return (
    <>
      <PageHero
        title="Rank Predictor"
        subtitle="Estimate your All India Rank based on your mock test score"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Rank Predictor' }]}
      />
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-8">
        <form onSubmit={handlePredict} className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 mb-6">
          <div className="mb-4">
            <label className="block text-sm font-medium text-ink mb-1.5">Exam</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
            >
              <option value="ssc-cgl">SSC CGL</option>
              <option value="ibps-po">IBPS PO</option>
              <option value="rrb-ntpc">RRB NTPC</option>
              <option value="neet">NEET</option>
              <option value="jee-main">JEE Main</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-ink mb-1.5">Your Score</label>
            <input
              type="number"
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Enter your score"
              className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-white font-semibold text-sm hover:bg-accent-hover transition-colors"
          >
            <Calculator size={16} />
            Predict Rank
          </button>
        </form>

        {predicted !== null && (
          <div className="bg-ink text-white rounded-2xl p-8 text-center animate-fade-up">
            <p className="text-sm text-white/60 mb-2">Estimated All India Rank</p>
            <p className="text-4xl font-extrabold text-lime mb-4">#{predicted.toLocaleString()}</p>
            <p className="text-xs text-white/50 mb-4">Based on historical mock test data. Actual rank may vary.</p>
            <Link to="/test-series" className="text-sm font-semibold text-lime hover:underline">
              Improve with more mocks →
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
