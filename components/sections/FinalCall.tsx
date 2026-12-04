import Image from "next/image";
import { Phone } from "lucide-react";
import { business } from "@/lib/business";
import { photos } from "@/lib/photos";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";

/** The closing board band with his line and his signature. */
export function FinalCall({ plan = "" }: { plan?: Parameters<typeof PlanButton>[0]["plan"] }) {
  return (
    <section aria-labelledby="final-title" className="plank on-board relative isolate overflow-hidden">
      <Photo name="liftingArea" fill sizes="100vw" alt="" className="-z-20 object-cover object-[50%_60%] opacity-30" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,oklch(23.6%_0.013_61.9/0.95),oklch(23.6%_0.013_61.9/0.7))]" aria-hidden="true" />
      <div className="wrap section text-center">
        <h2 id="final-title" className="mx-auto max-w-[18ch] font-display text-h1 font-black text-barn uppercase">
          Anything is possible, if you are willing to work for it.
        </h2>
        <Image
          src={photos.signature.src}
          alt={photos.signature.alt}
          width={photos.signature.width}
          height={photos.signature.height}
          sizes="240px"
          className="mx-auto mt-6 h-auto w-[200px] brightness-[1.3] sm:w-[240px]"
        />
        <div className="mx-auto mt-10 grid max-w-sm gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center [&>*]:justify-center">
          <PlanButton plan={plan} className="btn btn-primary on-board shadow-[inset_0_0_0_1px_oklch(95.3%_0.013_86.8/0.35)]" />
          <a href={business.phone.tel} className="btn btn-ghost-light on-board">
            <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
            Call {business.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
