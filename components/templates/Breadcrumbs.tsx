import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pages, type PageKey } from "@/lib/pages";

/** Visible trail Home / Training / Page. The matching BreadcrumbList JSON-LD comes from lib/schema.ts. */
export function trail(key: PageKey): PageKey[] {
  const out: PageKey[] = [key];
  let p = pages[key].parent;
  while (p) {
    out.unshift(p);
    p = pages[p].parent;
  }
  return out;
}

export function Breadcrumbs({ page, dark = false }: { page: PageKey; dark?: boolean }) {
  const items = trail(page);
  return (
    <nav aria-label="Breadcrumb" className="text-label">
      <ol className={`flex flex-wrap items-center gap-1.5 ${dark ? "text-board-muted" : "text-ink-muted"}`}>
        {items.map((k, i) => {
          const last = i === items.length - 1;
          return (
            <li key={k} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={`font-semibold ${dark ? "text-barn" : "text-ink"}`}>
                  {pages[k].nav}
                </span>
              ) : (
                <>
                  <Link href={pages[k].path} className={`inline-flex min-h-6 items-center underline-offset-4 hover:underline ${dark ? "on-board hover:text-barn" : "hover:text-trim"}`}>
                    {pages[k].nav}
                  </Link>
                  <ChevronRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
