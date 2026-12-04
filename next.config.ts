import type { NextConfig } from "next";

const isLive = process.env.NEXT_PUBLIC_SITE_MODE === "live";

/** Page-by-page 301s from the old Wix addresses (SEO-LAUNCH.md). Harmless in demo mode. */
const wixRedirects: [string, string][] = [
  ["/coaching-and-teaching-experience", "/coach-shawn"],
  ["/playing-experience", "/coach-shawn"],
  ["/about", "/coach-shawn"],
  ["/life-lessons", "/coach-shawn"],
  ["/hitting-philopsophy", "/hitting-lessons"],
  ["/develop-the-athlete-weekly-classes", "/arm-care-plus"],
  ["/about-3", "/hittrax-games"],
  ["/about-7", "/video-analysis"],
  ["/skills-assessment", "/first-lesson"],
  ["/coming-soon-01", "/first-lesson"],
  ["/safety", "/first-lesson"],
  ["/info-sheet", "/first-lesson"],
  ["/rates", "/training"],
  ["/past-customers", "/results"],
  ["/indoor-facility", "/the-barn"],
  ["/photo-gallery", "/the-barn"],
  ["/contact-info", "/contact"],
  ["/stop-dipping-your-shoulder", "/pitching-lessons"],
  // DRAFT: ask if the store and members content continue
  ["/merchandise", "/"],
  ["/premium-content-members-only", "/"],
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
    deviceSizes: [384, 640, 750, 828, 1080, 1200, 1600, 1920, 2560],
    imageSizes: [48, 64, 96, 128, 192, 256, 320],
  },
  async headers() {
    if (isLive) return [];
    // Demo mode: every response (pages, images, files) carries noindex.
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return wixRedirects.map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
  },
};

export default nextConfig;
