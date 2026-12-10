"use client";

import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────────────────────────
   Inline SVG glyphs — all sized via CSS, no window references (SSR-safe)
   ───────────────────────────────────────────────────────────────────────── */

/** White daisy flower — replaces the 'O' in FROM */
function DaisyGlyph() {
  return (
    <span
      className="
        inline-flex items-center justify-center align-middle
        w-[0.72em] h-[0.72em] relative top-[0.02em]
      "
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* 8 petals */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <ellipse
            key={angle}
            cx="28"
            cy="28"
            rx="5.5"
            ry="13"
            fill="white"
            style={{ transformOrigin: "28px 28px", transform: `rotate(${angle}deg)` }}
          />
        ))}
        {/* Yellow centre */}
        <circle cx="28" cy="28" r="10" fill="#F5C300" />
        {/* Centre texture dots */}
        <circle cx="25" cy="26" r="1.8" fill="#c8900a" opacity="0.8" />
        <circle cx="31" cy="26" r="1.8" fill="#c8900a" opacity="0.8" />
        <circle cx="28" cy="31" r="1.8" fill="#c8900a" opacity="0.8" />
      </svg>
    </span>
  );
}

/** Yellow pencil — appears before 'TO' on line 3 */
function PencilGlyph() {
  return (
    <span
      className="
        inline-flex items-end justify-center align-bottom
        w-[0.35em] h-[1.1em] relative -top-[0.05em] -rotate-6
        mr-[0.06em]
      "
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Eraser (pink top cap) */}
        <rect x="7" y="0" width="22" height="9" rx="2.5" fill="#E88080" />
        {/* Ferrule (metal band) */}
        <rect x="7" y="9" width="22" height="5" fill="#C0C0C0" />
        {/* Pencil body (yellow) */}
        <rect x="7" y="14" width="22" height="54" fill="#F5C518" />
        {/* Side edge shading */}
        <rect x="7" y="14" width="4" height="54" fill="#D4A800" opacity="0.5" />
        {/* Wood cone */}
        <polygon points="7,68 29,68 18,86" fill="#D4A017" />
        <polygon points="11,72 25,72 18,86" fill="#E8D09A" />
        {/* Graphite tip */}
        <polygon points="15,79 21,79 18,86" fill="#444" />
      </svg>
    </span>
  );
}

/** Pixel-style right arrow — appears after 'TO' */
function ArrowGlyph() {
  return (
    <span
      className="
        inline-flex items-center justify-center align-middle
        w-[0.55em] h-[0.55em] relative top-[0.02em] ml-[0.04em]
      "
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 52 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <line
          x1="2"
          y1="16"
          x2="40"
          y2="16"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="square"
        />
        <polyline
          points="28,4 42,16 28,28"
          stroke="white"
          strokeWidth="5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          fill="none"
        />
      </svg>
    </span>
  );
}

/** Pinwheel / windmill — replaces the 'X' in PIXEL */
function PinwheelGlyph() {
  return (
    <span
      className="
        inline-flex items-center justify-center align-middle
        w-[0.72em] h-[0.72em] relative top-[0.02em]
      "
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* 4 rounded blade segments, each 90° apart */}
        {[0, 90, 180, 270].map((angle) => (
          <rect
            key={angle}
            x="21"
            y="5"
            width="14"
            height="22"
            rx="7"
            fill="white"
            style={{
              transformOrigin: "28px 28px",
              transform: `rotate(${angle}deg)`,
            }}
          />
        ))}
        {/* Centre hub */}
        <circle cx="28" cy="28" r="5.5" fill="#0a0f0a" />
        <circle cx="28" cy="28" r="2.8" fill="white" />
      </svg>
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Animation variants
   ───────────────────────────────────────────────────────────────────────── */
const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.3 },
  },
};

const line = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   HeroText — main export
   ───────────────────────────────────────────────────────────────────────── */
export default function HeroText() {
  // Base font size: fluid from ~44px (mobile) to ~96px (1440+)
  const textCls =
    "font-pixeloid text-white uppercase leading-[1.08] tracking-[-0.01em]";
  const sizeCls = "text-[clamp(44px,6.5vw,96px)]";

  return (
    <motion.div
      className="select-none"
      variants={container}
      initial="hidden"
      animate="visible"
      aria-label="From Paper to Pixel"
      role="heading"
      aria-level={1}
    >
      {/* ── Line 1: FR[daisy]M ─────────────────────────────────────── */}
      <motion.div
        className={`flex items-center ${textCls} ${sizeCls}`}
        variants={line}
      >
        <span>FR</span>
        <DaisyGlyph />
        <span>M</span>
      </motion.div>

      {/* ── Line 2: PAPER ──────────────────────────────────────────── */}
      <motion.div
        className={`flex items-center ${textCls} ${sizeCls}`}
        variants={line}
      >
        <span>PAPER</span>
      </motion.div>

      {/* ── Line 3: [pencil]TO[arrow] ──────────────────────────────── */}
      <motion.div
        className={`flex items-center ${textCls} ${sizeCls}`}
        variants={line}
      >
        <PencilGlyph />
        <span>TO</span>
        <ArrowGlyph />
      </motion.div>

      {/* ── Line 4: PI[windmill]EL ─────────────────────────────────── */}
      <motion.div
        className={`flex items-center ${textCls} ${sizeCls}`}
        variants={line}
      >
        <span>PI</span>
        <PinwheelGlyph />
        <span>EL</span>
      </motion.div>
    </motion.div>
  );
}
