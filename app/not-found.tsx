import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pages, PROGRAM_PAGES } from "@/lib/pages";
import { business } from "@/lib/business";
import { PlanButton } from "@/components/ui/PlanButton";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Shawn Knott Baseball Academy" },
  robots: { index: false, follow: true },
};

/** A real 404 (Next returns the 404 status for this page). */
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="bg-barn">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:py-28">
        <div>
          <p className="eyebrow">Error 404</p>
          <h1 id="nf-title" className="mt-3 font-display text-h1 font-black text-ink">
            Foul ball. That page isn&rsquo;t here.
          </h1>
          <p className="mt-6 max-w-prose text-lead text-ink-muted">
            The page may have moved when the site was rebuilt. Plan a first lesson, head home, or call or text Coach Shawn
            at{" "}
            <a href={business.phone.tel} className="text-link whitespace-nowrap">
              {business.phone.display}
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <PlanButton />
            <Link href="/" className="text-link inline-flex min-h-11 items-center">
              Back to the home page
            </Link>
          </div>
        </div>
        <nav aria-labelledby="nf-links" className="lg:pt-6">
          <h2 id="nf-links" className="eyebrow">
            Maybe you were looking for
          </h2>
          <ul className="mt-4 border-t border-rule">
            {[...PROGRAM_PAGES, "firstLesson" as const, "coach" as const].map((k) => (
              <li key={k}>
                <Link href={pages[k].path} className="flex min-h-12 items-center justify-between gap-4 border-b border-rule py-3 font-semibold text-ink hover:text-trim">
                  {pages[k].nav}
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
