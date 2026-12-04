import Link from "next/link";
import { SOURCE_LINE, byId } from "@/lib/testimonials";
import { SectionHead } from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { RailControls } from "./RailControls";

/** A horizontal scroll-snap rail of real testimonials. */
export function TestimonialRail({ ids, title = "In their own words.", eyebrow = "Southern Maryland families" }: { ids: string[]; title?: string; eyebrow?: string }) {
  const railId = "rail-" + ids.join("-").slice(0, 24);
  return (
    <section aria-labelledby="rail-title" className="section overflow-hidden bg-chalk">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="rail-title" eyebrow={eyebrow} title={title} />
          <RailControls target={railId} />
        </div>
      </div>
      <div className="wrap mt-10">
        <ul
          id={railId}
          tabIndex={0}
          aria-label="Testimonials, scroll sideways"
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 md:-mx-10 md:scroll-px-10 md:px-10"
        >
          {ids.map((id) => (
            <li key={id} className="w-[85%] shrink-0 snap-start sm:w-[420px]">
              <TestimonialCard t={byId(id)} className="bg-barn" />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-label text-ink-muted">
          {SOURCE_LINE}{" "}
          <Link href="/results" className="text-link">
            Read every family&apos;s story
          </Link>
        </p>
      </div>
    </section>
  );
}
