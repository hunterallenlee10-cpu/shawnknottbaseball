"use client";

import { Mail, MessageSquare, Phone } from "lucide-react";
import { business, mailHref, smsHref } from "@/lib/business";
import { CopyButton } from "@/components/ui/CopyButton";

/**
 * Phones: one honest text link with the message prefilled.
 * Wider screens: copy to the clipboard, plus an email link with the same body.
 * Nothing reaches Coach Shawn until the visitor sends it.
 */
export function SendActions({
  message,
  kind,
  onTexted,
  call = true,
}: {
  message: string;
  kind: "plan" | "request";
  onTexted?: () => void;
  call?: boolean;
}) {
  const subject = kind === "plan" ? "First lesson plan" : "First lesson request";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={smsHref(message)} onClick={onTexted} className="btn btn-primary w-full md:hidden">
        <MessageSquare size={18} strokeWidth={1.75} aria-hidden="true" />
        Text my {kind} to Coach Shawn
      </a>
      <CopyButton text={message} label={`Copy my ${kind}`} className="btn btn-primary hidden md:inline-flex" />
      <a href={mailHref(subject, message)} className="btn btn-ghost hidden md:inline-flex">
        <Mail size={18} strokeWidth={1.75} aria-hidden="true" />
        Email it to Coach Shawn
      </a>
      {call && (
        <a href={business.phone.tel} className="btn btn-ghost w-full md:w-auto">
          <Phone size={18} strokeWidth={1.75} aria-hidden="true" />
          Call {business.phone.display}
        </a>
      )}
    </div>
  );
}
