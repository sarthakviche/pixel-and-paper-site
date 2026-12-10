import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pixel & Paper — Creative Studio",
  description:
    "Pixel & Paper is a creative studio specializing in motion design, graphics, and social media content. From paper to pixel — we bring ideas to life.",
  keywords: [
    "Pixel & Paper",
    "creative studio",
    "motion design",
    "graphics",
    "social media",
    "portfolio",
  ],
  authors: [{ name: "Pixel & Paper" }],
  robots: "index, follow",
  openGraph: {
    title: "Pixel & Paper — Creative Studio",
    description: "From Paper to Pixel. Motion, Graphics & Social Media.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0f0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
