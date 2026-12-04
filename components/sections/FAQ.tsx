import { Plus } from "lucide-react";
import { SectionHead } from "@/components/ui/SectionHead";

export type QA = { q: string; a: React.ReactNode };

/** Native <details> accordion: works without JavaScript and with the keyboard. */
export function FAQ({
  items,
  id = "faq-title",
  title = "Questions parents ask.",
  eyebrow = "FAQ",
  after,
}: {
  items: QA[];
  id?: string;
  title?: string;
  eyebrow?: string;
  after?: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead id={id} eyebrow={eyebrow} title={title} />
          {after && <div className="mt-6">{after}</div>}
        </div>
        <div className="border-t border-rule">
          {items.map((it) => (
            <details key={it.q} className="group border-b border-rule">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-4 text-lead font-semibold text-ink hover:text-trim">
                <h3 className="text-[length:inherit] font-[inherit]">{it.q}</h3>
                <Plus size={22} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-trim transition-transform group-open:rotate-45" />
              </summary>
              <div className="max-w-prose pb-6 text-ink-muted [&_a]:text-trim [&_a]:underline [&_a]:underline-offset-2">{it.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
