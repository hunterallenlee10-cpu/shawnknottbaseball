"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X, Phone, MessageSquare } from "lucide-react";
import { business, smsBody, smsHref } from "@/lib/business";
import { pages, PROGRAM_PAGES, NAV_PAGES } from "@/lib/pages";

const row =
  "flex min-h-14 items-center border-b border-rule px-1 text-lg font-semibold text-ink aria-[current=page]:text-trim";

/** Burger menu: a full-screen chalk sheet built on the native <dialog> (focus trap and Esc for free). */
export function NavSheet() {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  const link = (path: string, label: string, sub = false) => (
    <li key={path}>
      <Link
        href={path}
        aria-current={pathname === path ? "page" : undefined}
        className={`${row} ${sub ? "pl-5 font-medium" : ""}`}
        onClick={() => ref.current?.close()}
      >
        {label}
      </Link>
    </li>
  );

  return (
    <>
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-card text-ink hover:bg-barn lg:hidden"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        <Menu size={26} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <dialog
        ref={ref}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-chalk p-0 text-ink backdrop:bg-board/60 lg:hidden"
      >
        <div className="wrap flex h-16 items-center justify-between border-b border-rule">
          <span className="font-display text-[1.75rem] leading-none font-extrabold">SKB</span>
          <button
            type="button"
            autoFocus
            className="inline-flex size-11 items-center justify-center rounded-card hover:bg-barn"
            aria-label="Close menu"
            onClick={() => ref.current?.close()}
          >
            <X size={26} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap pt-2 pb-10">
          <ul>
            {link("/", "Home")}
            {link("/training", "Training")}
            {PROGRAM_PAGES.map((k) => link(pages[k].path, pages[k].nav, true))}
            {NAV_PAGES.map((k) => link(pages[k].path, pages[k].nav))}
            {link("/contact", "Contact")}
          </ul>
          <div className="mt-8 grid gap-3">
            <button
              type="button"
              data-plan=""
              aria-haspopup="dialog"
              className="btn btn-primary w-full"
              onClick={() => ref.current?.close()}
            >
              Plan My First Lesson
            </button>
            <div className="grid grid-cols-2 gap-3">
              <a href={business.phone.tel} className="btn btn-ghost">
                <Phone size={18} strokeWidth={1.75} aria-hidden="true" /> Call
              </a>
              <a href={smsHref(smsBody.general)} className="btn btn-ghost">
                <MessageSquare size={18} strokeWidth={1.75} aria-hidden="true" /> Text
              </a>
            </div>
            <p className="mt-2 text-center text-label text-ink-muted">{business.phone.display}</p>
            <a
              href={business.links.swift}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-center font-semibold text-trim underline underline-offset-4"
            >
              Already a player? Book on Swift<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
