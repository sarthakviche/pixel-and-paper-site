"use client";

import Image from "next/image";

/**
 * SubpageBackground — shared atmospheric background for /motion, /graphics, /social-media.
 * Accepts a `variant` prop to slightly shift the glow positions per page
 * so each page feels distinct while sharing the same component.
 */

type Variant = "motion" | "graphics" | "social";

interface SubpageBackgroundProps {
  variant?: Variant;
}

const glowConfigs: Record<Variant, { a: string; b: string }> = {
  motion: {
    a: "top-[10%] left-[-5%] w-[50%] h-[60%] opacity-50",
    b: "bottom-[5%] right-[-5%] w-[45%] h-[55%] opacity-30",
  },
  graphics: {
    a: "top-[-5%] right-[-10%] w-[55%] h-[60%] opacity-60",
    b: "bottom-[-10%] left-[-5%] w-[45%] h-[55%] opacity-40",
  },
  social: {
    a: "top-[5%] right-[-5%] w-[45%] h-[55%] opacity-40",
    b: "bottom-[10%] left-[-10%] w-[50%] h-[60%] opacity-50",
  },
};

export default function SubpageBackground({ variant = "motion" }: SubpageBackgroundProps) {
  const { a, b } = glowConfigs[variant];

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Base colour */}
      <div className="absolute inset-0 bg-[#080d08]" />

      {/* Glow A */}
      <div
        className={`absolute rounded-full ${a}`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(16,185,129,0.22) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      {/* Glow B */}
      <div
        className={`absolute rounded-full ${b}`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(20,55,20,0.45) 0%, transparent 70%)",
          filter: "blur(45px)",
        }}
      />

      {/* Subtle texture overlay */}
      <div className="absolute inset-0">
        <Image
          src="/images/background-blobs.png"
          alt=""
          fill
          priority
          quality={50}
          className="object-cover opacity-[0.08] mix-blend-luminosity"
        />
      </div>
    </div>
  );
}
