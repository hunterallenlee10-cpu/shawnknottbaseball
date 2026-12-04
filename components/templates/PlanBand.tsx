import { MessageSquare, Phone } from "lucide-react";
import type { Skill } from "@/lib/finder";
import { business, smsBody, smsHref } from "@/lib/business";
import { PlanButton } from "@/components/ui/PlanButton";

/** The "Plan this" band (spec 4a) near the end of every inner page. Opens the planner pre-selected. */
export function PlanBand({ plan, title, text }: { plan?: Skill; title: string; text: React.ReactNode }) {
  return (
    <section aria-labelledby="planband-title" className="plank on-board">
      <div className="wrap grid items-center gap-8 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-24">
        <div>
          <h2 id="planband-title" className="font-display text-h2 font-extrabold text-barn">
            {title}
          </h2>
          <div className="mt-4 max-w-prose text-lead text-board-muted">{text}</div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:justify-end">
          <PlanButton
            plan={plan ?? ""}
            className="btn btn-primary on-board col-span-2 justify-center shadow-[inset_0_0_0_1px_oklch(95.3%_0.013_86.8/0.35)]"
          >
            Plan My First Lesson
          </PlanButton>
          <a href={business.phone.tel} aria-label={`Call ${business.phone.display}`} className="btn btn-ghost-light on-board justify-center">
            <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
            Call<span className="hidden sm:inline"> {business.phone.display}</span>
          </a>
          <a href={smsHref(smsBody.general)} className="btn btn-ghost-light on-board justify-center">
            <MessageSquare size={18} strokeWidth={1.75} aria-hidden="true" />
            Text
          </a>
        </div>
      </div>
    </section>
  );
}
