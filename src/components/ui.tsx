import React from 'react';
import { Lock, Eye, Send, X } from 'lucide-react';
import type { ReflectionVisibility } from '../types';

export const Badge: React.FC<{
  children: React.ReactNode;
  tone?: 'navy' | 'gold' | 'sage' | 'neutral' | 'amber' | 'rose' | 'spotify' | 'youtube';
  className?: string;
}> = ({ children, tone = 'neutral', className = '' }) => {
  const tones = {
    navy: 'bg-[#14243A]/10 text-[#14243A] ring-1 ring-[#14243A]/15',
    gold: 'bg-[#C49B5D]/15 text-[#7F5F29] ring-1 ring-[#C49B5D]/30',
    sage: 'bg-[#E6EBE3] text-[#3F5239] ring-1 ring-[#7C8D74]/25',
    neutral: 'bg-[#14243A]/[0.05] text-[#4C5868] ring-1 ring-[#14243A]/10',
    amber: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200',
    rose: 'bg-rose-50 text-rose-800 ring-1 ring-rose-200',
    spotify: 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200',
    youtube: 'bg-red-50 text-red-800 ring-1 ring-red-200',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

export const VisibilityPill: React.FC<{ visibility: ReflectionVisibility }> = ({ visibility }) => {
  if (visibility === 'private') {
    return (
      <Badge tone="neutral">
        <Lock className="h-3 w-3" /> Private to me
      </Badge>
    );
  }
  if (visibility === 'visible_to_founder') {
    return (
      <Badge tone="sage">
        <Eye className="h-3 w-3" /> Shared with founder
      </Badge>
    );
  }
  return (
    <Badge tone="gold">
      <Send className="h-3 w-3" /> Submitted for review
    </Badge>
  );
};

export const ProgressBar: React.FC<{ value: number; tone?: 'navy' | 'gold' | 'sage' }> = ({
  value,
  tone = 'navy',
}) => {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  const fill = {
    navy: 'bg-[#14243A]',
    gold: 'bg-[#C49B5D]',
    sage: 'bg-[#6F8268]',
  }[tone];
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#14243A]/8">
      <div
        className={`h-full rounded-full transition-all duration-500 ${fill}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};

export const SectionHeading: React.FC<{
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}> = ({ eyebrow, title, description, align = 'left', light = false }) => (
  <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
    {eyebrow && (
      <p
        className={`text-[11px] font-bold uppercase tracking-[0.2em] ${
          light ? 'text-[#E5C890]' : 'text-[#A67F43]'
        }`}
      >
        {eyebrow}
      </p>
    )}
    <h2
      className={`mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl ${
        light ? 'text-white' : 'text-[#14243A]'
      }`}
    >
      {title}
    </h2>
    {description && (
      <p
        className={`mt-4 text-base leading-relaxed sm:text-[17px] ${
          light ? 'text-white/75' : 'text-[#525F70]'
        }`}
      >
        {description}
      </p>
    )}
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  maxWidth?: string;
}> = ({ open, onClose, title, subtitle, children, maxWidth = 'max-w-2xl' }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1826]/60 p-4 backdrop-blur-[2px]">
      <div
        className={`relative flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl border border-[#14243A]/10 bg-[#FAF8F4] shadow-2xl`}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#14243A]/10 bg-white px-6 py-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#14243A]">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-[#606D7E]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#606D7E] transition hover:bg-[#14243A]/5 hover:text-[#14243A]"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
};

export const EmptyState: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}> = ({ icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#14243A]/15 bg-white/60 px-6 py-14 text-center">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14243A]/5 text-[#14243A]/60">
      {icon}
    </div>
    <h4 className="font-display text-base font-semibold text-[#14243A]">{title}</h4>
    <p className="mt-1.5 max-w-md text-sm text-[#606D7E]">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const inputClass =
  'w-full rounded-xl border border-[#14243A]/15 bg-white px-3.5 py-2.5 text-sm text-[#14243A] placeholder:text-[#8692A2] transition focus:border-[#C49B5D] focus:outline-none focus:ring-2 focus:ring-[#C49B5D]/20';
export const labelClass = 'mb-1.5 block text-xs font-semibold text-[#2E3C50]';
export const primaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#14243A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E3350] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49B5D] disabled:opacity-50';
export const goldBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-xl bg-[#C49B5D] px-5 py-2.5 text-sm font-semibold text-[#14243A] shadow-sm transition hover:bg-[#B48A4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14243A] disabled:opacity-50';
export const secondaryBtnClass =
  'inline-flex items-center justify-center gap-2 rounded-xl border border-[#14243A]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#14243A] transition hover:bg-[#F3EFE7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49B5D]';
