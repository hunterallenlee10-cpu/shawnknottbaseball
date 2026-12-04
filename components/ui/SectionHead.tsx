/** Eyebrow plus h2, the standard section opener. */
export function SectionHead({
  id,
  eyebrow,
  title,
  lead,
  dark = false,
  className = "",
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className={`eyebrow ${dark ? "text-stitch-on-board" : "text-trim"}`}>{eyebrow}</p>}
      <h2 id={id} className={`mt-2 font-display text-h2 font-extrabold ${dark ? "text-barn" : "text-ink"}`}>
        {title}
      </h2>
      {lead && <div className={`mt-4 max-w-prose text-lead ${dark ? "text-board-muted" : "text-ink-muted"}`}>{lead}</div>}
    </div>
  );
}
