import { CalendarDays, Users } from "lucide-react";
import Link from "next/link";
import { business } from "@/lib/business";
import { byId } from "@/lib/testimonials";
import { pageMetadata } from "@/lib/meta";
import { hittraxFaqs } from "@/lib/faqs";
import { Photo } from "@/components/ui/Photo";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { PlanButton } from "@/components/ui/PlanButton";
import { SectionHead } from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("hittrax");

const METRICS = ["Exit velocity", "Launch angle", "Distance", "Point of impact", "Play outcome", "Strike zone analysis", "High-speed video"];

// DRAFT: confirm current schedule for the occasional event nights.
const OTHER_NIGHTS = ["Father vs Son Night", "Coaches vs Coaches Night", "Winter tournaments"];

export default function HitTraxPage() {
  return (
    <InnerPage
      page="hittrax"
      split
      photoPosition="object-[50%_20%]"
      intro={
        <p>
          Small-group HitTrax games and BP nights at {business.owner}&rsquo;s barn in {business.location.display}. Play
          3v3 or 4v4 in big league parks on the HitTrax simulator, then grab a spot on Swift.
        </p>
      }
      faqs={hittraxFaqs}
      plan="hittrax"
      planTitle="Get a game on the calendar."
      planText={<p>Tell Coach Shawn who is playing and he gets back to you by text, or book a spot directly on Swift.</p>}
    >
      <section aria-labelledby="games-title" className="section">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead
              id="games-title"
              eyebrow="3v3 and 4v4 HitTrax games"
              title="Pick a big league park and play."
              lead={
                <p>
                  Small-group games on the HitTrax simulator in big league stadiums. Parents can play with or against the
                  kids. Think Top Golf.
                </p>
              }
            />
            <ul className="mt-6 space-y-2 text-lead text-ink">
              <li className="flex items-center gap-3">
                <Users size={20} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
                Teams of 3 or 4
              </li>
              <li className="flex items-center gap-3">
                <span aria-hidden="true" className="h-0.5 w-5 bg-clay" />
                Bring a bat and helmet
              </li>
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PlanButton plan="hittrax">Plan a game night</PlanButton>
              <ExternalLink href={business.links.swift} className="text-link inline-flex min-h-11 items-center">
                Book a game on Swift
              </ExternalLink>
            </div>
          </div>
          <div className="print-frame rotate-[1deg]">
            <Photo name="hittraxScreen" sizes="(min-width: 1024px) 620px, 100vw" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="metrics-title" className="border-y border-rule bg-chalk py-12">
        <div className="wrap">
          <h2 id="metrics-title" className="eyebrow">
            Shown after every swing
          </h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 font-display text-h3 font-bold text-ink">
            {METRICS.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="bp-title" className="plank on-board">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-24">
          <div>
            <SectionHead
              id="bp-title"
              eyebrow="BP Days and Nuke Nights"
              title="Lots of reps."
              lead={<p>Hitting groups off the {business.bpMachines.join(" and ")} machines, tees and coach toss. Perfect for getting primed for spring tryouts.</p>}
              dark
            />
          </div>
          <dl className="grid content-start gap-px overflow-hidden rounded-card bg-board-muted/20 sm:grid-cols-2">
            {[
              ["Ages", "11 and up"],
              ["Machines", business.bpMachines.join(", ")],
              ["Sign up", "Register ahead, space is limited"],
              ["Drop-ins", "None"],
            ].map(([k, v]) => (
              <div key={k} className="bg-board-800 p-5">
                <dt className="text-label font-semibold tracking-[0.08em] text-stitch-on-board uppercase">{k}</dt>
                <dd className="mt-1 text-lead text-barn">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="other-title" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHead
            id="other-title"
            eyebrow="Other nights"
            title="Now and then, something different."
            lead={<p>Event nights come up through the year. Follow along on Facebook or ask Coach Shawn what is next.</p>}
          />
          <ul className="border-t border-rule">
            {OTHER_NIGHTS.map((o) => (
              <li key={o} className="flex items-center gap-4 border-b border-rule py-4 text-lead font-semibold text-ink">
                <CalendarDays size={22} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
                {o}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="family-title" className="section bg-chalk">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead id="family-title" eyebrow="From a Southern Maryland family" title="&ldquo;The barn is AWESOME too!&rdquo;" />
          <div>
            <TestimonialCard t={byId("collins")} full />
            <p className="mt-4 text-label text-ink-muted">
              From the SKB testimonials page.{" "}
              <Link href="/results?filter=hitting" className="text-link">
                More hitting results
              </Link>
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
