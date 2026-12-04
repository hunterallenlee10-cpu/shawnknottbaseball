import type { Testimonial } from "@/lib/testimonials";

/** A real testimonial with the name, role, town and the player's team and level where his page shows them. */
export function TestimonialCard({ t, full = false, className = "" }: { t: Testimonial; full?: boolean; className?: string }) {
  return (
    <figure className={`card flex h-full flex-col p-6 lg:p-7 ${className}`}>
      <blockquote className="flex-1 text-ink">
        <p className={full ? "" : "text-lead leading-snug"}>&ldquo;{full ? t.quote : (t.short ?? t.quote)}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 border-t border-rule pt-4">
        <p className="font-semibold text-ink">{t.author}</p>
        <p className="text-label text-ink-muted">
          {t.role}
          {t.town ? `, ${t.town}` : ""}
        </p>
        {(t.player || t.levels) && (
          <p className="mt-2 text-label text-ink">
            {t.player && <span className="font-semibold">{t.player}</span>}
            {t.player && t.levels ? ": " : ""}
            {t.levels?.join(" · ")}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
