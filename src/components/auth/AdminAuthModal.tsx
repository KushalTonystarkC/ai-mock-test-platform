import React, { useState } from 'react';
import { X, Shield } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ADMIN_EMAIL = 'admin@prepbest.com';
const ADMIN_PASSWORD = 'admin123';

export default function AdminAuthModal() {
  const { adminAuthModalOpen, closeAdminAuthModal, loginAsAdmin } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  if (!adminAuthModalOpen) return null;

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setError(null);
  };

  const handleClose = () => {
    resetForm();
    closeAdminAuthModal();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      loginAsAdmin('Admin');
      resetForm();
    } else {
      setError('Invalid admin credentials. Use admin@prepbest.com / admin123');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
        onClick={handleClose}
        aria-label="Close"
      />
      <div className="relative w-full max-w-md bg-surface rounded-2xl border border-[#e8e4dc] shadow-[0_20px_60px_rgba(0,0,0,0.2)] animate-fade-up overflow-hidden">
        <div className="bg-ink text-white px-6 py-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <Shield size={20} className="text-lime" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold">Admin Portal</h2>
            <p className="text-xs text-white/60">Restricted access — authorized staff only</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="ml-auto p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Admin email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="admin@prepbest.com"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError(null);
                }}
                placeholder="••••••••"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e4dc] bg-canvas text-sm focus:outline-none focus:border-ink"
              />
            </div>

            {error && (
              <p className="text-sm text-danger bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-ink text-lime font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Sign In to Admin
            </button>
          </form>

          <p className="text-center text-xs text-ink-faint mt-4">
            Demo: admin@prepbest.com · admin123
          </p>
        </div>
      </div>
    </div>
  );
}
