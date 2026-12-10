"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "HOME", href: "/" },
  { label: "CONTACT", href: "/#contact" },
] as const;

export default function SubpageNavbar() {
  return (
    <motion.header
      className="relative z-50 w-full pt-6 pb-4 md:pt-9 bg-[#080d08]/50 backdrop-blur-md border-b border-zinc-900/30"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="w-[60%] mx-auto flex items-center justify-between gap-4">
        {/* ── Logo ── */}
        <Link
          href="/"
          className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-hero-green-light rounded-sm"
          aria-label="Pixel & Paper — Home"
        >
          {/* qp symbol */}
          <div className="relative w-[185px] h-[46px] md:w-[220px] md:h-[55px] flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Pixel & Paper"
              fill
              className="object-contain opacity-90 group-hover:opacity-100 transition-opacity duration-300"
              priority
            />
          </div>
        </Link>

        {/* ── Navigation Capsule ── */}
        <nav aria-label="Detail page navigation">
          <ul className="flex items-center rounded-full border border-hero-nav-border bg-[#030603]/70 backdrop-blur-sm overflow-hidden">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={[
                    "block font-ocra text-[11px] md:text-[13px] tracking-widest",
                    "px-6 py-3 md:px-8 md:py-3.5",
                    "text-[#FFFFFF] hover:text-white hover:bg-zinc-900",
                    "transition-all duration-200 ease-out",
                    "focus:outline-none focus-visible:ring-inset focus-visible:ring-1 focus-visible:ring-hero-green-light",
                    i < navLinks.length - 1
                      ? "border-r border-hero-nav-border"
                      : "",
                  ].join(" ")}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
}
