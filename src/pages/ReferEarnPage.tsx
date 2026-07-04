import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, Share2, Users } from 'lucide-react';
import { PageHero, CTABanner } from '../components/shared/PageSections';

export default function ReferEarnPage() {
  return (
    <>
      <PageHero
        title="Refer & Earn"
        subtitle="Invite friends and earn rewards on every successful referral"
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Refer & Earn' }]}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {[
            { icon: Share2, title: 'Share link', desc: 'Send your unique referral link' },
            { icon: Users, title: 'Friend joins', desc: 'They sign up and purchase Pass' },
            { icon: Gift, title: 'You earn', desc: 'Get ₹100 credit per referral' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-surface border border-[#e8e4dc] rounded-2xl p-5 text-center">
              <Icon size={24} className="mx-auto text-accent mb-3" />
              <h3 className="font-bold text-ink text-sm mb-1">{title}</h3>
              <p className="text-xs text-ink-muted">{desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-ink text-white rounded-2xl p-6 mb-8 text-center">
          <p className="text-sm text-white/60 mb-2">Your referral link</p>
          <code className="block bg-white/10 rounded-lg px-4 py-3 text-lime text-sm font-mono mb-4">
            https://prepbest.com/ref/YOUR_CODE
          </code>
          <Link
            to="/get-started"
            className="inline-block px-5 py-2.5 rounded-xl bg-lime text-ink font-semibold text-sm"
          >
            Sign up to get your link
          </Link>
        </div>

        <CTABanner
          title="Start referring today"
          subtitle="No limit on referrals. Earn credits for every friend who joins."
          ctaLabel="Get Started"
          ctaPath="/get-started"
        />
      </div>
    </>
  );
}
