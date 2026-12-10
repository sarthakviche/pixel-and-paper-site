/**
 * media.ts — Single source of truth for all external media.
 *
 * HOW TO ADD YOUR FILES
 * ─────────────────────
 * Google Drive:
 *   1. Upload to the correct folder (see UPLOAD GUIDE below)
 *   2. Right-click → Share → "Anyone with the link" → Copy link
 *   3. Extract the FILE_ID from the URL:
 *      https://drive.google.com/file/d/FILE_ID/view
 *   4. Paste the FILE_ID into the string below (replace "TODO_DRIVE_ID_...")
 *
 * YouTube:
 *   1. Upload video as Unlisted on YouTube
 *   2. Copy the VIDEO_ID from the URL: https://youtu.be/VIDEO_ID
 *   3. Paste into the string below (replace "TODO_YT_ID_...")
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * GOOGLE DRIVE UPLOAD GUIDE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * Create this exact folder tree in your Google Drive:
 *
 * 📁 PnP Portfolio — Media
 * ├── 📁 01_social-media
 * │   ├── 📁 riya-gondkar
 * │   │   ├── reel-riya-01.mp4     → socialMedia.riyaGondkar[0]
 * │   │   ├── reel-riya-02.mp4     → socialMedia.riyaGondkar[1]
 * │   │   └── reel-riya-03.mp4     → socialMedia.riyaGondkar[2]
 * │   ├── 📁 meghana-kumthekar
 * │   │   ├── reel-meghana-01.mp4  → socialMedia.meghanaKumthekar[0]
 * │   │   ├── reel-meghana-02.mp4  → socialMedia.meghanaKumthekar[1]
 * │   │   └── reel-meghana-03.mp4  → socialMedia.meghanaKumthekar[2]
 * │   └── 📁 kori-matcha
 * │       ├── reel-kori-01.mp4     → socialMedia.koriMatcha[0]
 * │       └── reel-kori-02.mp4     → socialMedia.koriMatcha[1]
 * │
 * ├── 📁 02_motion
 * │   ├── 📁 eximple
 * │   │   └── motion-eximple.mp4   → motion.eximple  (OR use YouTube — see below)
 * │   ├── 📁 pune-itsdesignare
 * │   │   ├── reel-designare-01.mp4 → motion.puneItsdesignare[0]
 * │   │   ├── reel-designare-02.mp4 → motion.puneItsdesignare[1]
 * │   │   └── reel-designare-03.mp4 → motion.puneItsdesignare[2]
 * │   ├── 📁 logo-reveal
 * │   │   └── logo-reveal.mp4      → motion.logoReveal  (OR use YouTube)
 * │   └── 📁 discord-ui
 * │       └── discord-ui.mp4       → motion.discordUi   (OR use YouTube)
 * │
 * ├── 📁 03_graphics
 * │   ├── 📁 eximple
 * │   │   ├── post-trade-finance.jpg       → graphics.eximplePosts[0]
 * │   │   ├── post-digitisation.jpg        → graphics.eximplePosts[1]
 * │   │   ├── post-made-in-india.jpg       → graphics.eximplePosts[2]
 * │   │   ├── post-results.jpg             → graphics.eximplePosts[3]
 * │   │   ├── post-meet-rajesh.jpg         → graphics.eximplePosts[4]
 * │   │   ├── post-flow-comparison.jpg     → graphics.eximplePosts[5]
 * │   │   ├── post-partnership.jpg         → graphics.eximplePosts[6]
 * │   │   └── post-agri-trade.jpg          → graphics.eximplePosts[7]
 * │   ├── 📁 yakshagana
 * │   │   ├── spread-01.jpg                → graphics.yakshagana[0]
 * │   │   ├── spread-02.jpg                → graphics.yakshagana[1]
 * │   │   ├── spread-03.jpg                → graphics.yakshagana[2]
 * │   │   ├── spread-04.jpg                → graphics.yakshagana[3]
 * │   │   └── spread-05.jpg                → graphics.yakshagana[4]
 * │   └── 📁 memory-garden
 * │       ├── screen-welcome.jpg           → graphics.memoryGarden[0]
 * │       ├── screen-questionnaire.jpg     → graphics.memoryGarden[1]
 * │       ├── screen-food-diary.jpg        → graphics.memoryGarden[2]
 * │       └── screen-congratulations.jpg   → graphics.memoryGarden[3]
 * │
 * └── 📁 04_team
 *     ├── photo-sarthak.jpg               → team.sarthak
 *     ├── photo-porus.jpg                 → team.porus
 *     └── photo-mukta.jpg                 → team.mukta
 *
 * FILE SPECS
 * ──────────
 *  Portrait videos (reels): 1080 × 1920, MP4 H.264, ≤ 50 MB
 *  Landscape videos:        1920 × 1080, MP4 H.264, ≤ 200 MB  (prefer YouTube for these)
 *  Post images (square):    1080 × 1080, JPEG 85%, ≤ 500 KB
 *  Booklet spreads:         2480 × 1754 (A3 landscape), JPEG 85%, ≤ 1 MB
 *  App screenshots:         1080 × 1920, JPEG 85%, ≤ 500 KB
 *  Team photos:             800 × 1000, JPEG 85%, ≤ 300 KB
 */

