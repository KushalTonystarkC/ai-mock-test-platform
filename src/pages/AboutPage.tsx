import React from 'react';
import { Link } from 'react-router-dom';
import { PageHero, CTABanner } from '../components/shared/PageSections';

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Us"
        subtitle="India's trusted platform for government exam preparation"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'About' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="prose prose-sm max-w-none text-ink-muted space-y-4">
          <p>
            Prepbest is built to be the one destination for complete exam preparation — learn, practice,
            improve, and succeed. With mock tests, live classes, study notes, and AI-powered analysis,
            we help aspirants prepare for SSC, Banking, Railways, Teaching, Defence, UPSC, and more.
          </p>
          <p>
            Our platform serves millions of registered students with structured test series, free live
            classes, and detailed performance insights to help them crack their dream government jobs.
          </p>
        </div>
        <div className="mt-8">
          <CTABanner
            title="Start your preparation today"
            subtitle="Free mocks, live classes, and AI feedback"
            ctaLabel="Get Started"
            ctaPath="/get-started"
          />
        </div>
      </div>
    </>
  );
}
