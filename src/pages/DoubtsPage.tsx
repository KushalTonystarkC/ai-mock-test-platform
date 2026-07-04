import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Send } from 'lucide-react';
import { PageHero } from '../components/shared/PageSections';

export default function DoubtsPage() {
  const [question, setQuestion] = useState('');

  return (
    <>
      <PageHero
        title="Doubts"
        subtitle="Get your doubts resolved by expert teachers"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Doubts' }]}
      />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="bg-surface border border-[#e8e4dc] rounded-2xl p-6 mb-6">
          <label className="block text-sm font-medium text-ink mb-2">Ask a doubt</label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question here..."
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink resize-none mb-4"
          />
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-colors">
            <Send size={14} />
            Submit Doubt
          </button>
        </div>

        <div className="space-y-4">
          <h2 className="font-bold text-ink">Recent doubts</h2>
          {[
            { q: 'How to solve quadratic equations quickly for SSC CGL?', answers: 3 },
            { q: 'Best strategy for RRB Group D General Science?', answers: 5 },
            { q: 'Difference between IBPS PO and SBI PO syllabus?', answers: 2 },
          ].map((doubt, i) => (
            <div key={i} className="bg-surface border border-[#e8e4dc] rounded-xl p-4">
              <div className="flex items-start gap-3">
                <MessageCircle size={18} className="text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-ink text-sm">{doubt.q}</p>
                  <p className="text-xs text-ink-faint mt-1">{doubt.answers} expert answers</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-ink-muted mt-8">
          Unlimited doubts with{' '}
          <Link to="/super-coaching" className="text-accent font-semibold hover:underline">
            SuperCoaching
          </Link>
        </p>
      </div>
    </>
  );
}
