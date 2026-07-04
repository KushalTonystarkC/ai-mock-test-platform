import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/site';
import { PageHero, CardGrid, ContentCard } from '../components/shared/PageSections';

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Blog"
        subtitle="Exam updates, strategies, notifications, and preparation tips"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Blog' }]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CardGrid cols={2}>
          {BLOG_POSTS.map((post) => (
            <ContentCard
              key={post.slug}
              title={post.title}
              description={post.excerpt}
              meta={`${post.category} · ${post.date}`}
              to={`/blog/${post.slug}`}
              badge={post.category}
            />
          ))}
        </CardGrid>
      </div>
    </>
  );
}
