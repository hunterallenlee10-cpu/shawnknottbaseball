import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { bigShoulders, publicSans } from "@/lib/fonts";
import { IS_LIVE, SITE_URL } from "@/lib/site";
import { Nav } from "@/components/site/Nav";
import { StickyBar } from "@/components/site/StickyBar";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { PlannerHost } from "@/components/planner/PlannerHost";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Shawn Knott Baseball Academy",
  robots: IS_LIVE ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3EFE6",
  viewportFit: "cover",
};

/** Stitch and Sign plays once per session. The flag is set after it has played. */
const stitchScript = `try{var d=document.documentElement;if(sessionStorage.getItem("skb-stitch")){d.classList.add("stitch-seen")}else{sessionStorage.setItem("skb-stitch","1");setTimeout(function(){d.classList.add("stitch-seen")},2200)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${publicSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: stitchScript }} />
      </head>
      <body className="min-h-svh pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-card focus:bg-trim focus:px-4 focus:py-3 focus:font-semibold focus:text-chalk"
        >
          Skip to main content
        </a>
        <Nav />
        <ViewTransition>
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
        </ViewTransition>
        <Footer />
        <StickyBar />
        <BackToTop />
        <PlannerHost />
        {/* Vercel serves the analytics script; locally it would only 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
