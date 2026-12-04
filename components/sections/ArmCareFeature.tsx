import Link from "next/link";
import { business } from "@/lib/business";
import { byId } from "@/lib/testimonials";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { SectionHead } from "@/components/ui/SectionHead";

export const ARM_CARE_CHIPS = [
  business.armCarePlus.year,
  business.armCarePlus.season,
  business.armCarePlus.frequency,
  business.armCarePlus.groups,
];

export function ArmCareFeature() {
  const noe = byId("noe");
  return (
    <section aria-labelledby="armcare-title" className="section">
      <div className="wrap">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card sm:aspect-[16/7]">
          <Photo name="armCareGroup" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover object-[50%_45%]" />
        </div>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHead id="armcare-title" eyebrow="Arm Care Plus" title="Prepare the body for baseball." />
            <p className="mt-4 max-w-prose text-lead text-ink-muted">
              Arm care and athletic lifting for pitchers and hitters. Players learn to use the lower half to take
              stress off the elbow and shoulder, and get familiar with the gym.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Arm Care Plus at a glance">
              {ARM_CARE_CHIPS.map((c) => (
                <li key={c} className="chip">
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <PlanButton plan="armcare">Plan this</PlanButton>
              <Link href="/arm-care-plus" className="text-link inline-flex min-h-11 items-center">
                Arm Care Plus details
              </Link>
            </div>
          </div>
          <figure className="card self-start p-7 lg:p-9">
            <blockquote className="font-display text-h3 leading-[1.12] font-bold text-ink">
              <p>&ldquo;{noe.short}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-5 text-ink">
              <span className="font-semibold">{noe.author}</span>
              <span className="text-ink-muted">
                , {noe.role}, {noe.town}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
