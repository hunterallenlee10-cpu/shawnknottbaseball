"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Expand } from "lucide-react";
import type { PhotoKey } from "@/lib/photos";
import { Photo } from "@/components/ui/Photo";

const Lightbox = dynamic(() => import("./Lightbox"), { ssr: false });

/**
 * Masonry gallery: portraits span two rows, landscapes one, placed so every column ends level.
 * Each photo is a button; the lightbox chunk loads only when one is opened
 * (or warmed on hover and focus). Focus returns to the photo that opened it.
 */
export type GalleryItem = { name: PhotoKey; place: string; pos?: string };

export function Gallery({ items: tiles, label }: { items: GalleryItem[]; label: string }) {
  const items = tiles.map((t) => t.name);
  const [open, setOpen] = useState<number | null>(null);
  const openers = useRef<(HTMLButtonElement | null)[]>([]);
  const warm = () => void import("./Lightbox");

  return (
    <>
      <ul
        aria-label={label}
        className="@container grid auto-rows-[calc((100cqw-0.75rem)/2*0.75)] grid-cols-2 gap-3 lg:auto-rows-[calc((100cqw-4rem)*8/43*0.75)] lg:grid-cols-[9fr_8fr_9fr_8fr_9fr] lg:gap-4"
        onPointerOver={warm}
        onFocus={warm}
      >
        {tiles.map(({ name, place, pos }, i) => (
          <li key={name} className={`relative ${place}`}>
            <button
              type="button"
              ref={(el) => {
                openers.current[i] = el;
              }}
              onClick={() => setOpen(i)}
              aria-haspopup="dialog"
              className="group absolute inset-0 block overflow-hidden rounded-card"
            >
              <Photo
                name={name}
                fill
                sizes="(min-width: 1024px) 280px, 50vw"
                className={`object-cover transition-transform duration-300 group-hover:scale-[1.03] ${pos ?? ""}`}
              />
              <span className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full bg-board/75 text-barn opacity-90 group-hover:opacity-100">
                <Expand size={16} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="sr-only">Open larger photo {i + 1} of {items.length}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox
          items={items}
          start={open}
          onClose={(last) => {
            setOpen(null);
            requestAnimationFrame(() => openers.current[last]?.focus());
          }}
        />
      )}
    </>
  );
}
