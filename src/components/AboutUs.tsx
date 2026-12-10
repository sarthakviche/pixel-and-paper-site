"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { team, driveImage, PENDING } from "@/data/media";

const teamMembers = [
  { name: "Sarthak Viche",  role: "Co-Founder & Strategy",  driveId: team.sarthak },
  { name: "Porus Nagare",   role: "Co-Founder & Strategy",  driveId: team.porus },
  { name: "Mukta Desai",    role: "Graphic Design Lead",     driveId: team.mukta },
] as const;

/** Avatar shown when driveId is still PENDING. */
function AvatarPlaceholder() {
  return (
    <svg
      className="w-16 h-16 text-[#080d08]/30 group-hover:text-[#080d08]/40 group-hover:scale-105 transition-all duration-300"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    </svg>
  );
}

export default function AboutUs() {
  return (
    <section
      id="about-us"
      className="relative w-full bg-[#e1e3db] py-20 overflow-hidden"
      aria-label="About Us and Team"
    >
      <div className="w-[60%] mx-auto">

        {/* About subsection */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 md:gap-16 pb-20 border-b border-[#080d08]/10">
          <div className="flex-1 max-w-2xl">
            <motion.h2
              className="font-pixeloid-bold text-3xl sm:text-4xl md:text-5xl text-[#080d08] leading-tight tracking-tight mb-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              About us
            </motion.h2>
            <motion.div
              className="font-ocra text-[13px] sm:text-[14px] md:text-[15px] text-[#283828] leading-[1.8] flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            >
              <p>
                Pixel &amp; Paper was founded on a simple belief: great brands are built through great storytelling.
              </p>
              <p>
                We partner with startups, SaaS companies, and growing businesses to create motion, design, and content that work together as a cohesive system. Every project is driven by strategy, executed with creativity, and built to leave a lasting impression.
              </p>
            </motion.div>
          </div>

          {/* Logo accent */}
          <motion.div
            className="flex-shrink-0 self-center md:self-start md:mt-4 relative w-16 h-12"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <Image src="/images/logo.png" alt="Pixel & Paper logo" fill className="object-contain opacity-85" />
          </motion.div>
        </div>

        {/* Team subsection */}
        <div className="pt-20">
          <motion.h3
            className="font-pixeloid-bold text-2xl sm:text-3xl md:text-4xl text-[#080d08] tracking-tight mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            Team
          </motion.h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12">
            {teamMembers.map((member, idx) => {
              const hasDrivePhoto = member.driveId !== PENDING;
              return (
                <motion.div
                  key={member.name}
                  className="flex flex-col gap-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: "easeOut" }}
                >
                  {/* Photo / placeholder */}
                  <div className="relative w-full aspect-[4/5] bg-[#cbd0c5] border-2 border-[#080d08]/80 rounded-sm shadow-inner flex items-center justify-center overflow-hidden group">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-grid-pattern transition-opacity duration-300 pointer-events-none" />

                    {hasDrivePhoto ? (
                      <Image
                        src={driveImage(member.driveId)}
                        alt={member.name}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 80vw, 30vw"
                        unoptimized // Drive URLs bypass Next.js image optimisation
                      />
                    ) : (
                      <AvatarPlaceholder />
                    )}
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-1 pl-1">
                    <span className="font-pixeloid text-[12px] sm:text-[13px] text-[#080d08] font-bold">
                      {member.name}
                    </span>
                    <span className="font-ocra text-[10px] sm:text-[11px] text-[#556955] uppercase tracking-wider">
                      {member.role}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
