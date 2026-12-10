"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SubpageNavbar from "@/components/SubpageNavbar";
import SubpageBackground from "@/components/SubpageBackground";
import { graphics, driveImage, PENDING } from "@/data/media";

// ── Shared fade-up variant ────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

// ── Drive image card ──────────────────────────────────────────────────────
function DriveImageCard({
  driveId,
  alt,
  aspectClass = "aspect-[4/5]",
  className = "",
}: {
  driveId: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}) {
  const isPending = driveId === PENDING;
  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-zinc-800 bg-[#0a110a] shadow-lg hover:border-[#10b981]/50 transition-colors duration-300 ${aspectClass} ${className}`}
    >
      {isPending ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 border border-dashed border-zinc-800">
          <svg className="w-7 h-7 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="font-pixeloid-mono text-[8px] text-zinc-700 uppercase tracking-widest text-center px-2">
            Image coming soon
          </span>
        </div>
      ) : (
        <Image
          src={driveImage(driveId)}
          alt={alt}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          unoptimized
        />
      )}
    </div>
  );
}

// map-dots and cargo-ship are now served from Google Drive via DriveImageCard.
// The old missing-image SVG stubs have been removed.

// ── Eximple post metadata (label only — actual image from Drive) ──────────
const eximplePostLabels = [
  "Trade Finance Hourglass",
  "Digitisation Arrow",
  "Made in India Map",
  "Results Dashboard",
  "Meet Rajesh",
  "Flow Comparison",
  "Partner Ship",
  "Agri Trade Edge",
];

// ── Yakshagana spread labels ──────────────────────────────────────────────
const yakshaganaSpreadLabels = [
  "Introduction & History",
  "Craftsmanship & Anatomy",
  "Characters: Devas vs Asuras",
  "Stagecraft: The Ranga Sthala",
  "Epilogue & References",
];

// ── Memory Garden screen labels ───────────────────────────────────────────
const memoryGardenLabels = [
  "Welcome screen",
  "Questionnaire",
  "Food diary prompt",
  "Congratulations",
];

// ─────────────────────────────────────────────────────────────────────────────

