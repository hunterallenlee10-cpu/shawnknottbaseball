import Image from "next/image";
import type { Metadata } from "next";
import { photos, HERO_PHOTO } from "@/lib/photos";
import { PlanButton } from "@/components/ui/PlanButton";

/** Palette board for Phase 1. Removed before hand-back (Phase 6). */
export const metadata: Metadata = { title: "Palette board", robots: { index: false, follow: false } };

const SWATCHES: [string, string, string][] = [
  ["barn", "#F3EFE6", "bg-barn"],
  ["chalk", "#FBF8F2", "bg-chalk"],
  ["board", "#231D18", "bg-board"],
  ["board-800", "#2C251F", "bg-board-800"],
  ["board-900", "#1A1512", "bg-board-900"],
  ["ink", "#1C1915", "bg-ink"],
  ["ink-muted", "#5C554B", "bg-ink-muted"],
  ["board-muted", "#C9BFAE", "bg-board-muted"],
  ["rule", "#DCD4C4", "bg-rule"],
  ["trim", "#8C2F3C", "bg-trim"],
  ["trim-hover", "#72232F", "bg-trim-hover"],
  ["trim-50", "#F7E9EA", "bg-trim-50"],
  ["trim-100", "#EED3D6", "bg-trim-100"],
  ["trim-700", "#5E1C26", "bg-trim-700"],
  ["stitch", "#D7262E", "bg-stitch"],
  ["stitch-on-board", "#EF5A5F", "bg-stitch-on-board"],
  ["turf", "#3E5A35", "bg-turf"],
  ["error", "#A61B1B", "bg-error"],
  ["clay", "#B4603F", "bg-clay"],
];

export default function Palette() {
  const hero = photos[HERO_PHOTO];
  return (
    <div className="wrap section">
      <h1 className="font-display text-h1 font-black">Palette board</h1>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
        {SWATCHES.map(([name, hex, cls]) => (
          <li key={name} className="card overflow-hidden">
            <div className={`h-20 ${cls} border-b border-rule`} />
            <div className="p-3">
              <p className="font-semibold">{name}</p>
              <p className="text-label text-ink-muted">{hex}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <div className="card p-8">
          <p className="eyebrow text-trim">Card, eyebrow in trim</p>
          <h2 className="mt-2 font-display text-h2 font-extrabold">Pick your path.</h2>
          <p className="mt-4 max-w-prose text-ink">
            If you want someone to simply tell you how good you are, I&apos;m probably not your guy. If you want
            the truth about what you need to do to reach your true potential, then let&apos;s talk.
          </p>
          <p className="mt-3 text-ink-muted">Secondary text in ink-muted on chalk.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PlanButton />
            <span className="btn bg-trim-hover text-chalk">Hover state</span>
            <a href="#top" className="btn btn-ghost">Ghost</a>
          </div>
          <a href="#top" className="text-link mt-4 inline-block">A text link in trim</a>
        </div>
        <div className="plank on-board rounded-card p-8">
          <p className="eyebrow text-stitch-on-board">Inside the lab</p>
          <h2 className="mt-2 font-display text-h2 font-extrabold">Real vs. Feel.</h2>
          <p className="mt-4 text-barn">
            Many times what a player feels they are doing is, in fact, not what they are actually doing at all.
          </p>
          <p className="mt-3 text-board-muted">Secondary text in board-muted on board.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <PlanButton className="btn btn-primary on-board" />
            <a href="#top" className="btn btn-ghost-light">Ghost light</a>
          </div>
        </div>
      </div>
      <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-card">
        <Image src={hero.src} alt={hero.alt} fill sizes="(min-width: 1280px) 1200px, 100vw" quality={60} className="object-cover object-[50%_60%]" />
        <div className="photo-fade absolute inset-0" />
        <p className="absolute bottom-6 left-6 font-display text-h2 font-black text-barn uppercase">Photo with board overlay</p>
      </div>
    </div>
  );
}
