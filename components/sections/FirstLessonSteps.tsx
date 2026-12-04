import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { SectionHead } from "@/components/ui/SectionHead";
import { ExternalLink } from "@/components/ui/ExternalLink";

/** How the first lesson works, in three steps. */
export function FirstLessonSteps() {
  const steps = [
    <ExternalLink key="form" href={business.links.newPlayerForm} className="text-link">
      Fill out the New Player Info Form
    </ExternalLink>,
    <>
      Book your first lesson on{" "}
      <ExternalLink href={business.links.swift} className="text-link" icon={false}>
        Swift
      </ExternalLink>
      : 60 minutes per skill.
    </>,
    <>Show up 15 minutes early with your gear. Coach Shawn evaluates, explains, and you leave with a plan.</>,
  ];
  return (
    <section aria-labelledby="steps-title" className="section border-t border-rule bg-chalk">
      <div className="wrap">
        <SectionHead id="steps-title" eyebrow="Before day one" title="How the first lesson works." />
        <ol className="mt-10 grid gap-4 md:grid-cols-3 lg:mt-12">
          {steps.map((s, i) => (
            <li key={i} className="card flex gap-5 p-6 md:flex-col lg:p-8">
              <span aria-hidden="true" className="font-display text-[4rem] leading-[0.8] font-black text-trim tabular-nums">
                {i + 1}
              </span>
              <p className="text-lead text-ink">{s}</p>
            </li>
          ))}
        </ol>
        <Link href="/first-lesson" className="text-link mt-8 inline-flex min-h-11 items-center gap-1.5">
          Everything to know before day one <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
