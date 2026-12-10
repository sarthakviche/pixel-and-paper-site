import type { NextConfig } from "next";
import fs from "fs";
import path from "path";

// ── Asset copy on Next.js start / build ────────────────────────────────────
// Copies source assets from the repo root into public/ so they are served
// statically. This is the single place this logic lives — page.tsx must NOT
// duplicate it.
try {
  const destDir = path.join(process.cwd(), "public", "images");
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

  const fontDestDir = path.join(process.cwd(), "public", "fonts");
  if (!fs.existsSync(fontDestDir)) fs.mkdirSync(fontDestDir, { recursive: true });

  const copies: Array<[string, string]> = [
    // [source, destination]
    [
      path.join(process.cwd(), "Desktop - 2.gif"),
      path.join(destDir, "desktop-2.gif"),
    ],
    [
      path.join(process.cwd(), "Assets_hero Section", "gradient.png"),
      path.join(destDir, "hero-bg.png"),
    ],
    [
      path.join(process.cwd(), "Assets_hero Section", "Logo.png"),
      path.join(destDir, "logo.png"),
    ],
    [
      path.join(process.cwd(), "pixeloid-font", "OCRAEXT.TTF"),
      path.join(fontDestDir, "OCRAEXT.ttf"),
    ],
  ];

  for (const [src, dest] of copies) {
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  }

  // What We Do images 1–3
  const wwdSrc = path.join(process.cwd(), "Assets_hero Section", "What We Do");
  for (const name of ["1.jpg", "2.jpg", "3.jpg"]) {
    const src = path.join(wwdSrc, name);
    const dest = path.join(destDir, `what-we-do-${name}`);
    if (fs.existsSync(src)) fs.copyFileSync(src, dest);
  }
} catch (err) {
  console.error("[next.config] Asset copy failed:", err);
}

// ──────────────────────────────────────────────────────────────────────────

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Allow Google Drive image serving
    remotePatterns: [
      {
        protocol: "https",
        hostname: "drive.google.com",
        pathname: "/uc/**",
      },
    ],
  },
};

export default nextConfig;
