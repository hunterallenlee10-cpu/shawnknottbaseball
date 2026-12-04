"use client";

import { useEffect } from "react";

/**
 * Keeps keyboard focus clear of the phone sticky bar. Browsers skip scrolling an element that is
 * already partly on screen, so a link half under the bar stays covered. This nudges it up.
 */
export function FocusClearance() {
  useEffect(() => {
    const onFocus = (e: FocusEvent) => {
      const bar = document.querySelector<HTMLElement>("[data-sticky-bar]");
      const el = e.target as HTMLElement | null;
      if (!bar || !el || el === document.body || bar.contains(el) || el.closest("dialog")) return;
      if (getComputedStyle(bar).display === "none") return;
      // Wait a frame: the browser's own focus scroll runs after this event.
      requestAnimationFrame(() => {
        const overlap = el.getBoundingClientRect().bottom - bar.getBoundingClientRect().top + 16;
        if (overlap > 0) window.scrollBy({ top: overlap, behavior: "instant" });
      });
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);
  return null;
}
