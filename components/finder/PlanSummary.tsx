import Link from "next/link";
import { ArrowRight, ExternalLink as ExtIcon, Info } from "lucide-react";
import type { FinderResult } from "@/lib/finder";

/** The result shared by the Finder and the Planner's last step. */
export function PlanSummary({
  result,
  showAlso = true,
  showBring = true,
  headingLevel = 3,
}: {
  result: FinderResult;
  showAlso?: boolean;
  showBring?: boolean;
  headingLevel?: 3 | 4;
}) {
  const H = `h${headingLevel}` as "h3";
  const Sub = `h${headingLevel + 1}` as "h4";
  const subCls = "eyebrow text-ink-muted";
  return (
    <div className="space-y-6">
      <div>
        <p className={subCls}>Book this first</p>
        <H className="mt-1 font-display text-h3 font-extrabold text-ink">{result.bookFirst}</H>
        {result.bookNote && <p className="mt-2 text-ink-muted">{result.bookNote}</p>}
      </div>

      {result.armNote && (
        <p className="flex gap-3 rounded-card border border-rule bg-chalk p-4 text-ink">
          <Info size={20} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-trim" />
          <span>{result.armNote}</span>
        </p>
      )}

      {showAlso && result.also.length > 0 && (
        <div>
          <Sub className={subCls}>Also worth a look</Sub>
          <ul className="mt-2 space-y-2">
            {result.also.map((s) => (
              <li key={s.id}>
                <Link
                  href={s.href}
                  className="group flex items-start justify-between gap-3 rounded-card border border-rule bg-chalk p-3.5 hover:border-trim"
                >
                  <span>
                    <span className="block font-semibold text-ink group-hover:text-trim">{s.title}</span>
                    <span className="block text-label text-ink-muted">{s.text}</span>
                  </span>
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-trim" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <Sub className={subCls}>Your two steps</Sub>
        <ol className="mt-2 space-y-2">
          {result.steps.map((s, i) => (
            <li key={s.label}>
              <a
                href={s.href}
                {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex min-h-12 items-center gap-3 rounded-card border border-rule bg-chalk px-3.5 py-2.5 font-semibold text-ink hover:border-trim hover:text-trim"
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-trim text-label text-chalk tabular-nums">
                  {i + 1}
                </span>
                <span className="flex-1">{s.label}</span>
                {s.external && (
                  <>
                    <ExtIcon size={16} strokeWidth={1.75} aria-hidden="true" className="shrink-0" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ol>
      </div>

      {showBring && (
        <div>
          <Sub className={subCls}>Bring this</Sub>
          <ul className="mt-2 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {result.bring.map((b) => (
              <li key={b} className="flex gap-2 text-ink">
                <span aria-hidden="true" className="mt-[0.6em] h-[2px] w-2.5 shrink-0 bg-clay" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
