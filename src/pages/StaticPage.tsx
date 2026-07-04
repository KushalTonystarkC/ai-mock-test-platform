import React from 'react';
import { PageHero } from '../components/shared/PageSections';

interface StaticPageProps {
  title: string;
  content: string[];
}

export default function StaticPage({ title, content }: StaticPageProps) {
  return (
    <>
      <PageHero title={title} breadcrumbs={[{ label: 'Home', path: '/' }, { label: title }]} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="prose prose-sm max-w-none text-ink-muted space-y-4">
          {content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </>
  );
}
