import { Phone, MessageSquare } from "lucide-react";
import { business, smsBody, smsHref } from "@/lib/business";
import { FocusClearance } from "./FocusClearance";

/** Phones only: [Call] [Text] [Plan My First Lesson], 56px plus the safe area. */
export function StickyBar() {
  const cell =
    "flex h-14 flex-col items-center justify-center gap-0.5 text-label font-semibold text-ink active:bg-barn";
  return (
    <div
      data-sticky-bar
      className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-chalk pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid grid-cols-[1fr_1fr_2fr]">
        <a href={business.phone.tel} className={cell} aria-label={`Call ${business.phone.display}`}>
          <Phone size={20} strokeWidth={1.75} aria-hidden="true" />
          Call
        </a>
        <a href={smsHref(smsBody.general)} className={`${cell} border-l border-rule`} aria-label="Text Coach Shawn">
          <MessageSquare size={20} strokeWidth={1.75} aria-hidden="true" />
          Text
        </a>
        <button
          type="button"
          data-plan=""
          aria-haspopup="dialog"
          className="flex h-14 items-center justify-center bg-trim px-3 font-semibold text-chalk active:bg-trim-hover"
        >
          Plan My First Lesson
        </button>
      </div>
      <FocusClearance />
    </div>
  );
}
