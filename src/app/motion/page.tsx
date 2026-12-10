"use client";

import { motion as fm } from "framer-motion";
import SubpageNavbar from "@/components/SubpageNavbar";
import SubpageBackground from "@/components/SubpageBackground";
import PortfolioVideoPlayer from "@/components/PortfolioVideoPlayer";
import { motionProjects } from "@/data/portfolio";

// ── Shared animation variant ──────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

// ── Project header block ──────────────────────────────────────────────────
interface ProjectHeaderProps {
  num: string;
  tag: string;
  title: string;
  client: string;
  description: string;
}

function ProjectHeader({ num, tag, title, client, description }: ProjectHeaderProps) {
  return (
    <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-6">
      <div className="flex items-baseline gap-6">
        <span className="font-pixeloid-bold text-5xl sm:text-6xl text-hero-text-secondary">
          {num}.
        </span>
        <div className="flex flex-col gap-1.5">
          <span className="font-pixeloid text-[9px] uppercase tracking-widest text-[#10b981]">
            {tag}
          </span>
          <h2 className="font-pixeloid-bold text-xl sm:text-2xl text-white">
            {title ? `${client} — ${title}` : client}
          </h2>
        </div>
      </div>
      <p className="font-ocra text-[11px] sm:text-[12px] text-hero-text-secondary max-w-xl leading-relaxed">
        {description}
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export default function MotionPage() {
  return (
    <main className="relative min-h-screen bg-[#080d08] text-white overflow-x-hidden selection:bg-[#10b981]/25 selection:text-white">
      <SubpageBackground variant="motion" />
      <SubpageNavbar />

      <div className="relative z-10 w-[60%] mx-auto pt-16 pb-32 flex flex-col gap-24">

        {/* Page header */}
        <fm.div
          className="max-w-xl flex flex-col gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-pixeloid-bold text-4xl sm:text-5xl tracking-tight leading-none text-white">
            Motion
          </h1>
          <p className="font-ocra text-[12px] sm:text-[13px] text-hero-text-secondary leading-relaxed">
            Explainers, product demos, animated reels, and brand films — motion that makes ideas impossible to ignore.
          </p>
        </fm.div>

        {/* Projects */}
        <div className="flex flex-col gap-28">
          {motionProjects.map((project, pIdx) => {
            const portrait = project.videos[0]?.orientation === "portrait";
            const grid = portrait
              ? project.videos.length === 1
                ? "grid-cols-1 max-w-xs"
                : project.videos.length === 2
                  ? "grid-cols-1 sm:grid-cols-2 max-w-2xl"
                  : "grid-cols-1 sm:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2";
            return (
              <section
                key={project.client}
                className={`flex flex-col gap-8 ${pIdx < motionProjects.length - 1 ? "pb-16 border-b border-zinc-900" : ""}`}
              >
                <ProjectHeader
                  num={String(pIdx + 1)}
                  tag={project.tag}
                  client={project.client}
                  title=""
                  description={project.description}
                />
                <div className={`grid gap-6 ${grid}`}>
                  {project.videos.map((video, vIdx) => (
                    <fm.div
                      key={video.src}
                      className={!portrait && vIdx === 0 && project.videos.length > 2 ? "md:col-span-2" : ""}
                      custom={0.1 + (vIdx % 3) * 0.1}
                      variants={fadeUp}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                    >
                      <PortfolioVideoPlayer video={video} />
                    </fm.div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
