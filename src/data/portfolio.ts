/**
 * portfolio.ts — Hand-picked client videos, self-hosted from /public/videos/portfolio.
 *
 * Every file here is a web-optimised copy (H.264, 720p portrait / 720p landscape,
 * faststart) of the full-quality original kept in
 * D:\pixelandpaper\0000_Portfolio Picks\<client>\.
 *
 * To add a video: drop `<slug>.mp4` + `<slug>.jpg` (poster) into
 * public/videos/portfolio/<client>/ and add an entry below. Keep everything < 5 min.
 *
 * Not shown yet (no finished exports in the client folders):
 *   - Riya Gondkar (only raw footage)
 *   - Pune.Itsdesignare, Logo Reveal, Discord UI (no folders)
 */

export interface PortfolioVideo {
  title: string;
  /** Path under /public */
  src: string;
  poster: string;
  /** mm:ss */
  duration: string;
  orientation: "portrait" | "landscape";
}

export interface PortfolioProject {
  client: string;
  tag: string;
  description: string;
  videos: PortfolioVideo[];
}

const v = (
  client: string,
  slug: string,
  title: string,
  duration: string,
  orientation: PortfolioVideo["orientation"],
): PortfolioVideo => ({
  title,
  src: `/videos/portfolio/${client}/${slug}.mp4`,
  poster: `/videos/portfolio/${client}/${slug}.jpg`,
  duration,
  orientation,
});

// ─────────────────────────────────────────────────────────────────────────────
//  SOCIAL MEDIA — portrait reels
// ─────────────────────────────────────────────────────────────────────────────

export const socialProjects: PortfolioProject[] = [
  {
    client: "Ganesh Menon",
    tag: "Creator Reels · Talking head + motion graphics",
    description:
      "Founder-led reels on agencies, outreach and AI — punchy hooks, kinetic captions and custom motion-graphic inserts that turn talking-head content into scroll-stoppers.",
    videos: [
      v("ganesh-menon", "reel-05-ai-in-2026", "What to do in 2026", "0:55", "portrait"),
      v("ganesh-menon", "reel-09-scale-an-agency", "Scale an Agency", "0:56", "portrait"),
      v("ganesh-menon", "reel-aug03-linkedin-outreach", "LinkedIn Outreach System", "0:59", "portrait"),
    ],
  },
  {
    client: "Meghana K",
    tag: "Podcast Reels · How to Become The Intern",
    description:
      "An episodic podcast-clip series — branded episode cards, clean captioning and conversational pacing that keeps a two-person chat engaging in under a minute.",
    videos: [
      v("meghana-k", "intern-reel-02", "The Intern — Reel 02", "0:55", "portrait"),
      v("meghana-k", "intern-reel-08", "The Intern — Episode 8", "0:53", "portrait"),
      v("meghana-k", "intern-reel-11", "The Intern — Episode 10", "0:53", "portrait"),
    ],
  },
  {
    client: "Tanmay Jain",
    tag: "Creator Reels · Finance explainers",
    description:
      "Hook-first finance reels that pair on-camera delivery with B-roll and data graphics to make topics like credit scores easy to follow.",
    videos: [
      v("tanmay-jain", "hook-01-credit-score", "Credit Score, Decoded", "0:37", "portrait"),
      v("tanmay-jain", "hook-03", "Hook 03", "0:33", "portrait"),
    ],
  },
  {
    client: "Korii Matcha",
    tag: "Product Reel · F&B",
    description:
      "A slow, tactile product reel for a matcha brand — macro pours, a calm green palette and a clean brand sign-off.",
    videos: [
      v("korii-matcha", "dirty-matcha", "Dirty Matcha", "0:45", "portrait"),
    ],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
//  MOTION — landscape films & explainers
// ─────────────────────────────────────────────────────────────────────────────

export const motionProjects: PortfolioProject[] = [
  {
    client: "Eximple",
    tag: "Explainers · Brand films · Culture series",
    description:
      "An ongoing video partnership with a trade-tech startup — from animated product explainers to founder stories, employer-brand films and the Humans of Exim interview series.",
    videos: [
      v("eximple", "what-is-eximple-explainer", "What is Eximple? — Motion Explainer", "1:13", "landscape"),
      v("eximple", "brand-film-global-trade", "Global Trade, Simplified — Brand Film", "0:53", "landscape"),
      v("eximple", "this-is-us-story", "This Is Us — Brand Story", "2:03", "landscape"),
      v("eximple", "life-at-eximple-trailer", "Life at Eximple — Trailer", "1:12", "landscape"),
      v("eximple", "humans-of-exim-ep1", "Humans of Exim — Episode 1", "3:24", "landscape"),
      v("eximple", "agri-meet-and-greet", "Agri Meet & Greet", "0:38", "landscape"),
    ],
  },
];
