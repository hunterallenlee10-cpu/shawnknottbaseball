"use client";

import { useState } from "react";
import {
  AGE_OPTIONS,
  CONCERN_OPTIONS,
  FINDER_SKILLS,
  TIMING_OPTIONS,
  getResult,
  type Answers,
} from "@/lib/finder";
import { planStore } from "@/lib/plan-store";
import { StitchMark } from "@/components/ui/Icons";
import { ChoiceGroup } from "./ChoiceGroup";
import { ProgressStitches } from "./ProgressStitches";
import { PlanSummary } from "./PlanSummary";
import { SendActions } from "./SendActions";

/**
 * The First Lesson Finder. Four tap questions on the left, a live result on the right
 * (stacked on phones, result directly under the last answer). Logic lives in lib/finder.ts.
 */
export function Finder() {
  const [a, setA] = useState<Answers>({});
  const set = (patch: Answers) => {
    const next = { ...a, ...patch };
    setA(next);
    planStore.set(next);
  };
  const result = getResult(a, "plan");
  const done = [!!a.age, !!a.skill, !!a.concern, !!a.timing];
  const started = done.some(Boolean);

  return (
    <div className="grid overflow-hidden rounded-card border border-rule bg-chalk shadow-lift lg:grid-cols-[1.05fr_1fr]">
      <form className="space-y-9 p-5 sm:p-8 lg:p-10" onSubmit={(e) => e.preventDefault()} aria-label="First Lesson Finder">
        <ProgressStitches done={done} />
        <ChoiceGroup name="age" step={1} legend="Who is training?" options={AGE_OPTIONS} value={a.age} onChange={(age) => set({ age })} cols="grid-cols-2" />
        <ChoiceGroup name="skill" step={2} legend="What are we working on?" options={FINDER_SKILLS} value={a.skill} onChange={(skill) => set({ skill })} />
        <ChoiceGroup name="concern" step={3} legend="What's going on right now?" options={CONCERN_OPTIONS} value={a.concern} onChange={(concern) => set({ concern })} />
        <ChoiceGroup name="timing" step={4} legend="When?" options={TIMING_OPTIONS} value={a.timing} onChange={(timing) => set({ timing })} cols="sm:grid-cols-1">
          <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 font-medium text-ink">
            <input
              type="checkbox"
              checked={!!a.far}
              onChange={(e) => set({ far: e.target.checked })}
              className="size-5 shrink-0 cursor-pointer accent-trim"
            />
            We&apos;re more than an hour away
          </label>
        </ChoiceGroup>
      </form>

      <div className="border-t border-rule bg-barn p-5 sm:p-8 lg:border-t-0 lg:border-l lg:p-10">
        <div className="lg:sticky lg:top-28" aria-live="polite" aria-atomic="false">
          <p className="eyebrow text-trim">Your first lesson plan</p>
          {a.skill ? (
            <div key={a.skill} className="finder-result mt-4 space-y-8">
              <PlanSummary result={result} />
              <div className="border-t border-rule pt-6">
                {!result.complete && (
                  <p className="mb-4 text-label text-ink-muted">
                    Answer all four for the full plan. You can send it any time.
                  </p>
                )}
                <SendActions message={result.message} kind="plan" />
              </div>
            </div>
          ) : (
            <div className="mt-4 rounded-card border border-dashed border-rule p-6 text-ink-muted">
              <StitchMark className="text-stitch" />
              <p className="mt-3 font-display text-h3 font-extrabold text-ink">
                {started ? "Now pick what you're working on." : "Your plan builds here as you tap."}
              </p>
              <p className="mt-2">
                The exact first lesson to book, what to bring, and the two links you need. No form, no email
                address.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
