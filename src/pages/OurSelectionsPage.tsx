import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy } from 'lucide-react';
import { PageHero, StatBlock } from '../components/shared/PageSections';

const SELECTIONS = [
  { name: 'Samridhi Talwar', rank: 'AIR 1', exam: 'Delhi Judicial 2024' },
  { name: 'Ashish Tiwari', rank: 'AIR 2', exam: 'SSC CGL 2024' },
  { name: 'Debesh Bairagi', rank: 'AIR 4', exam: 'SSC CGL 2024' },
  { name: 'Rohit Chadhar', rank: 'AIR 1', exam: 'SSC CHSL 2024' },
  { name: 'Mohan Kumar', rank: 'AIR 1', exam: 'SSC JE (ME) 2023' },
  { name: 'Sanket Paul', rank: 'AIR 1', exam: 'SSC JE (CE) 2023' },
  { name: 'Prachi Purohit', rank: 'SELECTED', exam: 'UGC NET 2024' },
  { name: 'Anam Zafar', rank: 'SELECTED', exam: 'UGC NET 2024' },
];

export default function OurSelectionsPage() {
  return (
    <>
      <PageHero
        title="Our Selections"
        subtitle="Proud to have partnered with lakhs of students in securing their dream jobs"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Our Selections' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border border-[#e8e4dc] rounded-2xl bg-surface overflow-hidden mb-10">
          <StatBlock value="53,567" label="Total Selections" />
          <StatBlock value="19,054" label="SSC Selections" />
          <StatBlock value="18,921" label="Banking Selections" />
          <StatBlock value="7,087" label="Railways Selections" />
        </div>

        <h2 className="text-lg font-bold text-ink mb-4">Wall of Fame</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SELECTIONS.map((s) => (
            <div key={s.name} className="bg-surface border border-[#e8e4dc] rounded-2xl p-5 text-center">
              <div className="w-12 h-12 rounded-full bg-lime/30 flex items-center justify-center mx-auto mb-3">
                <Trophy size={20} className="text-ink" />
              </div>
              <h3 className="font-bold text-ink">{s.name}</h3>
              <p className="text-sm text-accent font-semibold mt-1">{s.rank}</p>
              <p className="text-xs text-ink-muted mt-0.5">{s.exam}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/get-started"
            className="inline-flex px-6 py-3 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-colors"
          >
            Start your journey
          </Link>
        </div>
      </div>
    </>
  );
}
