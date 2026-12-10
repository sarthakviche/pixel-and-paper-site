"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

// ── Inline SVG icons — no missing image deps ──────────────────────────────

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Contact() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#080d08] pt-24 pb-20 overflow-hidden border-t border-zinc-900"
      aria-label="Contact information and form"
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 right-0 w-[45%] h-[55%] pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-[60%] mx-auto flex flex-col gap-16">
        {/* Header */}
        <div className="flex flex-col gap-4">
          <motion.h2
            className="font-pixeloid-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Let&apos;s Build Something Memorable.
          </motion.h2>
          <motion.p
            className="font-ocra text-[13px] sm:text-[14px] md:text-[15px] text-hero-text-secondary leading-[1.7] max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            Whether you&apos;re launching a product, building a brand, or rethinking your content strategy, we&apos;d love to hear what you&apos;re working on.
          </motion.p>
        </div>

        {/* Content layout */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-20">

          {/* Left: Socials + Numbers */}
          <div className="flex flex-col sm:flex-row lg:flex-col justify-between sm:gap-12 gap-8 lg:gap-12">

            {/* Social links */}
            <div className="flex flex-col gap-5">
              <span className="font-pixeloid-mono text-[10px] tracking-wider text-hero-text-secondary uppercase">
                Socials
              </span>
              <div className="flex flex-col gap-4">
                <a
                  href="https://instagram.com/pixelandpaper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group w-fit focus:outline-none"
                >
                  <InstagramIcon className="w-5 h-5 flex-shrink-0 text-zinc-500 group-hover:text-white transition-colors duration-300" />
                  <span className="font-pixeloid text-[12px] sm:text-[13px] text-hero-text-primary group-hover:text-white transition-colors duration-300">
                    @pixelandpaper
                  </span>
                </a>

                <a
                  href="https://linkedin.com/company/pixelandpaper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group w-fit focus:outline-none"
                >
                  <LinkedInIcon className="w-5 h-5 flex-shrink-0 text-zinc-500 group-hover:text-white transition-colors duration-300" />
                  <span className="font-pixeloid text-[12px] sm:text-[13px] text-hero-text-primary group-hover:text-white transition-colors duration-300">
                    Pixel &amp; Paper
                  </span>
                </a>
              </div>
            </div>

            {/* Phone numbers — update these with real numbers */}
            <div className="flex flex-col gap-4">
              <span className="font-pixeloid-mono text-[10px] tracking-wider text-hero-text-secondary uppercase">
                Numbers
              </span>
              <div className="flex flex-col gap-2 font-pixeloid text-[12px] sm:text-[13px] text-hero-text-primary">
                {/* TODO: replace with real phone numbers */}
                <span>+91 XXXXX XXXXX</span>
                <span>+91 XXXXX XXXXX</span>
              </div>
            </div>
          </div>

          {/* Right: Email form */}
          <div className="flex-1 max-w-xl flex flex-col gap-5">
            <span className="font-pixeloid text-[13px] sm:text-[14px] text-white">
              Mail us
            </span>
            <form onSubmit={handleSubmit} className="flex items-stretch gap-3 w-full">
              <label htmlFor="email-input" className="sr-only">
                Enter your email address
              </label>
              <input
                id="email-input"
                type="email"
                required
                placeholder={submitted ? "Thanks for reaching out!" : "hello@pixelandpaper.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitted}
                className="
                  flex-1 font-ocra text-[11px] sm:text-[12px] text-white placeholder-zinc-600
                  bg-[#030603] border border-zinc-800 focus:border-hero-green-light rounded-sm
                  px-4 py-3 sm:px-5 sm:py-3.5 outline-none transition-all duration-300
                  disabled:text-[#10b981] disabled:border-[#10b981]/50
                "
              />
              <button
                type="submit"
                aria-label="Send email"
                disabled={submitted}
                className="
                  w-12 sm:w-14 bg-zinc-900 border border-zinc-800
                  hover:bg-hero-green-dark hover:border-hero-green-light
                  text-white flex items-center justify-center rounded-sm
                  transition-all duration-300
                  disabled:bg-[#10b981]/10 disabled:border-[#10b981]/50 disabled:text-[#10b981]
                "
              >
                {submitted ? (
                  <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                )}
              </button>
            </form>
          </div>

          {/* Accent logo */}
          <div className="hidden lg:flex items-end justify-end pl-8">
            <div className="relative w-16 h-12 opacity-30">
              <Image src="/images/logo.png" alt="" fill className="object-contain" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-zinc-900 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-pixeloid text-[9px] tracking-wide text-zinc-600">
            &copy; {new Date().getFullYear()} Pixel &amp; Paper. All rights reserved.
          </span>
          <span className="font-pixeloid text-[9px] tracking-wide text-zinc-600 flex items-center gap-1">
            Made with <span className="text-red-500 animate-pulse">&hearts;</span> by team.
          </span>
        </div>
      </div>
    </section>
  );
}
