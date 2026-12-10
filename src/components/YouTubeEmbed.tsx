"use client";

import { useState } from "react";
import { PENDING, youtubeEmbed } from "@/data/media";

interface YouTubeEmbedProps {
  /** YouTube video ID — set to PENDING while awaiting upload. */
  youtubeId: string;
  /** Accessible label for the iframe. */
  label: string;
  /** Extra wrapper classes. */
  className?: string;
}

/** Shown while the iframe is loading. */
function LoadingSkeleton() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a110a]">
      <div className="w-8 h-8 rounded-full border-2 border-zinc-700 border-t-[#10b981] animate-spin" />
      <span className="font-pixeloid-mono text-[9px] tracking-widest text-zinc-600 uppercase">
        Loading
      </span>
    </div>
  );
}

/** Shown when youtubeId is still PENDING. */
function PendingPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0a110a] border border-dashed border-zinc-800">
      {/* YouTube-style play icon */}
      <svg
        className="w-10 h-10 text-zinc-700"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
      <div className="flex flex-col items-center gap-1 text-center px-6">
        <span className="font-pixeloid text-[9px] text-zinc-600 uppercase tracking-widest">
          {label}
        </span>
        <span className="font-pixeloid-mono text-[8px] text-zinc-700">
          Video coming soon
        </span>
      </div>
    </div>
  );
}

export default function YouTubeEmbed({
  youtubeId,
  label,
  className = "",
}: YouTubeEmbedProps) {
  const [loading, setLoading] = useState(true);
  const isPending = youtubeId === PENDING;

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-sm border border-zinc-800 bg-[#030603] shadow-2xl hover:border-[#10b981]/50 transition-colors duration-300 ${className}`}
    >
      {isPending ? (
        <PendingPlaceholder label={label} />
      ) : (
        <>
          {loading && <LoadingSkeleton />}
          <iframe
            src={`${youtubeEmbed(youtubeId)}?rel=0&modestbranding=1`}
            title={label}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            onLoad={() => setLoading(false)}
            className="absolute inset-0 w-full h-full border-0"
          />
        </>
      )}
    </div>
  );
}
