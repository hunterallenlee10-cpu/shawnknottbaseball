import Link from "next/link";
import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { hittingFaqs } from "@/lib/faqs";
import { byId } from "@/lib/testimonials";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Block } from "@/components/templates/Block";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("hitting");

/** "The basics of hitting are always worked on", his list. */
const BASICS = [
  "Picking good pitches to hit",
  "Hitting the ball hard",
  "Hitting the ball where it’s pitched",
  "Good timing and balance",
  "Patience and pitch count strategy",
  "Game situations",
];

const MEASURE = [
  { name: "HitTrax", text: "Exit velocity, launch angle, distance, point of impact, play outcome and strike zone analysis, shown right after each swing." },
  { name: "Viewpoint and Edgertronic", text: "High-speed video from several angles, so the hitter sees what the swing really does." },
  { name: "Blast Motion", text: "A bat sensor that measures the swing itself." },
];

export default function HittingPage() {
  const mullins = byId("mullins");
  const allan = byId("allan");
  return (
    <InnerPage
      page="hitting"
      photoPosition="object-[50%_55%]"
      intro={
        <p>
          Baseball and fastpitch softball hitting lessons, 30 or 60 minutes, at {business.owner}&rsquo;s barn in{" "}
          {business.location.display}. Ages 8 and up, measured on HitTrax and high-speed video.
        </p>
      }
      faqs={hittingFaqs}
      plan="hitting"
      planTitle="Plan a first hitting lesson."
      planText={
        <p>
          Book 60 minutes the first time so Coach Shawn can assess and get reps. Baseball or softball, tell him where your
          hitter is and he gets your plan by text.
        </p>
      }
    >
      <section aria-labelledby="swinger-title" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <SectionHead id="swinger-title" eyebrow="Hitter vs. swinger" title="Hitting is about making adjustments." />
            <div className="prose-skb mt-6 max-w-prose">
              <p>
                &ldquo;Those that learn to make them get better faster and learn to not make the same mistakes over and
                over. I teach my hitters to overcome their weaknesses and become confident at the plate. Hitters must
                learn to quiet the mind, have a plan and square the ball up and drive the baseball consistently.&rdquo;
              </p>
              <p>
                &ldquo;There are so many things that can be wrong with a swing. If you are not careful trying to fix
                things, you will bog down your hitter with too many cues and too many &lsquo;negatives&rsquo;...
                Programming proper movements and then being aware of and &lsquo;feeling&rsquo; the right things
                matter.&rdquo;
              </p>
            </div>
            <div className="mt-8">
              <Quote>I will help them learn to become a &lsquo;hitter&rsquo; vs. a &lsquo;swinger&rsquo;.</Quote>
            </div>
          </div>
          <div className="lg:pt-24">
            <h3 className="font-display text-h3 font-bold text-ink">The basics, always worked on</h3>
            <ul className="mt-4 border-t border-rule">
              {BASICS.map((b) => (
                <li key={b} className="flex items-center gap-4 border-b border-rule py-3.5 text-lead text-ink">
                  <span aria-hidden="true" className="h-0.5 w-5 shrink-0 bg-clay" />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ink-muted">The mental game of hitting is always a focus.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="measure-title" className="plank on-board">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card lg:order-2">
            <Photo name="rotationDrill" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[50%_40%]" />
          </div>
          <div>
            <SectionHead
              id="measure-title"
              eyebrow="What we measure"
              title="Real numbers on every swing."
              lead={<p>The same technology used by pro and college programs, so a hitter learns the why behind the swing.</p>}
              dark
            />
            <dl className="mt-8 border-t border-board-muted/30">
              {MEASURE.map((m) => (
                <div key={m.name} className="grid gap-1 border-b border-board-muted/30 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-semibold text-barn">{m.name}</dt>
                  <dd className="text-board-muted">{m.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <Block
        id="softball-title"
        eyebrow="Fastpitch softball and catching"
        title="Softball hitters and catchers train here too."
        media={<PlaceholderPhoto label="Fastpitch softball or catching lesson" className="aspect-[4/3]" />}
      >
        <p>
          Hitting lessons cover baseball and fastpitch softball. Catching lessons cover baseball and softball catchers.
          Same barn, same technology, same one on one attention.
        </p>
        <p>
          <PlanButton plan="softball" className="text-link inline-flex min-h-11 items-center">
            Plan a softball hitting lesson
          </PlanButton>
          <span aria-hidden="true" className="mx-3 text-rule">|</span>
          <PlanButton plan="catching" className="text-link inline-flex min-h-11 items-center">
            Plan a catching lesson
          </PlanButton>
        </p>
      </Block>

      <section aria-labelledby="younger-hitters-title" className="section bg-chalk">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="print-frame rotate-[-1deg]">
            <Photo name="campHitter" sizes="(min-width: 1024px) 560px, 100vw" className="h-auto w-full" />
          </div>
          <div>
            <SectionHead
              id="younger-hitters-title"
              eyebrow="Younger hitters"
              title="First things first."
              lead={
                <p>
                  &ldquo;Everyone wants to mash, but you have to keep &lsquo;first things first&rsquo; and develop the
                  hitter.&rdquo; Coach Shawn trains hitters from age 8 and keeps it fun, without burying them in cues.
                </p>
              }
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="hit-results-title" className="section">
        <div className="wrap">
          <SectionHead id="hit-results-title" eyebrow="Hitting results" title="Ask the hitting families." />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <TestimonialCard t={mullins} full />
            <TestimonialCard t={allan} full />
          </div>
          <p className="mt-4 text-label text-ink-muted">
            From the SKB testimonials page.{" "}
            <Link href="/results?filter=hitting" className="text-link">
              More hitting results
            </Link>
          </p>
        </div>
      </section>
    </InnerPage>
  );
}
