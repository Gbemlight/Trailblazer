import React from 'react';
import type { Book } from '../types';

interface BookCoverProps {
  book: Book;
  size?: 'sm' | 'md' | 'lg';
}

const ACCENT_STYLES: Record<Book['coverAccent'], { bg: string; border: string; rule: string; label: string; text: string }> = {
  navy: {
    bg: 'bg-gradient-to-br from-[#14243A] via-[#1B304C] to-[#0E1A2B]',
    border: 'border-[#C49B5D]/30',
    rule: 'bg-[#C49B5D]',
    label: 'text-[#DFC18A]',
    text: 'text-[#FAF8F4]',
  },
  gold: {
    bg: 'bg-gradient-to-br from-[#2B241A] via-[#3A2F20] to-[#1D1811]',
    border: 'border-[#C49B5D]/45',
    rule: 'bg-[#C49B5D]',
    label: 'text-[#E5C890]',
    text: 'text-[#FAF7F0]',
  },
  sage: {
    bg: 'bg-gradient-to-br from-[#344234] via-[#405040] to-[#242F25]',
    border: 'border-[#CBD6C5]/35',
    rule: 'bg-[#C4D0BD]',
    label: 'text-[#D6E0D0]',
    text: 'text-[#F8FAF6]',
  },
  charcoal: {
    bg: 'bg-gradient-to-br from-[#222831] via-[#2D3542] to-[#181D24]',
    border: 'border-white/20',
    rule: 'bg-[#C49B5D]',
    label: 'text-[#D5B57D]',
    text: 'text-[#F5F7FA]',
  },
};

export const BookCover: React.FC<BookCoverProps> = ({ book, size = 'md' }) => {
  const style = ACCENT_STYLES[book.coverAccent] ?? ACCENT_STYLES.navy;

  if (book.coverImageUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-r-xl rounded-l-sm shadow-lg ${
          size === 'sm' ? 'h-32 w-24' : size === 'lg' ? 'h-80 w-56' : 'aspect-[3/4] w-full'
        }`}
      >
        <img src={book.coverImageUrl} alt={book.title} className="h-full w-full object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-r-xl rounded-l-sm border ${style.bg} ${style.border} ${style.text} shadow-[0_14px_30px_-14px_rgba(20,36,58,0.45)] ${
        size === 'sm'
          ? 'h-32 w-24 p-3'
          : size === 'lg'
            ? 'h-80 w-60 p-7'
            : 'aspect-[3/4] w-full p-6'
      }`}
    >
      {/* Subtle spine crease */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 via-white/10 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.09),transparent_55%)]" />

      <div className="relative z-10 flex flex-col gap-2">
        <span className={`font-sans uppercase tracking-[0.2em] ${size === 'sm' ? 'text-[7px]' : 'text-[9px]'} font-semibold ${style.label}`}>
          Founder’s Library
        </span>
        <div className={`h-px ${size === 'sm' ? 'w-5' : 'w-8'} ${style.rule}`} />
      </div>

      <div className="relative z-10 my-auto py-2">
        <h4
          className={`font-display font-semibold leading-[1.18] tracking-[-0.015em] ${
            size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xl' : 'text-[18px]'
          }`}
        >
          {book.title}
        </h4>
        {book.subtitle && size !== 'sm' && (
          <p className="mt-2 text-[11px] font-medium text-white/60">{book.subtitle}</p>
        )}
      </div>

      <div className="relative z-10 flex items-end justify-between gap-2 border-t border-white/15 pt-3">
        <div className="min-w-0">
          <p className={`truncate font-sans font-medium ${size === 'sm' ? 'text-[7px]' : 'text-[11px]'} text-white/85`}>
            {book.author}
          </p>
          {size !== 'sm' && (
            <p className="mt-0.5 text-[9px] text-white/45">Cover artwork pending</p>
          )}
        </div>
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.rule}`} />
      </div>
    </div>
  );
};
