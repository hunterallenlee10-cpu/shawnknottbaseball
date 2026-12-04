import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/business";
import { Photo } from "@/components/ui/Photo";

/** Real proof inside the first two phone screens: a named family and the Orioles print. */
export function ProofStrip() {
  return (
    <section aria-labelledby="proof-title" className="border-b border-rule bg-chalk">
      <h2 id="proof-title" className="sr-only">
        What families say about Coach Shawn
      </h2>
      <div className="wrap grid items-center gap-10 py-14 md:grid-cols-[1fr_auto] lg:gap-20 lg:py-20">
        <figure>
          <svg width="44" height="34" viewBox="0 0 44 34" aria-hidden="true" className="text-stitch">
            <path d="M2 32V19C2 8 8 2 18 1v7c-5 1-8 4-8 10h8v14zm24 0V19c0-11 6-17 16-18v7c-5 1-8 4-8 10h8v14z" fill="currentColor" />
          </svg>
          <blockquote className="mt-4 max-w-[30ch] font-display text-h2 leading-[1.02] font-extrabold text-ink">
            <p>Coach Shawn is completely on another level with his instruction. I tell everyone I meet about him!</p>
          </blockquote>
          <figcaption className="mt-5 text-ink">
            <span className="font-semibold">Lenwood Faulcon</span>
            <span className="text-ink-muted">, Dad, Waldorf, MD</span>
          </figcaption>
          <Link href="/results" className="text-link mt-6 inline-flex min-h-11 items-center gap-1.5">
            Read every family&apos;s story <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </figure>
        <figure className="flex items-center gap-5 md:block md:w-[220px]">
          <div className="print-frame w-[120px] shrink-0 -rotate-2 md:w-full">
            <Photo name="oriolesPortrait" sizes="(min-width: 768px) 220px, 120px" quality={75} className="h-auto w-full grayscale-[15%]" />
          </div>
          <figcaption className="md:mt-5">
            <p className="font-semibold text-ink">Coach Shawn, Bluefield Orioles, 1992 to 93</p>
            <p className="mt-1 text-label text-ink-muted">{business.reviews.facebook}</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
