/**
 * JSON-LD builders. Facts come only from lib/business.ts. No street address, and never
 * aggregateRating or review markup: testimonials stay plain attributed text.
 */
import { business } from "./business";
import { pages, PROGRAM_PAGES, type PageKey } from "./pages";
import { photos, HERO_PHOTO } from "./photos";
import { absoluteUrl } from "./site";

type Json = Record<string, unknown>;

const ACADEMY_ID = absoluteUrl("/#academy");
const PERSON_ID = absoluteUrl("/coach-shawn#shawn-knott");

const areaServed = business.areaServed.map((name) => ({ "@type": "AdministrativeArea", name }));

const address = {
  "@type": "PostalAddress",
  addressLocality: business.location.locality,
  addressRegion: business.location.region,
  postalCode: business.location.postalCode,
  addressCountry: business.location.country,
};

/** A short reference to the academy, enough to stand alone on pages without the full block. */
const academyRef = {
  "@type": "SportsActivityLocation",
  "@id": ACADEMY_ID,
  name: business.name,
  telephone: business.phone.e164,
  url: absoluteUrl("/"),
  address,
};

export function academy(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    "@id": ACADEMY_ID,
    name: business.name,
    legalName: business.legalName,
    description: pages.home.description,
    telephone: business.phone.e164,
    email: business.email,
    url: absoluteUrl("/"),
    logo: absoluteUrl(photos.logo.src),
    // TODO: swap HERO_PHOTO for 01 once the file is supplied (lib/photos.ts).
    image: [absoluteUrl(photos[HERO_PHOTO].src), absoluteUrl(photos.barnExterior.src)],
    address,
    areaServed,
    sameAs: [business.links.facebook, business.links.instagram],
    founder: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: business.ownerName,
      jobTitle: business.ownerJobTitle,
    },
    foundingDate: String(business.since),
  };
}

export function person(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: business.ownerName,
    jobTitle: business.ownerJobTitle,
    description: `${business.credentialLine}. ${business.experience.years}.`,
    url: absoluteUrl(pages.coach.path),
    image: absoluteUrl(photos.campHitter.src),
    worksFor: academyRef,
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "University of Maryland, College Park" },
      { "@type": "CollegeOrUniversity", name: "La Salle University" },
    ],
    award: business.coaching.award,
    hasCredential: business.certifications.map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
    knowsAbout: ["Baseball pitching", "Baseball hitting", "Fastpitch softball hitting", "Arm care"],
    sameAs: [business.links.facebook, business.links.instagram],
  };
}

const SERVICE_TYPE: Partial<Record<PageKey, string>> = {
  pitching: "Private baseball pitching lessons",
  hitting: "Private baseball and fastpitch softball hitting lessons",
  armcare: "Arm care and athletic lifting program",
  hittrax: "HitTrax simulator games and batting practice nights",
  video: "Online pitching and hitting video analysis",
};

export function service(key: PageKey): Json {
  const p = pages[key];
  const out: Json = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.nav,
    serviceType: SERVICE_TYPE[key],
    description: p.description,
    url: absoluteUrl(p.path),
    image: absoluteUrl(photos[p.photo].src),
    provider: academyRef,
    areaServed,
  };
  if (key === "video") {
    // DRAFT: confirm the Special Limited Offer is still running. Offers appear here and nowhere else.
    const v = business.videoAnalysis;
    out.offers = [
      { "@type": "Offer", name: "Online video analysis, one skill", price: String(v.single), priceCurrency: "USD", url: absoluteUrl(p.path) },
      { "@type": "Offer", name: "Online video analysis, hitting and pitching", price: String(v.combo), priceCurrency: "USD", url: absoluteUrl(p.path) },
    ];
  }
  return out;
}

export function breadcrumbs(trail: PageKey[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((k, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: pages[k].nav,
      item: absoluteUrl(pages[k].path),
    })),
  };
}

/** Which blocks each page carries, besides its breadcrumbs. */
export function pageSchemas(key: PageKey): Json[] {
  if (key === "home" || key === "contact") return [academy()];
  if (key === "coach") return [person()];
  if (PROGRAM_PAGES.includes(key)) return [service(key)];
  return [];
}
