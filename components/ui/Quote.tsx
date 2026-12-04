/** One of Coach Shawn's own lines, set as a pull quote. */
export function Quote({ children, by = "Coach Shawn", dark = false }: { children: React.ReactNode; by?: string; dark?: boolean }) {
  return (
    <figure className={`border-l-4 border-stitch pl-5 ${dark ? "text-barn" : "text-ink"}`}>
      <blockquote className="font-display text-h3 leading-tight font-bold">
        <p>&ldquo;{children}&rdquo;</p>
      </blockquote>
      <figcaption className={`mt-3 text-label font-semibold tracking-[0.08em] uppercase ${dark ? "text-board-muted" : "text-trim"}`}>
        {by}
      </figcaption>
    </figure>
  );
}
