import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { photos } from "@/lib/photos";
import { PlanButton } from "@/components/ui/PlanButton";
import { NavLinks } from "./NavLinks";
import { NavSheet } from "./NavSheet";

export function Nav() {
  return (
    <header
      data-site-header
      className="sticky top-0 z-40 border-b border-rule bg-chalk/92 backdrop-blur-md supports-[backdrop-filter]:bg-chalk/88"
    >
      <div className="wrap flex h-16 items-center gap-4 lg:h-[72px] lg:gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-sm" aria-label="Shawn Knott Baseball Academy, home">
          <Image src={photos.logo.src} alt="" width={40} height={40} className="size-10" quality={75} />
          <span className="font-display text-[1.75rem] leading-none font-extrabold tracking-[0.02em] text-ink">
            SKB
          </span>
        </Link>

        <NavLinks />

        <div className="ml-auto flex items-center gap-4">
          <a
            href={business.phone.tel}
            className="hidden items-center gap-1.5 font-semibold whitespace-nowrap text-ink hover:text-trim xl:inline-flex"
          >
            <Phone size={17} strokeWidth={1.75} aria-hidden="true" />
            {business.phone.display}
          </a>
          <a
            href={business.links.swift}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden flex-col text-[0.8125rem] leading-tight font-medium text-ink-muted hover:text-trim xl:flex"
          >
            <span>Already a player?</span>
            <span className="font-semibold text-ink underline decoration-rule underline-offset-2">Book on Swift</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <PlanButton className="btn btn-primary btn-small hidden whitespace-nowrap md:inline-flex" />
          <NavSheet />
        </div>
      </div>
    </header>
  );
}
