import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../Layout';
import { EXAM_CATEGORIES } from '../../data/site';

const FOOTER_LINKS = {
  company: [
    { label: 'About us', path: '/about' },
    { label: 'Careers', path: '/careers' },
    { label: 'Our Selections', path: '/our-selections' },
    { label: 'Blog', path: '/blog' },
  ],
  products: [
    { label: 'Test Series', path: '/test-series' },
    { label: 'Live Classes', path: '/live-classes' },
    { label: 'Pass', path: '/pass' },
    { label: 'Practice', path: '/practice' },
    { label: 'Study Notes', path: '/study-notes' },
    { label: 'Doubts', path: '/doubts' },
    { label: 'Refer & Earn', path: '/refer-and-earn' },
  ],
  legal: [
    { label: 'Terms', path: '/terms' },
    { label: 'Privacy', path: '/privacy' },
  ],
};

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 [&_span]:text-white [&_.text-lime]:text-lime">
              <Logo size="sm" />
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              One destination for complete exam preparation. Learn, practice, improve, succeed.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3 text-lime">Company</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3 text-lime">Products</h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.products.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-white/60 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold mb-3 text-lime">Popular Exams</h4>
            <ul className="space-y-2">
              {EXAM_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/exams/${cat.slug}`}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2014–2026 Prepbest Edu Solutions. All rights reserved.
          </p>
          <div className="flex gap-4">
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.path} to={link.path} className="text-xs text-white/40 hover:text-white/70">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
