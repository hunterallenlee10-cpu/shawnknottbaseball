import Image from "next/image";
import Link from "next/link";
import { business, keepTogether, smsBody, smsHref } from "@/lib/business";
import { photos } from "@/lib/photos";
import { pages, PROGRAM_PAGES, NAV_PAGES } from "@/lib/pages";
import { IS_LIVE } from "@/lib/site";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

export function Footer() {
  const linkCls = "inline-flex min-h-10 items-center hover:text-trim hover:underline underline-offset-4";
  return (
    <footer data-site-footer className="border-t border-rule bg-chalk">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] lg:py-20">
        <div>
          <div className="flex items-center gap-4">
            <Image src={photos.logo.src} alt={photos.logo.alt} width={72} height={72} className="size-[72px]" />
            <div>
              <p className="font-display text-h3 font-extrabold">{business.legalName}</p>
              <p className="text-ink-muted">
                {business.location.display} · {keepTogether(business.location.county)}
              </p>
            </div>
          </div>
          <a
            href={business.phone.tel}
            className="mt-8 inline-block font-display text-h2 font-extrabold tracking-[0.01em] tabular-nums hover:text-trim"
          >
            {business.phone.display}
          </a>
          <ul className="mt-3 space-y-1">
            <li>
              <a href={smsHref(smsBody.general)} className="text-link">
                Text Coach Shawn
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="text-link break-all">
                {business.email}
              </a>
            </li>
            <li className="pt-1 text-ink-muted">{business.hours}</li>
          </ul>
          <div className="mt-6 flex gap-2">
            <a
              href={business.links.facebook}
              {...ext}
              aria-label="Shawn Knott Baseball Academy on Facebook (opens in a new tab)"
              className="inline-flex size-11 items-center justify-center rounded-card border border-rule text-ink hover:border-trim hover:text-trim"
            >
              <FacebookIcon />
            </a>
            <a
              href={business.links.instagram}
              {...ext}
              aria-label="Shawn Knott Baseball Academy on Instagram (opens in a new tab)"
              className="inline-flex size-11 items-center justify-center rounded-card border border-rule text-ink hover:border-trim hover:text-trim"
            >
              <InstagramIcon />
            </a>
          </div>
        </div>

        <nav aria-label="Training programs">
          <p className="eyebrow text-ink-muted">Training</p>
          <ul className="mt-3">
            <li>
              <Link href="/training" className={linkCls}>
                All training programs
              </Link>
            </li>
            {PROGRAM_PAGES.map((k) => (
              <li key={k}>
                <Link href={pages[k].path} className={linkCls}>
                  {pages[k].nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer">
          <p className="eyebrow text-ink-muted">The academy</p>
          <ul className="mt-3">
            {[...NAV_PAGES, "contact" as const].map((k) => (
              <li key={k}>
                <Link href={pages[k].path} className={linkCls}>
                  {pages[k].nav}
                </Link>
              </li>
            ))}
            <li>
              <a href={business.links.swift} {...ext} className={linkCls}>
                Already a player? Book on Swift
                <NewTab />
              </a>
            </li>
            <li>
              <a href={business.links.newPlayerForm} {...ext} className={linkCls}>
                New Player Info Form
                <NewTab />
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-rule">
        <div className="wrap flex flex-col gap-1 py-6 text-label text-ink-muted sm:flex-row sm:justify-between">
          <p>© 2026 {business.legalName}</p>
          {!IS_LIVE && <p>Concept preview by Lee Enterprises Unlimited.</p>}
        </div>
      </div>
    </footer>
  );
}
