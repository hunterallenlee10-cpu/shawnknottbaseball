const MARK = "M2 11 H36 M7 3 L10 11 L7 19 M17 3 L20 11 L17 19 M27 3 L30 11 L27 19";

/** Signature motion 2: four stitch marks that draw in stitch red as each answer is chosen. */
export function ProgressStitches({ done, total = 4 }: { done: boolean[]; total?: number }) {
  const count = done.filter(Boolean).length;
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1.5" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <svg key={i} width="38" height="22" viewBox="0 0 38 22" className="overflow-visible">
            <path d={MARK} fill="none" stroke="currentColor" className="text-rule" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <g className="progress-stitch text-stitch" data-on={done[i] ? "true" : "false"}>
              {done[i] && (
                <path
                  d={MARK}
                  pathLength={1}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          </svg>
        ))}
      </div>
      <p className="text-label font-semibold text-ink-muted tabular-nums" aria-live="polite">
        {count} of {total} answered
      </p>
    </div>
  );
}
