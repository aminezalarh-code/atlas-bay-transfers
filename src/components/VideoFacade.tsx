"use client";

import { useState } from "react";

/**
 * YouTube video that loads nothing from YouTube until the visitor presses play (fast page, no tracking
 * cookies before consent): our own photo with a play button, then the official privacy-enhanced player.
 */
export function VideoFacade({
  youtubeId,
  title,
  channel,
  poster,
  playLabel,
  byLabel,
}: {
  youtubeId: string;
  title: string;
  channel: string;
  poster: string;
  playLabel: string;
  byLabel: string;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink shadow-soft">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 h-full w-full" aria-label={`${playLabel}: ${title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, our own poster */}
            <img src={poster} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition group-hover:opacity-95" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-saffron-600 text-ink shadow-soft transition group-hover:scale-110"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="absolute bottom-3 left-4 right-4 text-left text-sm font-semibold text-white">{title}</span>
          </button>
        )}
      </div>
      <figcaption className="mt-2 text-xs text-ink-soft">
        {byLabel} {channel} · YouTube
      </figcaption>
    </figure>
  );
}
