import type { Metadata } from "next";
import { pages, type PageKey } from "./pages";
import { IS_LIVE, absoluteUrl } from "./site";

/** Per-page metadata: title, description, self-referencing canonical and Open Graph. */
export function pageMetadata(key: PageKey): Metadata {
  const p = pages[key];
  const url = absoluteUrl(p.path);
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    robots: IS_LIVE ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      url,
      title: p.title,
      description: p.description,
      siteName: "Shawn Knott Baseball Academy",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description },
  };
}
