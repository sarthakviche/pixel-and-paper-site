"use client";

import { useState } from "react";
import { PENDING, driveEmbed } from "@/data/media";

interface DriveVideoPlayerProps {
  /** Google Drive file ID — set to PENDING while awaiting upload. */
  driveId: string;
  /** Accessible label for the iframe. */
  label: string;
  /**
   * Tailwind aspect-ratio class.
   * Portrait reels → "aspect-[9/16]"
   * Landscape      → "aspect-video"  (default)
   */
  aspectClass?: string;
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

/** Shown when driveId is still PENDING. */
function PendingPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#0a110a] border border-dashed border-zinc-800">
      {/* Film strip icon */}
      <svg
        className="w-8 h-8 text-zinc-700"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
        />
      </svg>
      <div className="flex flex-col items-center gap-1 text-center px-4">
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

export default function DriveVideoPlayer({
  driveId,
  label,
  aspectClass = "aspect-video",
  className = "",
}: DriveVideoPlayerProps) {
  const [loading, setLoading] = useState(true);
  const isPending = driveId === PENDING;

  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-zinc-800 bg-[#030603] shadow-xl hover:border-[#10b981]/50 transition-colors duration-300 ${aspectClass} ${className}`}
    >
      {isPending ? (
        <PendingPlaceholder label={label} />
      ) : (
        <>
          {loading && <LoadingSkeleton />}
          <iframe
            src={driveEmbed(driveId)}
            title={label}
            allow="autoplay"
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
