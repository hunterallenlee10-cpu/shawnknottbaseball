"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Appears after 1.5 screens of scrolling. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 1.5);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className={`no-print fixed right-4 bottom-[calc(56px+env(safe-area-inset-bottom)+16px)] z-30 inline-flex size-12 items-center justify-center rounded-full border border-rule bg-chalk text-ink shadow-lift transition-[opacity,translate] duration-200 hover:text-trim md:right-6 md:bottom-6 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp size={22} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
