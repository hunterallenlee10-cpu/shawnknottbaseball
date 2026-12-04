import type { PhotoKey } from "@/lib/photos";
import { Photo } from "@/components/ui/Photo";
import { StitchMark } from "@/components/ui/Icons";

export type Moment = {
  when: string;
  title: string;
  lines: string[];
  photos?: { name: PhotoKey; caption: string; tilt: string }[];
  /** A turning point: drawn on the board instead of chalk. */
  dark?: boolean;
};

/**
 * His career as a vertical seam. Old photos sit on it like prints pinned to a board,
 * in their own black and white or sepia. Captions never name anyone but Coach Shawn.
 */
export function Timeline({ moments }: { moments: Moment[] }) {
  return (
    <ol className="relative mt-12 lg:mt-16">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[11px] w-0.5 bg-clay/50 lg:left-1/2 lg:-translate-x-1/2" />
      {moments.map((m, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={m.when + m.title} className="relative grid gap-6 pb-14 pl-10 last:pb-0 lg:grid-cols-2 lg:gap-20 lg:pl-0">
            <span aria-hidden="true" className="absolute top-1.5 left-0 grid size-6 place-items-center rounded-full border border-rule bg-chalk text-stitch lg:left-1/2 lg:-translate-x-1/2">
              <StitchMark />
            </span>
            <div className={`${flip ? "lg:order-2 lg:pl-4" : "lg:pr-4 lg:text-right"}`}>
              <p className="font-display text-h2 leading-none font-black text-trim tabular-nums">{m.when}</p>
              <h3 className="mt-2 font-display text-h3 font-extrabold text-ink">{m.title}</h3>
              <ul className={`mt-3 space-y-1.5 text-ink-muted ${flip ? "" : "lg:ml-auto"} max-w-prose`}>
                {m.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
            <div className={`flex flex-wrap items-start gap-5 ${flip ? "lg:order-1 lg:justify-end lg:pr-4" : "lg:pl-4"}`}>
              {m.photos?.map((p) => (
                <figure key={p.name} className={`pin print-frame w-[min(100%,15rem)] ${p.tilt}`}>
                  <Photo name={p.name} sizes="240px" quality={75} className="h-auto w-full" />
                  <figcaption className="px-1 pt-2 pb-1 text-label text-ink-muted">{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
