import React from 'react';
import { Link } from 'react-router-dom';
import { Book } from 'lucide-react';
import { EXAM_CATEGORIES } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

const BOOK_CATEGORIES = [
  { name: 'Railway Books', slug: 'railways' },
  { name: 'Banking Books', slug: 'banking' },
  { name: 'UPSC Books', slug: 'civil-services' },
  { name: 'SSC GD Books', slug: 'ssc' },
  { name: 'AE/JE Books', slug: 'engineering' },
];

export default function BooksPage() {
  return (
    <>
      <PageHero
        title="Books"
        subtitle="Curated books for government exam preparation"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Books' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={3}>
          {BOOK_CATEGORIES.map((book) => {
            const cat = EXAM_CATEGORIES.find((c) => c.slug === book.slug);
            return (
              <ContentCard
                key={book.slug}
                title={book.name}
                description={cat?.description ?? 'Exam preparation books'}
                meta="Shop now"
                to={`/exams/${book.slug}`}
              />
            );
          })}
        </CardGrid>
        <div className="mt-8 text-center p-8 bg-canvas rounded-2xl border border-[#e8e4dc]">
          <Book size={32} className="mx-auto text-ink-faint mb-3" />
          <p className="text-ink-muted text-sm">Physical books available for major exams. Digital study notes included with Pass.</p>
          <Link to="/pass" className="inline-block mt-4 text-sm font-semibold text-accent hover:underline">
            Get Pass for digital access →
          </Link>
        </div>
      </div>
    </>
  );
}
