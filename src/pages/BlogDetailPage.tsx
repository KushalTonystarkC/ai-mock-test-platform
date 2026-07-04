import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/site';
import { PageHero } from '../components/shared/PageSections';

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    const isGK = ['daily-current-affairs', 'weekly-gk', 'monthly-ca', 'static-gk'].includes(slug ?? '');
    if (isGK) {
      return (
        <>
          <PageHero
            title={slug!.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
            breadcrumbs={[
              { label: 'Home', path: '/' },
              { label: 'GK & Current Affairs', path: '/gk-current-affairs' },
              { label: 'Article' },
            ]}
          />
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
            <article className="prose prose-sm max-w-none text-ink-muted">
              <p>This is a sample current affairs article. Sign up to access the full daily digest and quizzes.</p>
            </article>
            <Link to="/get-started" className="inline-block mt-6 text-sm font-semibold text-accent hover:underline">
              Get Started →
            </Link>
          </div>
        </>
      );
    }
    return <Navigate to="/blog" replace />;
  }

  return (
    <>
      <PageHero
        title={post.title}
        subtitle={`${post.category} · ${post.date}`}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Blog', path: '/blog' },
          { label: post.title },
        ]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <article className="prose prose-sm max-w-none">
          <p className="text-ink-muted text-lg leading-relaxed mb-6">{post.excerpt}</p>
          <p className="text-ink-muted">
            This is a placeholder article for the {post.category} section. In a full implementation,
            this would contain detailed exam updates, preparation strategies, and notification details
            relevant to aspirants preparing for government exams.
          </p>
        </article>
        <div className="mt-8 p-5 bg-canvas rounded-2xl border border-[#e8e4dc]">
          <p className="text-sm text-ink-muted mb-2">Ready to practice?</p>
          <Link to="/test-series" className="text-sm font-semibold text-accent hover:underline">
            Explore test series →
          </Link>
        </div>
      </div>
    </>
  );
}