// ─── Helpers ─────────────────────────────────────────────────────────────────

/** Converts a Drive file ID into an embeddable iframe src. */
export function driveEmbed(id: string): string {
  return `https://drive.google.com/file/d/${id}/preview`;
}

/** Converts a Drive file ID into a direct image src (works for JPG/PNG). */
export function driveImage(id: string): string {
  return `https://drive.google.com/uc?export=view&id=${id}`;
}

/** Returns a YouTube nocookie embed URL. */
export function youtubeEmbed(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

// ─── Sentinel ────────────────────────────────────────────────────────────────

/**
 * Use this constant as the ID value while a file hasn't been uploaded yet.
 * Components check for this and render a "coming soon" placeholder instead
 * of a broken embed.
 */
export const PENDING = "__PENDING__" as const;
export type DriveId = string;

// ─────────────────────────────────────────────────────────────────────────────
//  SOCIAL MEDIA
// ─────────────────────────────────────────────────────────────────────────────

export const socialMedia = {
  riyaGondkar: {
    client: "Riya Gondkar",
    projectType: "Reels",
    duration: "30–60 sec",
    description:
      "Short-form portrait reels crafted for Riya's personal brand — combining trending audio, tight editing, and a consistent visual identity that drives engagement.",
    driveIds: [
      PENDING, // reel-riya-01.mp4  → Upload to: 01_social-media/riya-gondkar/
      PENDING, // reel-riya-02.mp4
      PENDING, // reel-riya-03.mp4
    ] satisfies DriveId[],
  },

  meghanaKumthekar: {
    client: "Meghana Kumthekar",
    projectType: "Reels",
    duration: "30–60 sec",
    description:
      "A series of reels for Meghana's content channel, focused on lifestyle and storytelling with motion-forward transitions and branded typography.",
    driveIds: [
      PENDING, // reel-meghana-01.mp4  → Upload to: 01_social-media/meghana-kumthekar/
      PENDING, // reel-meghana-02.mp4
      PENDING, // reel-meghana-03.mp4
    ] satisfies DriveId[],
  },

  koriMatcha: {
    client: "Kori Matcha",
    projectType: "Reels",
    duration: "30–60 sec",
    description:
      "Product-focused reels for a matcha brand — minimal aesthetic, slow reveals, and a calm color palette that matches the product's identity.",
    driveIds: [
      PENDING, // reel-kori-01.mp4  → Upload to: 01_social-media/kori-matcha/
      PENDING, // reel-kori-02.mp4
    ] satisfies DriveId[],
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
//  MOTION
// ─────────────────────────────────────────────────────────────────────────────

export const motion = {
  eximple: {
    client: "Eximple",
    projectName: "What is Eximple?",
    duration: "1 min",
    description:
      "An explainer video that breaks down Eximple's platform in under 60 seconds — simplifying a complex B2B product into a clear, compelling narrative for investors and buyers.",
    /**
     * This is a landscape explainer — use YouTube for better quality and controls.
     * Upload to YouTube as Unlisted, then paste the video ID here.
     * Alternatively upload to: 02_motion/eximple/motion-eximple.mp4 and use driveId.
     */
    youtubeId: PENDING as DriveId, // YouTube video ID  e.g. "dQw4w9WgXcQ"
    driveId: PENDING as DriveId,   // fallback Drive ID (only needed if not using YouTube)
  },

  puneItsdesignare: {
    client: "Pune.Itsdesignare",
    projectName: "Informative Reels",
    duration: "30–45 sec",
    description:
      "A set of informative portrait reels for a design community account — combining motion typography and illustration to make educational content scroll-stopping.",
    driveIds: [
      PENDING, // reel-designare-01.mp4  → Upload to: 02_motion/pune-itsdesignare/
      PENDING, // reel-designare-02.mp4
      PENDING, // reel-designare-03.mp4
    ] satisfies DriveId[],
  },

  logoReveal: {
    client: "Personal / Dummy Project",
    projectName: "Logo Reveal",
    duration: "45 sec",
    description:
      "A kinetic logo reveal sequence combining particle effects, masking, and sound design — built as a standalone brand asset.",
    youtubeId: PENDING as DriveId, // Prefer YouTube for landscape videos
    driveId: PENDING as DriveId,   // → Upload to: 02_motion/logo-reveal/logo-reveal.mp4
  },

  discordUi: {
    client: "Personal / Dummy Project",
    projectName: "Discord UI Update",
    duration: "30 sec",
    description:
      "A product UI animation simulating Discord's redesigned interface — screen motion, component transitions, and micro-interactions.",
    youtubeId: PENDING as DriveId, // Prefer YouTube for landscape videos
    driveId: PENDING as DriveId,   // → Upload to: 02_motion/discord-ui/discord-ui.mp4
  },
} as const;

// ─────────────────────────────────────────────────────────────────────────────
//  GRAPHICS
// ─────────────────────────────────────────────────────────────────────────────

export const graphics = {
  /**
   * Eximple LinkedIn post images.
   * Order matches the 8-card grid in /graphics.
   * → Upload to: 03_graphics/eximple/
   */
  eximplePosts: [
    PENDING, // post-trade-finance.jpg    card 1
    PENDING, // post-digitisation.jpg     card 2
    PENDING, // post-made-in-india.jpg    card 3
    PENDING, // post-results.jpg          card 4
    PENDING, // post-meet-rajesh.jpg      card 5
    PENDING, // post-flow-comparison.jpg  card 6
    PENDING, // post-partnership.jpg      card 7
    PENDING, // post-agri-trade.jpg       card 8
  ] satisfies DriveId[],

  /**
   * Yakshagana booklet page spreads (carousel slides).
   * → Upload to: 03_graphics/yakshagana/
   */
  yakshagana: [
    PENDING, // spread-01.jpg
    PENDING, // spread-02.jpg
    PENDING, // spread-03.jpg
    PENDING, // spread-04.jpg
    PENDING, // spread-05.jpg
  ] satisfies DriveId[],

  /**
   * Memory Garden app screenshots — shown in smartphone mockups.
   * → Upload to: 03_graphics/memory-garden/
   */
  memoryGarden: [
    PENDING, // screen-welcome.jpg
    PENDING, // screen-questionnaire.jpg
    PENDING, // screen-food-diary.jpg
    PENDING, // screen-congratulations.jpg
  ] satisfies DriveId[],
} as const;

// ─────────────────────────────────────────────────────────────────────────────
//  TEAM
// ─────────────────────────────────────────────────────────────────────────────

export const team = {
  sarthak: PENDING as DriveId, // photo-sarthak.jpg → Upload to: 04_team/
  porus: PENDING as DriveId,   // photo-porus.jpg
  mukta: PENDING as DriveId,   // photo-mukta.jpg
} as const;
