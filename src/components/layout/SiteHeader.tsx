import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Logo } from '../Layout';
import { MAIN_NAV } from '../../data/site';
import { useApp } from '../../context/AppContext';

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { role, userName, logout, openAuthModal } = useApp();

  const isActive = (path: string) =>
    path !== '#' && (location.pathname === path || location.pathname.startsWith(path + '/'));

  const handleSignOut = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-surface border-b border-[#e8e4dc] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          <Link to="/" className="shrink-0">
            <Logo size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {MAIN_NAV.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <button
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      item.children.some((c) => isActive(c.path))
                        ? 'text-ink bg-canvas'
                        : 'text-ink-muted hover:text-ink hover:bg-canvas'
                    }`}
                  >
                    {item.label}
                    <ChevronDown size={14} />
                  </button>
                  <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="bg-surface border border-[#e8e4dc] rounded-xl shadow-lg py-2 min-w-[200px]">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          className="block px-4 py-2 text-sm text-ink-muted hover:text-ink hover:bg-canvas transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'text-ink bg-canvas'
                      : 'text-ink-muted hover:text-ink hover:bg-canvas'
                  }`}
                >
                  {item.label}
                  {item.label === 'Live Classes' && (
                    <span className="ml-1.5 text-[10px] font-bold text-accent uppercase">Free</span>
                  )}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            {role === 'STUDENT' ? (
              <div className="hidden sm:flex items-center gap-3">
                {userName && (
                  <span className="text-sm text-ink-muted font-medium">Hi, {userName}</span>
                )}
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-sm font-medium text-ink-muted hover:text-ink px-3 py-1.5 rounded-lg hover:bg-canvas transition-colors"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => openAuthModal()}
                className="hidden sm:inline-flex text-sm font-semibold px-4 py-2 rounded-lg bg-accent text-white hover:bg-accent-hover transition-colors"
              >
                Sign In
              </button>
            )}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-ink-muted hover:bg-canvas"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#e8e4dc] bg-surface max-h-[70vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {MAIN_NAV.flatMap((item) =>
              item.children
                ? item.children.map((child) => (
                    <Link
                      key={child.path}
                      to={child.path}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 text-sm font-medium text-ink-muted hover:text-ink hover:bg-canvas rounded-lg"
                    >
                      {child.label}
                    </Link>
                  ))
                : [
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 text-sm font-medium text-ink-muted hover:text-ink hover:bg-canvas rounded-lg"
                    >
                      {item.label}
                    </Link>,
                  ]
            )}
            {role === 'STUDENT' ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleSignOut();
                }}
                className="block mt-2 w-full text-center text-sm font-semibold px-4 py-2.5 rounded-lg border border-[#e8e4dc] text-ink"
              >
                Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openAuthModal();
                }}
                className="block mt-2 w-full text-center text-sm font-semibold px-4 py-2.5 rounded-lg bg-accent text-white"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
