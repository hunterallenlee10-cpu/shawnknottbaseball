import { Finder } from "@/components/finder/Finder";

export function FinderSection() {
  return (
    <section id="finder" aria-labelledby="finder-title" className="section scroll-mt-16">
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="eyebrow text-trim">The First Lesson Finder</p>
          <h2 id="finder-title" className="mt-2 font-display text-h2 font-extrabold text-ink">
            Which lesson should we book first?
          </h2>
          <p className="mt-4 max-w-prose text-lead text-ink-muted">
            Four taps. You get the exact first lesson, what to bring, and the two links you need.
          </p>
        </div>
        <div className="mt-10 lg:mt-12">
          <Finder />
        </div>
      </div>
    </section>
  );
}
