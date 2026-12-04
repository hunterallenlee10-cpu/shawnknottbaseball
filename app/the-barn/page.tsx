import { Droplets, Footprints, Ruler, Thermometer } from "lucide-react";
import type { PhotoKey } from "@/lib/photos";
import { business, keepTogether } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { barnFaqs } from "@/lib/faqs";
import { Photo } from "@/components/ui/Photo";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("barn");

type Space = { title: string; text: string; photos: { name: PhotoKey; pos?: string }[] };

const SPACES: Space[] = [
  {
    title: "Cages and the mound",
    text: "Netted cages and a mound for pitching lessons, where TrackMan and high-speed cameras capture the delivery.",
    photos: [{ name: "pitcherLegLift", pos: "object-[50%_45%]" }],
  },
  {
    title: "The red clay batting box",
    text: "Where hitting lessons and HitTrax games happen, in front of the big screen.",
    photos: [{ name: "teeWork", pos: "object-[50%_55%]" }],
  },
  {
    title: "The lifting area",
    text: "Racks, benches, plates and a cable machine against the old board walls. Home of Arm Care Plus.",
    photos: [{ name: "invertedRows", pos: "object-[30%_50%]" }, { name: "rotationDrill", pos: "object-[50%_40%]" }],
  },
  {
    title: "The covered outdoor mound",
    text: "A covered mound outside for throwing in the open air.",
    photos: [{ name: "outdoorMound", pos: "object-[50%_40%]" }],
    // DRAFT: confirm location of the covered outdoor mound.
  },
];

const RULES = [
  { icon: Ruler, text: "Stay 6 feet back from the nets and cages." },
  { icon: Footprints, text: "No cleats, metal spikes or molded cleats. No Crocs or sandals." },
  { icon: Droplets, text: "Bring water." },
  { icon: Thermometer, text: "Warm in summer, cold in winter. Dress in layers." },
];

export default function BarnPage() {
  const l = business.location;
  return (
    <InnerPage
      page="barn"
      photoPosition="object-[50%_30%] lg:object-[60%_35%]"
      intro={
        <p>
          A {l.facility} in {l.display}, {l.county}: a white barn with cages, a mound, a red clay batting box, a lifting
          area and the same technology used by pro and college programs.
        </p>
      }
      faqs={barnFaqs}
      planTitle="Come see it for yourself."
      planText={<p>Plan a first lesson and the directions come with your booking confirmation.</p>}
    >
      <section aria-labelledby="outside-title" className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="print-frame -rotate-1">
            <Photo name="barnExterior" sizes="(min-width: 1024px) 560px, 100vw" quality={75} className="h-auto w-full" />
          </div>
          <div>
            <SectionHead id="outside-title" eyebrow={`${l.facilityShort} in ${l.locality}, MD`} title="Centrally located in Hollywood, MD." />
            <div className="mt-6 max-w-prose space-y-4 text-lead text-ink-muted">
              <p>
                White walls, red trim and a gravel lot: {l.nickname}. {l.driveFromDC}, and{" "}
                {l.directionsNote.charAt(0).toLowerCase() + l.directionsNote.slice(1)}
              </p>
              {/* DRAFT: confirm the towns he draws from */}
              <p>
                Families drive in from {business.towns.slice(0, -1).map(keepTogether).join(", ")} and {business.towns.at(-1)}.
              </p>
            </div>
            <div className="mt-8">
              <Quote>Baseball is practiced 12 months out of the year.</Quote>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="spaces-title" className="section bg-chalk">
        <div className="wrap">
          <SectionHead id="spaces-title" eyebrow="Inside" title="Four places to work." />
          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {SPACES.map((s) => (
              <li key={s.title}>
                <div className={`grid ${s.photos.length > 1 ? "grid-cols-2 gap-3" : ""}`}>
                  {s.photos.map((p) => (
                    <div key={p.name} className={`relative overflow-hidden rounded-card ${s.photos.length > 1 ? "aspect-[2/3]" : "aspect-[4/3]"}`}>
                      <Photo name={p.name} fill sizes="(min-width: 768px) 560px, 100vw" className={`object-cover ${p.pos ?? ""}`} />
                    </div>
                  ))}
                </div>
                <h3 className="mt-5 font-display text-h3 font-extrabold text-ink">{s.title}</h3>
                <p className="mt-2 max-w-prose text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="lab-title" className="plank on-board">
        <div className="wrap grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-24">
          <div>
            <SectionHead
              id="lab-title"
              eyebrow="The technology"
              title="Old barn. New tools."
              lead={<p>The same technology used by pro and college programs, so the player sees what really happens.</p>}
              dark
            />
            <p className="mt-6 text-board-muted">
              Batting practice machines: <span className="font-semibold text-barn">{business.bpMachines.join(" and ")}</span>.
            </p>
          </div>
          <dl className="border-t border-board-muted/30">
            {business.technology.map((t, i) => (
              <div key={t.name} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-board-muted/30 py-5">
                <span aria-hidden="true" className="font-display text-h3 leading-none font-extrabold text-stitch-on-board tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <dt className="text-lead font-semibold text-barn">{t.name}</dt>
                  <dd className="mt-1 text-board-muted">{t.line}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="rules-title" className="border-b border-rule py-14 lg:py-20">
        <div className="wrap">
          <h2 id="rules-title" className="eyebrow">
            Barn rules
          </h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RULES.map((r) => (
              <li key={r.text} className="flex items-start gap-3 text-lead text-ink">
                <r.icon size={24} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-trim" />
                {r.text}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </InnerPage>
  );
}
