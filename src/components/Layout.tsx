import React from 'react';
import { ArrowLeft } from 'lucide-react';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const textSize = size === 'sm' ? 'text-base' : 'text-xl';
  const boxSize = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-8 h-8 text-sm';
  return (
    <div className={`flex items-center gap-2 font-extrabold ${textSize} text-ink tracking-tight`}>
      <div className={`${boxSize} bg-ink rounded-lg flex items-center justify-center`}>
        <span className="text-lime font-black">P</span>
      </div>
      prepbest
    </div>
  );
}

export function Topbar({
  title,
  onLogout,
  onGoHome,
  variant = 'default',
}: {
  title?: string;
  onLogout?: () => void;
  onGoHome?: () => void;
  variant?: 'default' | 'admin';
}) {
  return (
    <header
      className={`flex items-center justify-between px-5 py-3.5 shrink-0 border-b ${
        variant === 'admin'
          ? 'bg-ink text-white border-ink'
          : 'bg-surface border-[#e8e4dc]'
      }`}
    >
      <div className="flex items-center gap-3">
        {onGoHome && (
          <button
            onClick={onGoHome}
            className={`p-1.5 rounded-lg transition-colors ${
              variant === 'admin'
                ? 'text-white/70 hover:text-white hover:bg-white/10'
                : 'text-ink-muted hover:text-ink hover:bg-canvas'
            }`}
          >
            <ArrowLeft size={18} />
          </button>
        )}
        {variant === 'admin' ? (
          <span className="font-semibold text-sm">Admin</span>
        ) : (
          <Logo size="sm" />
        )}
        {title && variant === 'default' && (
          <span className="text-ink-faint text-sm hidden sm:inline before:content-['/'] before:mr-3 before:text-[#ddd]">
            {title}
          </span>
        )}
      </div>
      {onLogout && (
        <button
          onClick={onLogout}
          className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
            variant === 'admin'
              ? 'text-white/80 hover:text-white hover:bg-white/10'
              : 'text-ink-muted hover:text-ink hover:bg-canvas'
          }`}
        >
          Sign out
        </button>
      )}
    </header>
  );
}

export function StepIndicator({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <div className="flex items-center gap-1.5">
            <div
              className={`w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center transition-colors ${
                i <= current
                  ? 'bg-ink text-lime'
                  : 'bg-canvas-warm text-ink-faint'
              }`}
            >
              {i + 1}
            </div>
            <span
              className={`text-xs font-medium hidden md:inline ${
                i <= current ? 'text-ink' : 'text-ink-faint'
              }`}
            >
              {step}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-6 h-px ${i < current ? 'bg-ink' : 'bg-[#ddd]'}`} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}
