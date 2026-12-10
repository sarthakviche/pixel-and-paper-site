"use client";

import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Pixel & Paper hero"
      className="relative w-full min-h-screen bg-black overflow-hidden"
    >
      <Image
        src="/images/desktop-2.gif"
        alt=""
        fill
        priority
        unoptimized
        className="object-cover w-full h-full"
      />
    </section>
  );
}
