"use client";

import { Printer } from "lucide-react";

/** Opens the browser's print dialog. The print stylesheet prints only the checklist card. */
export function PrintButton({ className = "btn btn-ghost" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`no-print ${className}`}>
      <Printer size={18} strokeWidth={1.75} aria-hidden="true" />
      Print this list
    </button>
  );
}
