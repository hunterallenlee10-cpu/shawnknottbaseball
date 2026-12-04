import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { StitchMark } from "@/components/ui/Icons";

const TIMELINE = [
  "Leonardtown High, 1987 state champions",
  "University of Maryland, Division 1",
  "Baltimore Orioles organization, 1992 to 93",
];

/** "Old school. New school." The prints on the left, the honest pitch on the right. */
export function Differentiator() {
  return (
    <section aria-labelledby="truth-title" className="section overflow-hidden">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto h-[360px] w-full max-w-[440px] sm:h-[440px]">
          <div className="print-frame absolute top-0 left-0 w-[66%] -rotate-3">
            <Photo name="followThrough" sizes="(min-width: 1024px) 300px, 66vw" className="h-auto w-full grayscale" />
          </div>
          <div className="print-frame absolute right-0 bottom-0 w-[46%] rotate-2">
            <Photo name="littleLeague" sizes="(min-width: 1024px) 210px, 46vw" className="h-auto w-full" />
          </div>
        </div>
        <div>
          <SectionHead id="truth-title" eyebrow="Old school. New school." title="The truth about your player." />
          <blockquote className="mt-6 max-w-prose border-l-[3px] border-clay pl-5 text-lead text-ink">
            <p>
              If you want someone to simply tell you how good you are, I&apos;m probably not your guy. If you
              want the truth about what you need to do to reach your true potential, then let&apos;s talk.
              I&apos;m demanding, but I keep it fun.
            </p>
            <footer className="mt-3 text-body text-ink-muted">Coach Shawn Knott</footer>
          </blockquote>
          <ol className="mt-8 max-w-md" aria-label="Coach Shawn's path">
            {TIMELINE.map((t) => (
              <li key={t} className="flex items-center gap-4 border-t border-rule py-3.5 font-semibold text-ink last:border-b">
                <StitchMark className="shrink-0 text-stitch" />
                <span>{t}</span>
              </li>
            ))}
          </ol>
          <Link href="/coach-shawn" className="text-link mt-7 inline-flex min-h-11 items-center gap-1.5">
            Coach Shawn&apos;s full story <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
