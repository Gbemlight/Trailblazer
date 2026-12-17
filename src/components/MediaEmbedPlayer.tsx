import React from 'react';
import { ExternalLink, Headphones, PlaySquare } from 'lucide-react';
import type { Teaching } from '../types';
import { getSpotifyEmbedUrl, getYouTubeEmbedUrl } from '../lib/mediaEmbeds';

interface MediaEmbedPlayerProps {
  teaching: Teaching;
}

export const MediaEmbedPlayer: React.FC<MediaEmbedPlayerProps> = ({ teaching }) => {
  const isSpotify = teaching.type === 'spotify';
  const embedUrl = isSpotify
    ? getSpotifyEmbedUrl(teaching.url)
    : getYouTubeEmbedUrl(teaching.url);

  if (embedUrl) {
    return (
      <div className="overflow-hidden rounded-2xl border border-[#14243A]/10 bg-[#0D1826]">
        {isSpotify ? (
          <iframe
            src={embedUrl}
            title={teaching.title}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="block w-full border-0"
          />
        ) : (
          <div className="aspect-video w-full">
            <iframe
              src={embedUrl}
              title={teaching.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 ${
        isSpotify
          ? 'border-[#1DB954]/20 bg-gradient-to-br from-[#14243A] to-[#1A2E47] text-white'
          : 'border-[#14243A]/10 bg-gradient-to-br from-[#16202C] to-[#0E1621] text-white'
      }`}
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
              isSpotify ? 'bg-[#1DB954]/15 text-[#6CE094]' : 'bg-[#C49B5D]/20 text-[#E5C890]'
            }`}
          >
            {isSpotify ? <Headphones className="h-6 w-6" /> : <PlaySquare className="h-6 w-6" />}
          </div>
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
              {isSpotify ? 'Official Spotify Embed Slot' : 'Official YouTube Embed Slot'}
            </span>
            <h4 className="mt-1 font-display text-base font-semibold text-white">
              {teaching.title}
            </h4>
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-white/70">
              Paste the founder’s official {isSpotify ? 'Spotify episode/playlist' : 'YouTube video/playlist'} URL in{' '}
              <span className="font-medium text-[#E5C890]">Admin → Content Library</span> to activate the native embedded player automatically.
            </p>
          </div>
        </div>

        {teaching.url ? (
          <a
            href={teaching.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
          >
            Open on {isSpotify ? 'Spotify' : 'YouTube'}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="inline-flex shrink-0 items-center rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/70">
            URL pending founder supply
          </span>
        )}
      </div>
    </div>
  );
};
