import { pages, type PageKey } from "@/lib/pages";
import { photos } from "@/lib/photos";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Inner page header: a 56svh photo header with the board gradient, or a calm chalk header.
 * The h1 holds the eyebrow (service and place) and the headline. Inner pages carry no signature motion.
 */
/**
 * On a tall phone screen the header is cropped from its height: a landscape photo needs a
 * source about as wide as 110vh, a 3:4 portrait about 1.3 times the screen width.
 */
function headerSizes(name: (typeof pages)[PageKey]["photo"], split: boolean) {
  const { width, height } = photos[name];
  const phone = `(orientation: portrait) ${width > height ? "110vh" : "130vw"}, `;
  return `${phone}${split ? "(min-width: 1024px) 46vw, " : ""}100vw`;
}

export function InnerHeader({
  page,
  intro,
  photoPosition = "object-[50%_50%]",
  cta = true,
  split = false,
}: {
  page: PageKey;
  intro: React.ReactNode;
  photoPosition?: string;
  cta?: boolean;
  /** Portrait photos: on large screens the photo takes the right side and the text sits on the board. */
  split?: boolean;
}) {
  const p = pages[page];
  const h1 = (dark: boolean) => (
    <h1 className={`max-w-4xl ${split ? "lg:max-w-[50%]" : ""}`}>
      <span className={`block text-label font-semibold tracking-[0.08em] uppercase ${dark ? "text-barn" : "text-trim"}`}>
        {p.eyebrow}
      </span>
      <span className={`mt-3 block font-display text-h1 font-black ${dark ? "text-barn" : "text-ink"}`}>{p.headline}</span>
    </h1>
  );

  if (p.header === "chalk") {
    return (
      <header className="border-b border-rule bg-chalk">
        <div className="wrap pt-10 pb-14 lg:pt-14 lg:pb-20">
          <Breadcrumbs page={page} />
          <div className="mt-8">{h1(false)}</div>
          <div className="mt-6 max-w-prose text-lead text-ink-muted">{intro}</div>
          {cta && (
            <div className="mt-8">
              <PlanButton plan={p.plan ?? ""} />
            </div>
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="relative isolate flex min-h-[56svh] items-end overflow-hidden bg-board text-barn">
      <div className={`absolute inset-0 -z-20 ${split ? "lg:left-auto lg:w-[46%]" : ""}`}>
        <Photo
          name={p.photo}
          fill
          preload
          sizes={headerSizes(p.photo, split)}
          className={`object-cover ${photoPosition}`}
        />
      </div>
      <div
        aria-hidden="true"
        className={`absolute inset-0 -z-10 bg-[linear-gradient(to_top,oklch(23.6%_0.013_61.9/0.92)_0%,oklch(23.6%_0.013_61.9/0.78)_40%,oklch(23.6%_0.013_61.9/0.4)_75%,oklch(23.6%_0.013_61.9/0.6)_100%)] ${
          split
            ? "lg:bg-[linear-gradient(to_right,oklch(23.6%_0.013_61.9)_0%,oklch(23.6%_0.013_61.9)_54%,oklch(23.6%_0.013_61.9/0.35)_64%,oklch(23.6%_0.013_61.9/0)_78%)]"
            : "lg:bg-[linear-gradient(to_top,oklch(23.6%_0.013_61.9/0.88)_0%,oklch(23.6%_0.013_61.9/0.55)_45%,oklch(23.6%_0.013_61.9/0.15)_100%),linear-gradient(to_right,oklch(23.6%_0.013_61.9/0.6)_0%,oklch(23.6%_0.013_61.9/0)_60%)]"
        }`}
      />
      <div className="wrap pt-10 pb-10 lg:pb-14">
        <Breadcrumbs page={page} dark />
        <div className="mt-6">{h1(true)}</div>
        <div className={`mt-5 text-lead text-barn ${split ? "max-w-[52ch] lg:max-w-[47%]" : "max-w-[60ch]"}`}>{intro}</div>
        {cta && (
          <div className="mt-7">
            <PlanButton plan={p.plan ?? ""} className="btn btn-primary on-board shadow-[inset_0_0_0_1px_oklch(95.3%_0.013_86.8/0.35)]" />
          </div>
        )}
      </div>
    </header>
  );
}
