"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { photos, type PhotoKey } from "@/lib/photos";

/**
 * Native modal <dialog>: Esc closes, focus is trapped by the browser.
 * Left and right arrows, Home and End move; a horizontal swipe moves on touch screens.
 */
export default function Lightbox({
  items,
  start,
  onClose,
}: {
  items: PhotoKey[];
  start: number;
  onClose: (last: number) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(start);
  const touchX = useRef<number | null>(null);
  const n = items.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);
  const p = photos[items[i]];

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "Home") setI(0);
    else if (e.key === "End") setI(n - 1);
    else return;
    e.preventDefault();
  };

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onClose={() => onClose(i)}
      onKeyDown={onKey}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="lightbox m-0 h-dvh max-h-none w-screen max-w-none bg-board/95 p-0 text-barn backdrop:bg-board/80 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="text-label font-semibold tracking-[0.08em] uppercase" aria-live="polite">
          Photo {i + 1} of {n}
        </p>
        <button type="button" onClick={() => ref.current?.close()} className="grid size-12 place-items-center rounded-full hover:bg-board-800" aria-label="Close photo viewer">
          <X size={24} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      <figure className="relative flex min-h-0 flex-1 flex-col px-4 pb-4 sm:px-16">
        <div className="relative min-h-0 flex-1">
          <Image key={items[i]} src={p.src} alt={p.alt} fill sizes="100vw" quality={75} className="object-contain" />
        </div>
        <figcaption className="mx-auto mt-3 max-w-prose text-center text-label text-board-muted">{p.alt}</figcaption>
      </figure>
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous photo"
        className="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-board-800/80 hover:bg-board-800 sm:left-4"
      >
        <ChevronLeft size={26} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next photo"
        className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-board-800/80 hover:bg-board-800 sm:right-4"
      >
        <ChevronRight size={26} strokeWidth={1.75} aria-hidden="true" />
      </button>
    </dialog>
  );
}
