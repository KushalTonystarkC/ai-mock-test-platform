import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Trophy, BarChart3, Globe } from 'lucide-react';
import { PageHero, CTABanner } from '../components/shared/PageSections';

const BENEFITS = [
  { icon: Trophy, title: 'All India Rank', desc: 'Compete with lakhs of aspirants nationwide' },
  { icon: BarChart3, title: 'Latest Exam Patterns', desc: 'Mocks updated as per the newest syllabus' },
  { icon: BarChart3, title: 'In-depth Performance Analysis', desc: 'Strengths, weaknesses, and improvement tips' },
  { icon: Globe, title: 'Multi-lingual Mock Tests', desc: 'English, Hindi, and 8+ regional languages' },
];

const PLANS = [
  { name: 'Pass — 1 Month', price: '₹199', features: ['Unlimited mocks', 'All India rank', 'Performance analysis'] },
  { name: 'Pass — 6 Months', price: '₹599', features: ['Everything in 1 Month', 'PYQ access', 'Sectional tests'], popular: true },
  { name: 'Pass — 12 Months', price: '₹999', features: ['Everything in 6 Months', 'Live test access', 'Priority support'] },
];

export default function PassPage() {
  return (
    <>
      <PageHero
        title="Pass"
        subtitle="Unlimited access to the most relevant mock tests for 670+ exams"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Pass' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {BENEFITS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-surface border border-[#e8e4dc] rounded-2xl p-5 text-center">
              <Icon size={24} className="mx-auto text-accent mb-3" />
              <h3 className="font-bold text-ink text-sm mb-1">{title}</h3>
              <p className="text-xs text-ink-muted">{desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`bg-surface border rounded-2xl p-6 ${
                plan.popular ? 'border-ink ring-2 ring-ink' : 'border-[#e8e4dc]'
              }`}
            >
              {plan.popular && (
                <span className="text-[10px] font-bold text-lime bg-ink px-2 py-0.5 rounded-md uppercase mb-3 inline-block">
                  Most Popular
                </span>
              )}
              <h3 className="font-bold text-ink mb-1">{plan.name}</h3>
              <p className="text-2xl font-extrabold text-ink mb-4">{plan.price}</p>
              <ul className="space-y-2 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink-muted">
                    <Check size={14} className="text-success shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/get-started"
                className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                  plan.popular
                    ? 'bg-ink text-lime hover:opacity-90'
                    : 'border border-ink text-ink hover:bg-ink hover:text-lime'
                }`}
              >
                Get Pass
              </Link>
            </div>
          ))}
        </div>

        <CTABanner
          title="670+ exams · One Pass"
          subtitle="SSC, Banking, Railways, Teaching, Defence, State Govt & more"
          ctaLabel="Explore Test Series"
          ctaPath="/test-series"
        />
      </div>
    </>
  );
}
