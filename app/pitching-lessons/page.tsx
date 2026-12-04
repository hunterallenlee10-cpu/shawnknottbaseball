import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { pitchingFaqs } from "@/lib/faqs";
import { ARM_NOTE } from "@/lib/finder";
import { byId } from "@/lib/testimonials";
import { Photo } from "@/components/ui/Photo";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { StitchMark } from "@/components/ui/Icons";
import { Block } from "@/components/templates/Block";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("pitching");

/** His list, from the Hitting & Pitching page, in his order. */
const WORK_ON = [
  "Throwing strikes",
  "Throwing with intent",
  "Getting on top and putting hitters away",
  "Spotting up the fastball",
  "Mixing pitches and keeping hitters off balance",
  "Refining and shaping off-speed pitches",
  "Pitch shaping with TrackMan",
  "Holding runners",
  "“Pitching backwards” and other higher level approaches",
  "Arm care and a proper warm-up",
];

export default function PitchingPage() {
  const emory = byId("emory");
  return (
    <InnerPage
      page="pitching"
      photoPosition="object-[50%_30%] lg:object-[50%_55%]"
      split
      intro={
        <p>
          One on one pitching lessons, 30 or 60 minutes, at {business.owner}&rsquo;s barn in {business.location.display}.
          Ages 8 and up, from rec ball to college, taught by Coach Shawn, a{" "}
          {business.credentialLine.replace(/^Former/, "former")}.
        </p>
      }
      faqs={pitchingFaqs}
      plan="pitching"
      planTitle="Plan a first pitching lesson."
      planText={
        <p>
          Book 60 minutes the first time so Coach Shawn can assess and get reps. Tell him what is going on and he gets
          your plan by text.
        </p>
      }
    >
      <section aria-labelledby="work-title" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead
              id="work-title"
              eyebrow="What we work on"
              title="Everything you would want and expect."
              lead={
                <p>
                  &ldquo;Pitching is arguably the most demanding position on the field, mentally and physically. Bad and
                  inefficient pitching mechanics will keep you from throwing strikes consistently.&rdquo;
                </p>
              }
            />
            <div className="mt-8">
              <Quote>The goal is pain-free, consistent, power pitching.</Quote>
            </div>
            <ul className="mt-10 flex flex-wrap gap-3" aria-label="Certifications">
              {business.certifications.map((c) => (
                <li key={c} className="inline-flex items-center gap-2 font-semibold text-ink">
                  <BadgeCheck size={20} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <ol className="border-t border-rule" aria-label="What a pitching lesson covers">
            {WORK_ON.map((w, i) => (
              <li key={w} className="flex items-baseline gap-5 border-b border-rule py-4">
                <span className="w-8 shrink-0 font-display text-h3 font-extrabold text-trim tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lead text-ink">{w}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="pain-title" className="plank on-board">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-24">
          <div>
            <SectionHead id="pain-title" eyebrow="Arm and shoulder pain" title="Find what may be contributing." dark />
            <div className="mt-6 max-w-prose space-y-4 text-lead text-board-muted">
              <p>
                In his words: &ldquo;The arm/shoulder injury epidemic is out of control and continues to haunt pitchers
                and position players year after year. Pitchers are chasing velo too young and with dangerous throwing
                mechanics.&rdquo;
              </p>
              <p>
                &ldquo;I will look at everything and discover what may be causing your pain and sapping your
                power.&rdquo;
              </p>
            </div>
          </div>
          <div className="self-end rounded-card border border-board-muted/30 bg-board-800 p-6 lg:p-8">
            <p className="flex items-center gap-3 font-semibold text-barn">
              <StitchMark className="text-stitch-on-board" />
              Before the first lesson
            </p>
            {/* DRAFT: confirm wording (ARM_NOTE in lib/finder.ts) */}
            <p className="mt-4 text-lead text-barn">{ARM_NOTE}</p>
            <Link href="/arm-care-plus" className="mt-6 inline-flex min-h-11 items-center font-semibold text-barn underline decoration-stitch-on-board underline-offset-4">
              How Arm Care Plus helps pitchers
            </Link>
          </div>
        </div>
      </section>

      <Block
        id="shaping-title"
        eyebrow="Pitch shaping"
        title="See every pitch, then shape it."
        media={
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-print">
            <Photo name="videoReview" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[50%_30%]" />
          </div>
        }
        mediaFirst
      >
        <p>
          TrackMan gives pitch metrics and several camera angles of the delivery: the same technology used by pro and
          college programs. &ldquo;It allows me to teach the basics of what is known as &lsquo;pitch shaping&rsquo;. This
          helps make all of the pitches in their arsenal much sharper, more deceptive and ultimately harder to hit.&rdquo;
        </p>
        <p>
          The mental game is part of every lesson. &ldquo;You must develop a &lsquo;Big League&rsquo; mindset where you
          are calm, methodical, relentless and literally &lsquo;unshakable&rsquo; in the face of adversity.&rdquo;
        </p>
      </Block>

      <section aria-labelledby="younger-title" className="section bg-chalk">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHead
              id="younger-title"
              eyebrow="Younger pitchers"
              title="Good habits before hard throwing."
              lead={
                <p>
                  Coach Shawn trains pitchers from age 8, with the same focus on mechanics, strikes and a proper
                  warm-up. Every player is different: &ldquo;every flower in the field blooms when it&rsquo;s
                  ready.&rdquo;
                </p>
              }
            />
          </div>
          <div className="grid grid-cols-5 items-end gap-4">
            <div className="print-frame col-span-2 rotate-[-2deg]">
              <Photo name="throwingDrill" sizes="(min-width: 1024px) 260px, 40vw" className="h-auto w-full" />
            </div>
            <div className="print-frame col-span-3 rotate-[1.5deg]">
              <Photo name="youthPitcher" sizes="(min-width: 1024px) 400px, 60vw" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="emory-title" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHead id="emory-title" eyebrow="From a college pitcher" title="From control issues to comfortable on the mound." />
          <div>
            <TestimonialCard t={emory} full />
            <p className="mt-4 text-label text-ink-muted">
              From the SKB testimonials page.{" "}
              <Link href="/results?filter=pitching" className="text-link">
                More pitching results
              </Link>
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
