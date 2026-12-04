import Link from "next/link";
import type { Skill } from "@/lib/finder";
import type { PhotoKey } from "@/lib/photos";
import { business } from "@/lib/business";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { SectionHead } from "@/components/ui/SectionHead";

type Tile = {
  href: string;
  title: string;
  note: string;
  photo: PhotoKey;
  plan: Skill;
  area: string;
  pos?: string;
  tag?: string;
};

const TILES: Tile[] = [
  {
    href: "/pitching-lessons",
    title: "Pitching lessons",
    note: "Strikes, intent, command and arm care, one on one.",
    photo: "pitcherLegLift",
    plan: "pitching",
    area: "lg:col-span-5 lg:row-span-2",
    pos: "object-[50%_35%]",
    tag: business.certifications[0],
  },
  {
    href: "/hitting-lessons",
    title: "Hitting lessons",
    note: "Baseball and fastpitch softball, measured on HitTrax.",
    photo: "teeWork",
    plan: "hitting",
    area: "lg:col-span-7",
    pos: "object-[50%_55%]",
  },
  {
    href: "/hittrax-games",
    title: "HitTrax games",
    note: "3v3 and 4v4 in big league parks. Think Top Golf.",
    photo: "hittraxGroup",
    plan: "hittrax",
    area: "lg:col-span-4",
    pos: "object-[50%_40%]",
  },
  {
    href: "/arm-care-plus",
    title: "Arm Care Plus",
    note: "Arm care and athletic lifting, 2x a week.",
    photo: "medBall",
    plan: "armcare",
    area: "lg:col-span-3 lg:row-span-2",
    pos: "object-[50%_30%]",
    tag: "5th year, Sept to Feb",
  },
  {
    href: "/video-analysis",
    title: "Video analysis",
    note: "Film the angles he asks for. Get a marked-up breakdown back.",
    photo: "videoReview",
    plan: "video",
    area: "lg:col-span-9",
    // Tight on the screen so it reads differently from the full photo in Real vs. Feel just below.
    pos: "object-[50%_22%]",
    tag: "$55 per skill online",
  },
];

/** Five programs, five tiles of unequal size. Each links to its page and can open the planner. */
export function TrainingBento() {
  return (
    <section aria-labelledby="paths-title" className="section bg-chalk">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="paths-title" eyebrow="Training at SKB" title="Pick your path." />
          <Link href="/training" className="text-link inline-flex min-h-11 items-center">
            Every training program
          </Link>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-12 lg:auto-rows-[250px] lg:grid-cols-12 lg:gap-4">
          {TILES.map((t, i) => (
            <li
              key={t.href}
              className={`group relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-card bg-board text-barn lg:min-h-0 ${t.area} ${i === 0 ? "sm:row-span-2 sm:min-h-[420px]" : ""}`}
            >
              <Photo
                name={t.photo}
                fill
                sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                className={`-z-20 object-cover transition-transform duration-500 group-hover:scale-[1.03] ${t.pos ?? ""}`}
              />
              <div className="absolute inset-0 -z-10 [background:linear-gradient(to_top,oklch(23.6%_0.013_61.9/0.92)_0%,oklch(23.6%_0.013_61.9/0.6)_40%,oklch(23.6%_0.013_61.9/0)_75%)]" aria-hidden="true" />
              {t.tag && (
                <p className="absolute top-4 left-4 rounded-sm bg-chalk px-2.5 py-1 text-label font-semibold text-ink">
                  {t.tag}
                </p>
              )}
              <div className="flex items-end justify-between gap-4 p-5 lg:p-6">
                <div>
                  <h3 className="font-display text-h3 font-extrabold">
                    <Link
                      href={t.href}
                      className="on-board after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-stitch-on-board hover:decoration-2 hover:underline-offset-4"
                    >
                      {t.title}
                    </Link>
                  </h3>
                  <p className="mt-1 max-w-[36ch] text-label text-board-muted">{t.note}</p>
                </div>
                <PlanButton plan={t.plan} className="btn btn-small on-board relative z-10 shrink-0 bg-chalk text-trim hover:bg-barn">
                  Plan this
                </PlanButton>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
