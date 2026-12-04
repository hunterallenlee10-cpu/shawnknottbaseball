import Image from "next/image";
import { business, smsBody, smsHref } from "@/lib/business";
import { photos, HERO_PHOTO } from "@/lib/photos";
import { pages } from "@/lib/pages";
import { PlanButton } from "@/components/ui/PlanButton";
import { StitchMark } from "@/components/ui/Icons";
import { StitchSign } from "./StitchSign";

const FACTS = [business.experience.yearsShort, business.experience.athletes, business.certifications[0]];

export function Hero() {
  const photo = photos[HERO_PHOTO];
  const p = pages.home;
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex h-[min(92svh,860px)] min-h-[600px] items-end overflow-hidden bg-board text-barn">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        preload
        quality={60}
        sizes="100vw"
        className="-z-20 object-cover object-[50%_60%]"
      />
      {/* Board gradient, bottom up, never a flat grey veil. On wide screens it also leans in from the left behind the text. */}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,oklch(23.6%_0.013_61.9/0.92)_0%,oklch(23.6%_0.013_61.9/0.84)_45%,oklch(23.6%_0.013_61.9/0.62)_72%,oklch(23.6%_0.013_61.9/0.2)_90%,oklch(23.6%_0.013_61.9/0)_100%)] lg:bg-[linear-gradient(to_top,oklch(23.6%_0.013_61.9/0.85)_0%,oklch(23.6%_0.013_61.9/0.55)_30%,oklch(23.6%_0.013_61.9/0)_60%),linear-gradient(to_right,oklch(23.6%_0.013_61.9/0.82)_0%,oklch(23.6%_0.013_61.9/0.6)_35%,oklch(23.6%_0.013_61.9/0)_62%)]"
        aria-hidden="true"
      />
      <div className="wrap pb-8 sm:pb-12 lg:pb-16">
        <h1 id="hero-title" className="max-w-3xl">
          <span className="block text-label font-semibold tracking-[0.08em] text-barn uppercase">
            {p.eyebrow}
          </span>
          <span className="mt-3 block font-display text-display font-black tracking-[0.005em] uppercase">
            Old school.
            <br />
            New school.
          </span>
        </h1>
        <div className="mt-1">
          <StitchSign />
        </div>
        <p className="mt-3 max-w-[34ch] text-lead text-barn">
          A former Orioles minor league pitcher, a white barn in St. Mary&apos;s County, and the same tech
          pro and college programs train with. For ballplayers 8 and up.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <PlanButton className="btn btn-primary on-board min-w-[220px] text-[1.0625rem]" />
          <a href={smsHref(smsBody.general)} className="btn btn-ghost-light on-board">
            Text Coach Shawn
          </a>
        </div>
        <p className="mt-5 text-label font-semibold text-barn">
          First lesson: 60 minutes per skill. Mostly evaluation, some reps.
        </p>
        <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-label text-board-muted">
          {FACTS.map((f, i) => (
            <li key={f} className="flex items-center gap-3">
              {i > 0 && <StitchMark className="text-stitch-on-board" />}
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
