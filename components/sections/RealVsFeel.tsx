import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";

/** The dark lab band: what the player feels against what the camera and the numbers show. */
export function RealVsFeel({ all = false }: { all?: boolean }) {
  const tech = all ? business.technology : business.technology.slice(0, 5);
  return (
    <section aria-labelledby="real-title" className="plank on-board section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="relative overflow-hidden rounded-card">
          <Photo name="videoReview" sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
        </div>
        <div>
          <SectionHead id="real-title" eyebrow="Inside the lab" title="Real vs. Feel." dark />
          <blockquote className="mt-5 max-w-prose text-lead text-barn">
            <p>
              &ldquo;Many times what a player feels they are doing is, in fact, not what they are actually doing at
              all.&rdquo;
            </p>
            <footer className="mt-2 text-body text-board-muted">Coach Shawn Knott</footer>
          </blockquote>
          <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {tech.map((t, i) => (
              <div key={t.name} className="border-t border-board-muted/25 py-4">
                <dt className="flex items-baseline gap-3 font-display text-[1.375rem] leading-none font-bold text-barn">
                  <span className="text-label font-semibold text-stitch-on-board tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {t.name}
                </dt>
                <dd className="mt-1.5 pl-[1.9rem] text-label text-board-muted tabular-nums">{t.line}</dd>
              </div>
            ))}
          </dl>
          {!all && (
            <Link href="/the-barn" className="text-link mt-6 inline-flex min-h-11 items-center gap-1.5">
              See the barn and the tech <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
