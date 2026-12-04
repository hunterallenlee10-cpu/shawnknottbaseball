"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import {
  AGE_OPTIONS,
  CONCERN_OPTIONS,
  PLANNER_SKILLS,
  getResult,
  labelOf,
  type Answers,
  type Skill,
} from "@/lib/finder";
import { business, smsBody, smsHref } from "@/lib/business";
import { planStore } from "@/lib/plan-store";
import { PlanSummary } from "@/components/finder/PlanSummary";
import { SendActions } from "@/components/finder/SendActions";

type Step = "age" | "skill" | "concern" | "summary";
const ORDER: Step[] = ["age", "skill", "concern", "summary"];

function firstStep(a: Answers): Step {
  if (!a.age) return "age";
  if (!a.skill) return "skill";
  if (!a.concern) return "concern";
  return "summary";
}

/**
 * The First Lesson Planner: a native <dialog> (focus trap, Esc to close, scroll lock in CSS),
 * three tap-only steps, then an honest last step. Known answers are never asked again.
 * With `inline`, the same flow renders as a card in the page (used on /contact).
 */
export default function Planner({
  initialSkill,
  onClosed,
  inline = false,
}: {
  initialSkill?: Skill;
  onClosed?: () => void;
  inline?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const [a, setA] = useState<Answers>(() => {
    const known = planStore.get();
    return { age: known.age, concern: known.concern, far: known.far, skill: initialSkill ?? known.skill };
  });
  const [step, setStep] = useState<Step>(() => firstStep(a));
  const [texted, setTexted] = useState(false);
  const firstRender = useRef(true);

  useEffect(() => {
    const d = ref.current;
    if (!inline && d && !d.open) d.showModal();
  }, [inline]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [step]);

  const choose = (patch: Answers) => {
    const next = { ...a, ...patch };
    setA(next);
    planStore.set(next);
    // Move to the next step that still needs an answer. Known answers are never asked again.
    const after = ORDER.slice(ORDER.indexOf(step) + 1);
    setStep(after.find((s) => s === "summary" || !next[s as "age" | "skill" | "concern"]) ?? "summary");
  };

  const back = () => setStep(ORDER[Math.max(0, ORDER.indexOf(step) - 1)]);
  const n = ORDER.indexOf(step) + 1;
  const result = getResult(a, "request");

  const option = (label: string, selected: boolean, onClick: () => void) => (
    <li key={label}>
      <button
        type="button"
        aria-pressed={selected}
        onClick={onClick}
        className="flex min-h-14 w-full items-center justify-between gap-3 rounded-card border border-rule bg-chalk px-4 py-3 text-left font-semibold text-ink hover:border-ink-muted aria-pressed:border-trim aria-pressed:bg-trim-50 aria-pressed:text-trim-700"
      >
        {label}
        {selected && <Check size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-trim" />}
      </button>
    </li>
  );

  const titles: Record<Step, string> = {
    age: "Who is training?",
    skill: "What are we working on?",
    concern: "What's going on right now?",
    summary: "Here's your first lesson.",
  };

  const inner = (
    <>
      <div className="flex shrink-0 items-center gap-2 border-b border-rule bg-barn px-4 py-3 sm:px-6">
        {n > 1 ? (
          <button type="button" onClick={back} className="inline-flex size-11 items-center justify-center rounded-card hover:bg-chalk" aria-label="Back to the previous step">
            <ArrowLeft size={22} strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : (
          <span className="size-11" aria-hidden="true" />
        )}
        <p id={titleId} className="flex-1 text-center font-display text-[1.375rem] leading-none font-extrabold">
          Plan My First Lesson
        </p>
        {inline ? (
          <span className="size-11" aria-hidden="true" />
        ) : (
          <button type="button" onClick={() => ref.current?.close()} className="inline-flex size-11 items-center justify-center rounded-card hover:bg-chalk" aria-label="Close the planner">
            <X size={22} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-6 pb-6 sm:px-8">
        <div className="flex items-center gap-2" aria-hidden="true">
          {ORDER.map((s, i) => (
            <span key={s} className={`h-1 flex-1 rounded-full ${i < n ? "bg-trim" : "bg-rule"}`} />
          ))}
        </div>
        <p className="mt-4 text-label font-semibold text-ink-muted">
          Step {n} of 4{step === "concern" ? ", optional" : ""}
        </p>
        <h2 ref={heading} tabIndex={-1} className="mt-1 font-display text-h3 font-extrabold outline-none">
          {titles[step]}
        </h2>

        {step !== "age" && step !== "summary" && (a.age || a.skill) && (
          <p className="mt-2 text-label text-ink-muted">
            {[labelOf(AGE_OPTIONS, a.age), labelOf(PLANNER_SKILLS, a.skill)].filter(Boolean).join(" · ")}
          </p>
        )}

        {step === "age" && (
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {AGE_OPTIONS.map((o) => option(o.label, a.age === o.value, () => choose({ age: o.value })))}
          </ul>
        )}
        {step === "skill" && (
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
            {PLANNER_SKILLS.map((o) => option(o.label, a.skill === o.value, () => choose({ skill: o.value })))}
          </ul>
        )}
        {step === "concern" && (
          <>
            <ul className="mt-5 grid gap-2.5">
              {CONCERN_OPTIONS.map((o) => option(o.label, a.concern === o.value, () => choose({ concern: o.value })))}
            </ul>
            <button type="button" onClick={() => setStep("summary")} className="text-link mt-4 inline-flex min-h-11 items-center">
              Skip this question
            </button>
          </>
        )}
        {step === "summary" && (
          <div className="mt-5 space-y-6">
            <ul className="flex flex-wrap gap-2" aria-label="Your answers">
              {[
                ["Player", labelOf(AGE_OPTIONS, a.age), "age"],
                ["Working on", labelOf(PLANNER_SKILLS, a.skill), "skill"],
                ["Going on", labelOf(CONCERN_OPTIONS, a.concern), "concern"],
              ]
                .filter(([, v]) => v)
                .map(([k, v, s]) => (
                  <li key={k}>
                    <button type="button" className="chip hover:border-trim" onClick={() => setStep(s as Step)}>
                      <span className="text-ink-muted">{k}:</span> {v}
                      <span className="sr-only">, change</span>
                    </button>
                  </li>
                ))}
            </ul>
            <PlanSummary result={result} showAlso={false} showBring={false} headingLevel={3} />
            <div className="border-t border-rule pt-5">
              <SendActions message={result.message} kind="request" onTexted={() => setTexted(true)} call={false} />
              <p className="mt-3 text-label text-ink-muted">Nothing is sent until you hit send.</p>
              {texted && (
                <p role="status" ref={(el) => el?.scrollIntoView({ block: "nearest" })} className="mt-3 flex items-center gap-2 font-semibold text-turf">
                  <Check size={18} strokeWidth={1.75} aria-hidden="true" />
                  Opened your messages. Hit send and Coach Shawn will get it.
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-rule bg-chalk px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] text-label sm:px-8">
        <p className="text-ink">
          Rather talk? Call or{" "}
          <a href={smsHref(smsBody.general)} className="text-link">
            text
          </a>{" "}
          <a href={business.phone.tel} className="text-link whitespace-nowrap">
            {business.phone.display}
          </a>
        </p>
      </div>
    </>
  );

  if (inline) {
    return (
      <div role="region" aria-labelledby={titleId} className="flex flex-col overflow-hidden rounded-card border border-rule bg-barn text-ink shadow-print">
        {inner}
      </div>
    );
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClosed}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className="planner fixed inset-x-0 bottom-0 m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[8px] bg-barn p-0 text-ink shadow-lift open:flex open:flex-col sm:inset-0 sm:m-auto sm:max-h-[88dvh] sm:max-w-[600px] sm:rounded-card"
    >
      {inner}
    </dialog>
  );
}
