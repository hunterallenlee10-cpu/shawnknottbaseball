"use client";

import { useEffect, useState } from "react";
import type { Category, Testimonial } from "@/lib/testimonials";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

const FILTERS: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pitching", label: "Pitching" },
  { id: "hitting", label: "Hitting" },
  { id: "armcare", label: "Arm Care" },
  { id: "younger", label: "Younger players" },
];

const isFilter = (v: string | null): v is Category | "all" => FILTERS.some((f) => f.id === v);

/**
 * Every testimonial, filterable. The full list is in the HTML, so it reads without JavaScript.
 * ?filter=pitching (and so on) opens pre-filtered; the choice is kept in the address.
 */
export function ResultsGrid({ items }: { items: Testimonial[] }) {
  const [filter, setFilter] = useState<Category | "all">("all");

  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("filter");
    // Reading the address once on load; the static HTML always starts on "All".
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (isFilter(f)) setFilter(f);
  }, []);

  const choose = (id: Category | "all") => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", id);
    window.history.replaceState(null, "", url);
  };

  const shown = filter === "all" ? items : items.filter((t) => t.categories.includes(filter));

  return (
    <>
      <div role="group" aria-label="Filter results" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = f.id === "all" ? items.length : items.filter((t) => t.categories.includes(f.id as Category)).length;
          const on = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => choose(f.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-semibold transition-colors ${
                on ? "border-trim bg-trim text-barn" : "border-rule bg-chalk text-ink hover:border-trim hover:text-trim"
              }`}
            >
              {f.label}
              <span className={`text-label tabular-nums ${on ? "text-trim-100" : "text-ink-muted"}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-4 text-label text-ink-muted">
        Showing {shown.length} of {items.length} families and players.
      </p>
      <ul className="mt-8 columns-1 gap-6 md:columns-2 lg:columns-3">
        {shown.map((t) => (
          <li key={t.id} className="mb-6 break-inside-avoid">
            <TestimonialCard t={t} full />
          </li>
        ))}
      </ul>
    </>
  );
}
