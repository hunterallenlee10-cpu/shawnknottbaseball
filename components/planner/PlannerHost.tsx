"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/lib/finder";

// The dialog's code loads the first time someone asks for it.
const Planner = dynamic(() => import("./Planner"), { ssr: false });

/**
 * Listens for clicks on any [data-plan] button on the page (server-rendered buttons included)
 * and opens the First Lesson Planner with that path pre-selected.
 */
export function PlannerHost() {
  const [open, setOpen] = useState<{ skill?: Skill; key: number } | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-plan]") as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      opener.current = el;
      const v = el.dataset.plan as Skill | "";
      setOpen((s) => ({ skill: v || undefined, key: (s?.key ?? 0) + 1 }));
    };
    // Warm the chunk when a plan button is first hovered or focused.
    const warm = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-plan]")) void import("./Planner");
    };
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("focusin", warm);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("focusin", warm);
    };
  }, []);

  if (!open) return null;
  return (
    <Planner
      key={open.key}
      initialSkill={open.skill}
      onClosed={() => {
        setOpen(null);
        const el = opener.current;
        // The opener may live inside the closed mobile menu; fall back to main.
        if (el && el.offsetParent !== null) el.focus();
        else document.getElementById("main")?.focus({ preventScroll: true });
      }}
    />
  );
}
