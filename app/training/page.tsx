import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Skill } from "@/lib/finder";
import type { PhotoKey } from "@/lib/photos";
import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { trainingFaqs } from "@/lib/faqs";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { PlaceholderPhoto } from "@/components/ui/PlaceholderPhoto";
import { SectionHead } from "@/components/ui/SectionHead";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("training");

type Row = {
  href?: string;
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  plan: Skill;
  photo?: PhotoKey;
  pos?: string;
  placeholder?: string;
};

const ROWS: Row[] = [
  {
    href: "/pitching-lessons",
    eyebrow: "Private lessons, 30 or 60 minutes",
    title: "Pitching lessons",
    text: "Throwing strikes, throwing with intent and commanding every pitch, with arm care and a proper warm-up built in. TrackMan gives pitch metrics and several camera angles of the delivery.",
    points: [...business.certifications, "Ages 8 and up through college"],
    plan: "pitching",
    photo: "pitcherLegLift",
    pos: "object-[50%_35%]",
  },
  {
    href: "/hitting-lessons",
    eyebrow: "Baseball and fastpitch softball",
    title: "Hitting lessons",
    text: "Square the ball up, use the whole field and learn the why behind every part of the swing. HitTrax measures each rep and Viewpoint captures video from several angles.",
    points: ["HitTrax exit velocity and launch angle", "Blast Motion bat sensor", "Become a hitter, not a swinger"],
    plan: "hitting",
    photo: "teeWork",
    pos: "object-[50%_55%]",
  },
  {
    href: "/arm-care-plus",
    eyebrow: `Player development, ${business.armCarePlus.year}`,
    title: "Arm Care Plus",
    text: "Arm care and athletic lifting for pitchers and hitters. Players learn to use the lower half to take stress off the elbow and shoulder, and learn how to work out.",
    points: [business.armCarePlus.season, business.armCarePlus.frequency, business.armCarePlus.groups],
    plan: "armcare",
    photo: "medBall",
    pos: "object-[50%_30%]",
  },
  {
    href: "/hittrax-games",
    eyebrow: "Small groups and BP nights",
    title: "HitTrax games",
    text: "3v3 and 4v4 games in big league parks on the HitTrax simulator. Parents can play with or against the kids. Plus BP Days and Nuke Nights for players 11 and up.",
    points: ["Think Top Golf", "Bring a bat and helmet", "Register ahead, no drop-ins"],
    plan: "hittrax",
    photo: "hittraxGroup",
    pos: "object-[50%_40%]",
  },
  {
    href: "/video-analysis",
    eyebrow: "Online or in person",
    title: "Video analysis",
    text: "Film the angles Coach Shawn asks for. He sends back a 5 to 15 minute breakdown, talking you through it with highlighting and markup tools.",
    points: [business.videoAnalysis.singleLabel, business.videoAnalysis.comboLabel, "In person at a different price"],
    plan: "video",
    photo: "videoReview",
    pos: "object-[50%_30%]",
  },
  {
    eyebrow: "Private lessons, 30 or 60 minutes",
    title: "Catching and fastpitch softball",
    text: "Catching lessons for baseball and softball, and fastpitch softball hitting, one on one in the barn. Infield, outfield and the mental game are covered too.",
    points: ["Baseball and softball catching", "Fastpitch softball hitting", "Small groups on request"],
    plan: "catching",
    placeholder: "Catching or softball lesson in the barn",
  },
];

function ProgramRow({ row, index }: { row: Row; index: number }) {
  const flip = index % 2 === 1;
  const id = `program-${index}`;
  return (
    <li className="grid items-center gap-8 border-t border-rule py-12 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:gap-14 lg:py-16">
      <div className={`lg:col-span-6 ${flip ? "lg:order-2" : ""}`}>
        {row.photo ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-print">
            <Photo name={row.photo} fill sizes="(min-width: 1024px) 560px, 100vw" className={`object-cover ${row.pos ?? ""}`} />
          </div>
        ) : (
          <PlaceholderPhoto label={row.placeholder ?? row.title} className="aspect-[4/3]" />
        )}
      </div>
      <div className="lg:col-span-6">
        <p className="eyebrow">{row.eyebrow}</p>
        <h3 id={id} className="mt-2 font-display text-h2 font-extrabold text-ink">
          {row.href ? (
            <Link href={row.href} className="hover:text-trim">
              {row.title}
            </Link>
          ) : (
            row.title
          )}
        </h3>
        <p className="mt-4 max-w-prose text-lead text-ink-muted">{row.text}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {row.points.map((p) => (
            <li key={p} className="chip">
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <PlanButton plan={row.plan}>Plan this</PlanButton>
          {row.href && (
            <Link href={row.href} className="text-link inline-flex min-h-11 items-center gap-1.5">
              {row.title} details
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

/** Off until Coach Shawn supplies lesson prices. Renders nothing while business.pricing.enabled is false. */
function PricingBlock() {
  const pricing = business.pricing as { enabled: boolean; lessons: readonly { length: string; from: number }[] };
  if (!pricing.enabled || pricing.lessons.length === 0) return null;
  return (
    <section aria-labelledby="pricing-title" className="section">
      <div className="wrap">
        <SectionHead id="pricing-title" eyebrow="Lesson rates" title="Private lesson rates." />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pricing.lessons.map((l) => (
            <li key={l.length} className="card p-6">
              <p className="font-semibold text-ink">{l.length}</p>
              <p className="mt-1 font-display text-h2 font-extrabold text-trim">from ${l.from}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function TrainingPage() {
  return (
    <InnerPage
      page="training"
      photoPosition="object-[50%_12%]"
      intro={
        <p>
          Private pitching, hitting and catching lessons, Arm Care Plus, HitTrax games and video analysis, all at{" "}
          {business.owner}&rsquo;s {business.location.facilityShort} white barn in {business.location.display}. Ages
          8 and up.
        </p>
      }
      faqs={trainingFaqs}
      planTitle="Not sure which one fits?"
      planText={<p>Answer four quick questions and Coach Shawn gets your plan by text. Nothing is sent until you hit send.</p>}
    >
      <section aria-labelledby="programs-title" className="section">
        <div className="wrap">
          <SectionHead
            id="programs-title"
            eyebrow="Six ways in"
            title="Every program, one barn."
            lead="Most players start with a 60 minute private lesson so Coach Shawn can assess and get reps. The programs build on it."
          />
          <ol className="mt-12 lg:mt-16" aria-label="Training programs">
            {ROWS.map((r, i) => (
              <ProgramRow key={r.title} row={r} index={i} />
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="membership-title" className="pb-16 lg:pb-24">
        <div className="wrap">
          <div className="card grid gap-6 border-l-4 border-l-trim p-8 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:p-12">
            <div>
              <p className="eyebrow">Memberships, new</p>
              {/* DRAFT: membership details. Confirm what a membership includes. */}
              <h2 id="membership-title" className="mt-2 font-display text-h2 font-extrabold text-ink">
                Train consistently, develop more.
              </h2>
              <p className="mt-4 max-w-prose text-lead text-ink-muted">
                Three months at a time. &ldquo;Take the guesswork out of it. Commit, train and develop.&rdquo; Ask Coach
                Shawn what a membership includes.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <PlanButton plan="">Ask about memberships</PlanButton>
            </div>
          </div>
        </div>
      </section>

      <PricingBlock />
    </InnerPage>
  );
}
