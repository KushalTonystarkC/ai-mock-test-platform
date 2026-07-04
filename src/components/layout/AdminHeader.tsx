import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

interface AdminHeaderProps {
  onLogout?: () => void;
}

export default function AdminHeader({ onLogout }: AdminHeaderProps) {
  return (
    <header className="bg-ink text-white border-b border-ink shrink-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
            <Shield size={16} className="text-lime" />
          </div>
          <div>
            <p className="font-extrabold text-sm leading-tight">prepbest</p>
            <p className="text-[10px] text-white/50 uppercase tracking-wider">Admin Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="text-xs text-white/50 hover:text-white transition-colors hidden sm:inline"
          >
            ← Back to site
          </Link>
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="text-sm font-medium px-3 py-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              Sign out
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
