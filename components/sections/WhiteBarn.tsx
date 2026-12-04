import { Phone } from "lucide-react";
import { business, keepTogether } from "@/lib/business";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { SectionHead } from "@/components/ui/SectionHead";

/** Proof he is real: the white barn with red trim. */
export function WhiteBarn() {
  const l = business.location;
  return (
    <section aria-labelledby="barn-title" className="section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="print-frame rotate-[-0.6deg]">
          <Photo name="barnExterior" sizes="(min-width: 1024px) 600px, 100vw" quality={75} className="h-auto w-full" />
        </div>
        <div>
          <SectionHead id="barn-title" eyebrow="Hollywood, MD 20636" title="The white barn is SKB." />
          <p className="mt-5 max-w-prose text-lead text-ink">
            A {l.facility} in {l.locality}, {l.region}, {l.county}. {l.driveFromDC}. Training 12 months a year, by
            appointment. {l.directionsNote}
          </p>
          {/* DRAFT: confirm the towns he draws from */}
          <p className="mt-4 max-w-prose text-ink-muted">
            Families train here from {business.towns.slice(0, 6).join(", ")}, and across{" "}
            {business.areaServed.slice(0, 2).map(keepTogether).join(", ")} and {business.areaServed[2]}.
          </p>
          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap [&>*]:justify-center">
            <PlanButton />
            <a href={business.phone.tel} className="btn btn-ghost">
              <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
              Call {business.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
