// Asset copying is handled once in next.config.ts — do not duplicate here.
import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import Work from "@/components/Work";
import AboutUs from "@/components/AboutUs";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d08] selection:bg-[#10b981]/25 selection:text-white">
      <Hero />
      <WhatWeDo />
      <Work />
      <AboutUs />
      <Contact />
    </main>
  );
}
