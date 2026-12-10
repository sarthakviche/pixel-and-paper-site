"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const workCategories = [
  {
    title: "Motion",
    description:
      "From SaaS product demos to animated brand films, we create motion that simplifies ideas, captures attention, and drives action.",
    href: "/motion",
    videoSrc: "/videos/motion-bg.mp4",
  },
  {
    title: "Graphics",
    description:
      "Strategic visual design built for social media, campaigns, marketing assets, and brand communication that people actually remember.",
    href: "/graphics",
    videoSrc: "/videos/graphics-bg.mp4",
  },
  {
    title: "Social Media",
    description:
      "Content systems designed around narratives, not trends. Structured campaigns that build consistency, engagement, and brand recall.",
    href: "/social-media",
    videoSrc: "/videos/social-bg.mp4",
  },
] as const;

export default function Work() {
  return (
    <section
      id="work"
      className="relative w-full bg-[#080d08] py-24 overflow-hidden"
      aria-label="Our work categories"
    >
      {/* Background radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(32, 78, 32, 0.8) 0%, transparent 80%)",
          filter: "blur(90px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-[60%] mx-auto">
        {/* Section title */}
        <motion.h2
          className="font-pixeloid-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          Work
        </motion.h2>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {workCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              className="flex flex-col gap-4 group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Card */}
              <Link href={category.href} className="block focus:outline-none">
                <motion.div
                  onMouseEnter={(e) => {
                    const video = e.currentTarget.querySelector("video");
                    if (video) video.play();
                  }}
                  onMouseLeave={(e) => {
                    const video = e.currentTarget.querySelector("video");
                    if (video) {
                      video.pause();
                      video.currentTime = 0;
                    }
                  }}
                  className="
                    relative aspect-[6/7] w-full
                    bg-[#020402] border border-zinc-800 rounded-sm
                    overflow-hidden shadow-lg
                    group-hover:border-hero-green-light
                    transition-all duration-300 ease-out
                    cursor-pointer
                  "
                  whileHover={{
                    scale: 1.02,
                    boxShadow: "0 0 20px rgba(52, 211, 153, 0.15)",
                  }}
                  whileTap={{ scale: 0.99 }}
                >
                  {/* Background video */}
                  <div className="absolute inset-0 w-full h-full">
                    <video
                      src={category.videoSrc}
                      loop
                      muted
                      playsInline
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-90 transition-opacity duration-500"
                    />
                  </div>

                  {/* Bottom gradient fade */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Hover green tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-hero-green-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Category label — bottom left */}
                  <div className="absolute bottom-5 left-5 z-10">
                    <span className="font-pixeloid-bold text-white text-lg sm:text-xl tracking-tight leading-none">
                      {category.title}
                    </span>
                    {/* Underline that animates in on hover */}
                    <div className="mt-1 h-px w-0 bg-[#10b981] group-hover:w-full transition-all duration-500 ease-out" />
                  </div>

                  {/* Arrow — bottom right, appears on hover */}
                  <div className="absolute bottom-5 right-5 z-10 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300">
                    <svg
                      className="w-4 h-4 text-[#10b981]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </motion.div>
              </Link>

              {/* Description */}
              <p className="font-ocra text-[12px] sm:text-[13px] text-hero-text-secondary leading-normal pr-4">
                {category.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
