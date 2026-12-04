"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { pages, PROGRAM_PAGES, NAV_PAGES } from "@/lib/pages";

const linkBase =
  "relative inline-flex min-h-11 items-center px-1 font-semibold whitespace-nowrap text-ink hover:text-trim aria-[current=page]:text-trim";

/** Desktop links. Training is a simple disclosure listing the five program pages. */
export function NavLinks() {
  const pathname = usePathname();
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    details.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const el = details.current;
    if (!el) return;
    const onDown = (e: PointerEvent) => {
      if (el.open && !el.contains(e.target as Node)) el.removeAttribute("open");
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        el.removeAttribute("open");
        el.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    el.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      el.removeEventListener("keydown", onKey);
    };
  }, []);

  const inTraining = pathname === "/training" || PROGRAM_PAGES.some((k) => pages[k].path === pathname);

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-4 xl:gap-5">
        <li>
          <details ref={details} className="group relative">
            <summary
              className={`${linkBase} cursor-pointer gap-1 ${inTraining ? "text-trim" : ""}`}
            >
              Training
              <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" className="transition-transform group-open:rotate-180" />
            </summary>
            <div className="absolute top-full left-[-16px] mt-3 w-72 rounded-card border border-rule bg-chalk p-2 shadow-lift">
              <ul>
                <li>
                  <Link
                    href="/training"
                    aria-current={pathname === "/training" ? "page" : undefined}
                    className="flex min-h-11 items-center rounded-sm px-3 font-semibold hover:bg-barn aria-[current=page]:text-trim"
                  >
                    All training programs
                  </Link>
                </li>
                {PROGRAM_PAGES.map((k) => (
                  <li key={k}>
                    <Link
                      href={pages[k].path}
                      aria-current={pathname === pages[k].path ? "page" : undefined}
                      className="flex min-h-11 items-center rounded-sm px-3 hover:bg-barn aria-[current=page]:font-semibold aria-[current=page]:text-trim"
                    >
                      {pages[k].nav}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </li>
        {NAV_PAGES.map((k) => (
          <li key={k}>
            <Link
              href={pages[k].path}
              aria-current={pathname === pages[k].path ? "page" : undefined}
              className={linkBase}
            >
              {pages[k].nav}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
