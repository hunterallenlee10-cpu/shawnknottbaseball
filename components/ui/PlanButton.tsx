import type { Skill } from "@/lib/finder";

/**
 * Every "Plan My First Lesson" and "Plan this" control is a real <button>.
 * The planner host listens for clicks on [data-plan] anywhere on the page.
 */
export function PlanButton({
  plan = "",
  children = "Plan My First Lesson",
  className = "btn btn-primary",
}: {
  plan?: Skill | "";
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <button type="button" data-plan={plan} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}
