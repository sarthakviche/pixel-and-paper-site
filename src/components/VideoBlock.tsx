"use client";

import { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface VideoBlockProps {
  /** Path to video file, e.g. "/videos/creative-one.mp4" */
  src: string;
  /** Accessible description */
  label: string;
  /** Additional wrapper classes */
  className?: string;
  /** Framer Motion entrance delay (seconds) */
  delay?: number;
  /**
   * Tailwind aspect-ratio class, e.g. "aspect-[3/4]", "aspect-video"
   * Defaults to "aspect-[3/4]"
   */
  aspectClass?: string;
}

export default function VideoBlock({
  src,
  label,
  className = "",
  delay = 0,
  aspectClass = "aspect-[3/4]",
}: VideoBlockProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
    videoRef.current
      ?.play()
      .then(() => setIsPlaying(true))
      .catch(() => {/* autoplay blocked — silent */});
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    videoRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  }, []);

  return (
    <motion.div
      className={`
        relative overflow-hidden rounded-[3px]
        border border-[rgba(255,255,255,0.08)]
        bg-[#111a11] cursor-pointer
        ${aspectClass} ${className}
      `}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={togglePlay}
      role="button"
      tabIndex={0}
      aria-label={`${label} — click to play/pause`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          togglePlay();
        }
      }}
    >
      {/* ── Fallback placeholder shown while video loads or on error ── */}
      {hasError && (
        <div
          className="absolute inset-0 bg-[#1a261a] flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="w-8 h-8 opacity-20">
            <svg viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* ── Video ── */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        className="
          absolute inset-0 w-full h-full object-cover
          transition-transform duration-500 ease-out
          group-hover:scale-[1.04]
        "
        aria-hidden="true"
      />

      {/* ── Hover gradient vignette ── */}
      <div
        className={`
          absolute inset-0 pointer-events-none
          bg-gradient-to-t from-black/50 via-transparent to-transparent
          transition-opacity duration-300
          ${isHovered ? "opacity-100" : "opacity-0"}
        `}
        aria-hidden="true"
      />

      {/* ── Play icon (shows on hover when paused) ── */}
      <div
        className={`
          absolute inset-0 flex items-center justify-center
          pointer-events-none transition-opacity duration-300
          ${isHovered && !isPlaying ? "opacity-100" : "opacity-0"}
        `}
        aria-hidden="true"
      >
        <div className="
          w-9 h-9 rounded-full
          bg-white/15 backdrop-blur-sm
          border border-white/25
          flex items-center justify-center
        ">
          <svg width="11" height="13" viewBox="0 0 11 13" fill="white">
            <path d="M0 0L11 6.5L0 13V0Z" />
          </svg>
        </div>
      </div>

      {/* ── Scale-up effect via group on hover ── */}
      <div
        className={`
          absolute inset-0 pointer-events-none
          transition-transform duration-500 ease-out
          ${isHovered ? "scale-[1.03]" : "scale-100"}
        `}
        aria-hidden="true"
      />
    </motion.div>
  );
}