export default function GraphicsPage() {
  const [activeSpread, setActiveSpread] = useState(0);
  const totalSpreads = yakshaganaSpreadLabels.length;

  return (
    <main className="relative min-h-screen bg-[#080d08] text-white overflow-x-hidden selection:bg-[#10b981]/25 selection:text-white">
      <SubpageBackground variant="graphics" />
      <SubpageNavbar />

      <div className="relative z-10 w-[60%] mx-auto pt-16 pb-32 flex flex-col gap-24">

        {/* ── Page header ── */}
        <motion.div
          className="max-w-xl flex flex-col gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-pixeloid-bold text-4xl sm:text-5xl tracking-tight leading-none text-white">
            Graphics
          </h1>
          <p className="font-ocra text-[12px] sm:text-[13px] text-hero-text-secondary leading-relaxed">
            Brand identities, publication design, app UI, and social media creatives — visual work built to communicate with precision.
          </p>
        </motion.div>

        {/* ══════════════════════════════════════════════════════════
            PROJECT 1: Eximple Social Media Creatives
        ══════════════════════════════════════════════════════════ */}
        <section className="flex flex-col gap-8 pb-16 border-b border-zinc-900">
          <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">
            <div className="flex items-baseline gap-6">
              <span className="font-pixeloid-bold text-5xl sm:text-6xl text-hero-text-secondary">1.</span>
              <div className="flex flex-col gap-1.5">
                <span className="font-pixeloid text-[11px] uppercase tracking-widest text-[#10b981]">
                  Social Media Creatives
                </span>
                <h2 className="font-pixeloid-bold text-xl sm:text-2xl text-white">Eximple</h2>
              </div>
            </div>
            <p className="font-ocra text-[11px] sm:text-[12px] text-hero-text-secondary max-w-xl leading-relaxed">
              Eximple is a startup focused on solving challenges in the import and export industry.
              LinkedIn content that translated complex B2B ideas into clear, engaging visuals —
              carousels, infographics, and data-driven posts that built credibility with industry buyers.
            </p>
          </div>

          {/* 8-card grid — Drive images with pending placeholders */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
            {graphics.eximplePosts.map((id, i) => (
              <motion.div
                key={i}
                custom={0.05 * i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                <DriveImageCard
                  driveId={id}
                  alt={eximplePostLabels[i]}
                  aspectClass="aspect-[4/5]"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            PROJECT 2: Yakshagana Puppets Publication Design
        ══════════════════════════════════════════════════════════ */}
        <section className="flex flex-col gap-12 pb-16 border-b border-zinc-900">
          <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">
            <div className="flex items-baseline gap-6">
              <span className="font-pixeloid-bold text-5xl sm:text-6xl text-hero-text-secondary">2.</span>
              <div className="flex flex-col gap-1.5">
                <span className="font-pixeloid text-[11px] uppercase tracking-widest text-[#10b981]">
                  Publication Design
                </span>
                <h2 className="font-pixeloid-bold text-xl sm:text-2xl text-white">Yakshagana Puppets</h2>
              </div>
            </div>
            <div className="flex flex-col gap-4 max-w-xl">
              <p className="font-ocra text-[11px] sm:text-[12px] text-hero-text-secondary leading-relaxed">
                A four-act booklet reimagining Yakshagana puppetry as a theatrical experience on paper.
                Research-based content, expressive typography, and performance-inspired layouts guiding readers
                through the history, craftsmanship, characters, and stagecraft of this living folk tradition.
                Content sourced from the Dsource website.
              </p>
            </div>
          </div>

          {/* Carousel: Drive spread images */}
          <div className="flex flex-col gap-6">
            {/* Spread image */}
            <motion.div
              key={activeSpread}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <DriveImageCard
                driveId={graphics.yakshagana[activeSpread]}
                alt={yakshaganaSpreadLabels[activeSpread]}
                aspectClass="aspect-[16/9]"
              />
            </motion.div>

            {/* Controls */}
            <div className="flex items-center justify-between px-1">
              <button
                onClick={() => setActiveSpread((p) => Math.max(0, p - 1))}
                disabled={activeSpread === 0}
                className="font-pixeloid text-[10px] tracking-wider text-[#10b981] disabled:opacity-30 disabled:cursor-not-allowed transition-opacity focus:outline-none"
              >
                &larr; PREVIOUS
              </button>
              <span className="font-pixeloid-mono text-[10px] text-zinc-500">
                {yakshaganaSpreadLabels[activeSpread].toUpperCase()} &nbsp;·&nbsp; {activeSpread + 1} / {totalSpreads}
              </span>
              <button
                onClick={() => setActiveSpread((p) => Math.min(totalSpreads - 1, p + 1))}
                disabled={activeSpread === totalSpreads - 1}
                className="font-pixeloid text-[10px] tracking-wider text-[#10b981] disabled:opacity-30 disabled:cursor-not-allowed transition-opacity focus:outline-none"
              >
                NEXT &rarr;
              </button>
            </div>

            {/* Dot indicators */}
            <div className="flex items-center justify-center gap-2">
              {yakshaganaSpreadLabels.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSpread(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 focus:outline-none ${
                    i === activeSpread ? "bg-[#10b981] scale-125" : "bg-zinc-700 hover:bg-zinc-500"
                  }`}
                  aria-label={`Spread ${i + 1}: ${yakshaganaSpreadLabels[i]}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            PROJECT 3: Memory Garden Mental Health App
        ══════════════════════════════════════════════════════════ */}
        <section className="flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">
            <div className="flex items-baseline gap-6">
              <span className="font-pixeloid-bold text-5xl sm:text-6xl text-hero-text-secondary">3.</span>
              <div className="flex flex-col gap-1.5">
                <span className="font-pixeloid text-[11px] uppercase tracking-widest text-[#10b981]">
                  Mental Health App
                </span>
                <h2 className="font-pixeloid-bold text-xl sm:text-2xl text-white">Memory Garden</h2>
              </div>
            </div>
            <p className="font-ocra text-[11px] sm:text-[12px] text-hero-text-secondary max-w-xl leading-relaxed">
              Memory Garden helps grieving individuals preserve and revisit memories through the metaphor
              of a growing garden. Users plant memory seeds, nurture them at their own pace, and build
              a personal space for reflection and remembrance.
            </p>
          </div>

          {/* 4 smartphone mockups */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-4">
            {graphics.memoryGarden.map((id, i) => (
              <motion.div
                key={i}
                custom={0.1 + i * 0.1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="relative"
              >
                {/* Phone frame */}
                <div className="relative bg-zinc-950 border-[5px] border-zinc-800 rounded-[22px] overflow-hidden aspect-[9/19] shadow-2xl">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-2.5 bg-zinc-800 rounded-full z-10" />
                  {id === PENDING ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0d1a0e]">
                      <svg className="w-6 h-6 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span className="font-pixeloid-mono text-[7px] text-zinc-700 uppercase tracking-widest text-center px-2">
                        {memoryGardenLabels[i]}
                      </span>
                    </div>
                  ) : (
                    <Image
                      src={driveImage(id)}
                      alt={memoryGardenLabels[i]}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 640px) 45vw, 20vw"
                      unoptimized
                    />
                  )}
                </div>
                <p className="mt-2 font-pixeloid-mono text-[8px] text-zinc-600 text-center uppercase tracking-widest">
                  {memoryGardenLabels[i]}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
