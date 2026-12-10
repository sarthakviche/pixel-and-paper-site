"use client";

import { useRef, useState } from "react";
import type { PortfolioVideo } from "@/data/portfolio";

/**
 * Self-hosted video card: shows the poster until clicked, then plays with
 * native controls. preload="none" keeps page weight tiny until the visitor
 * actually wants to watch.
 */
export default function PortfolioVideoPlayer({ video }: { video: PortfolioVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const aspect = video.orientation === "portrait" ? "aspect-[9/16]" : "aspect-video";

  const start = () => {
    setStarted(true);
    ref.current?.play().catch(() => {});
  };

  return (
    <figure className="flex flex-col gap-3">
      <div
        className={`group relative overflow-hidden rounded-sm border border-zinc-800 bg-[#030603] shadow-xl hover:border-[#10b981]/50 transition-colors duration-300 ${aspect}`}
      >
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          preload="none"
          playsInline
          controls={started}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play ${video.title}`}
            className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/60 via-black/10 to-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]"
          >
            <span className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <svg width="16" height="18" viewBox="0 0 11 13" fill="white" aria-hidden="true">
                <path d="M0 0L11 6.5L0 13V0Z" />
              </svg>
            </span>
            <span className="absolute bottom-3 right-3 font-pixeloid-mono text-[10px] text-white/80 bg-black/50 px-2 py-0.5 rounded-sm">
              {video.duration}
            </span>
          </button>
        )}
      </div>
      <figcaption className="font-ocra text-[11px] text-hero-text-secondary leading-snug">
        {video.title}
      </figcaption>
    </figure>
  );
}
