import { Camera } from "lucide-react";

/**
 * A labelled gap where one of Coach Shawn's photos belongs. Never filled with stock or AI images.
 * The build guard fails a live build while any of these remain.
 */
export function PlaceholderPhoto({ label, className = "" }: { label: string; className?: string }) {
  return (
    // DRAFT: photo needed from Coach Shawn
    <div data-placeholder="photo" role="img" aria-label={`Photo coming soon: ${label}`} className={`placeholder-photo rounded-card p-6 ${className}`}>
      <div>
        <Camera size={28} strokeWidth={1.75} aria-hidden="true" className="mx-auto" />
        <p className="mt-3 text-label font-semibold tracking-[0.08em] uppercase">Photo coming soon</p>
        <p className="mt-1 text-label">{label}</p>
      </div>
    </div>
  );
}
