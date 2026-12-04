"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

/** Previous and next buttons for a scroll-snap rail. Swipe and the keyboard still work on the rail itself. */
export function RailControls({ target }: { target: string }) {
  const [state, setState] = useState({ start: true, end: false });
  useEffect(() => {
    const el = document.getElementById(target);
    if (!el) return;
    const update = () =>
      setState({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  const go = (dir: 1 | -1) => {
    const el = document.getElementById(target);
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "inline-flex size-12 items-center justify-center rounded-full border border-ink text-ink transition-colors hover:bg-ink hover:text-chalk disabled:cursor-default disabled:border-rule disabled:text-rule disabled:hover:bg-transparent";
  return (
    <div className="flex gap-2">
      <button type="button" className={btn} onClick={() => go(-1)} disabled={state.start} aria-controls={target} aria-label="Previous testimonials">
        <ArrowLeft size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <button type="button" className={btn} onClick={() => go(1)} disabled={state.end} aria-controls={target} aria-label="Next testimonials">
        <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </div>
  );
}
