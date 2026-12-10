"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function WhatWeDo() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#e1e3db] py-20 overflow-hidden"
      aria-label="What we do"
    >
      <div className="w-[60%] mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-12 md:gap-16 lg:gap-20">

        {/* Left: text */}
        <div className="flex-1 max-w-2xl text-left">
          <motion.h2
            className="font-pixeloid text-4xl sm:text-6xl md:text-7xl text-[#080d08] leading-tight tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            What we do?
          </motion.h2>

          <motion.p
            className="font-ocra text-[16px] sm:text-[18px] md:text-[20px] text-[#283828] leading-[1.3] tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          >
            Pixel &amp; Paper helps brands communicate with clarity through motion graphics, visual design, and social media strategy. We combine storytelling with execution to create content that doesn&apos;t just look good, but leaves a lasting impression.
          </motion.p>
        </div>

        {/* Right: overlapping image panels */}
        <div className="relative w-[280px] h-[220px] sm:w-[350px] sm:h-[260px] md:w-[300px] md:h-[230px] lg:w-[360px] lg:h-[270px] xl:w-[420px] xl:h-[325px] flex-shrink-0 mt-8 md:mt-4">

          {/* Back panel */}
          <motion.div
            className="absolute left-0 bottom-0 w-[55%] h-[70%] border border-[#080d08]/20 rounded-sm shadow-md overflow-hidden bg-[#d6d8d0]"
            initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            whileHover={{ scale: 1.03, zIndex: 10, transition: { duration: 0.2 } }}
          >
            <Image
              src="/images/what-we-do-1.jpg"
              alt="Motion showcase"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 150px, 220px"
            />
          </motion.div>

          {/* Middle panel */}
          <motion.div
            className="absolute right-[15%] bottom-[10%] w-[50%] h-[65%] border border-[#080d08]/20 rounded-sm shadow-lg overflow-hidden bg-[#cbd0c5]"
            initial={{ opacity: 0, scale: 0.8, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 4 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
            whileHover={{ scale: 1.03, zIndex: 10, transition: { duration: 0.2 } }}
          >
            <Image
              src="/images/what-we-do-2.jpg"
              alt="Graphics showcase"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 150px, 200px"
            />
          </motion.div>

          {/* Top-right panel */}
          <motion.div
            className="absolute right-0 top-4 w-[30%] h-[40%] border border-[#080d08]/20 rounded-sm shadow-lg overflow-hidden bg-[#b9bfb3]"
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.35, ease: "easeOut" }}
            whileHover={{ scale: 1.05, zIndex: 10, transition: { duration: 0.2 } }}
          >
            <Image
              src="/images/what-we-do-3.jpg"
              alt="Social media showcase"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100px, 130px"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
