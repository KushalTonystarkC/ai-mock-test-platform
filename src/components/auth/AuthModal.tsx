import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

type AuthTab = 'signin' | 'signup';

export default function AuthModal() {
  const { authModalOpen, closeAuthModal, login } = useApp();
  const [tab, setTab] = useState<AuthTab>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!authModalOpen) return null;

  const resetForm = () => {
    setName('');
    setEmail('');
    setPassword('');
  };

  const handleClose = () => {
    resetForm();
    closeAuthModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = tab === 'signup' ? name || email.split('@')[0] : email.split('@')[0] || 'Student';
    login(displayName);
    resetForm();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={handleClose}
        aria-label="Close"
      />
      <div className="relative w-full max-w-md bg-surface rounded-2xl border border-[#e8e4dc] shadow-[0_20px_60px_rgba(0,0,0,0.15)] animate-fade-up">
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-ink-faint hover:text-ink hover:bg-canvas transition-colors"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-ink mb-1">
            {tab === 'signin' ? 'Sign in to continue' : 'Create your account'}
          </h2>
          <p className="text-sm text-ink-muted mb-6">
            {tab === 'signin'
              ? 'Sign in to attempt mocks and track your progress'
              : 'Sign up free to start your mock test'}
          </p>

          <div className="flex gap-1 p-1 bg-canvas rounded-xl mb-6">
            <button
              type="button"
              onClick={() => setTab('signin')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                tab === 'signin' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setTab('signup')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${
                tab === 'signup' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-ink mb-1.5">Full name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-accent text-white font-bold text-sm hover:bg-accent-hover transition-colors"
            >
              {tab === 'signin' ? 'Sign In & Start Test' : 'Sign Up & Start Test'}
            </button>
          </form>

          <p className="text-center text-xs text-ink-faint mt-4">
            {tab === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setTab(tab === 'signin' ? 'signup' : 'signin')}
              className="text-accent font-semibold hover:underline"
            >
              {tab === 'signin' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
