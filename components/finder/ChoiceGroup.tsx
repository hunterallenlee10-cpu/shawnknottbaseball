"use client";

/**
 * A radio group of large cards: real fieldset, legend and radio inputs,
 * so arrow keys move within the group and screen readers announce it properly.
 */
export function ChoiceGroup<T extends string>({
  name,
  legend,
  step,
  options,
  value,
  onChange,
  cols = "sm:grid-cols-2",
  children,
}: {
  name: string;
  legend: string;
  step: number;
  options: { value: T; label: string }[];
  value?: T;
  onChange: (v: T) => void;
  cols?: string;
  children?: React.ReactNode;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="flex items-baseline gap-3 font-display text-h3 font-extrabold text-ink">
        <span className="text-[0.75em] font-bold text-trim tabular-nums">{step}.</span>
        {legend}
      </legend>
      <div className={`mt-4 grid gap-2.5 ${cols}`}>
        {options.map((o) => {
          const id = `${name}-${o.value}`;
          return (
            <label
              key={o.value}
              htmlFor={id}
              className="group relative flex min-h-14 cursor-pointer items-center gap-3 rounded-card border border-rule bg-chalk px-4 py-3 font-semibold text-ink transition-colors hover:border-ink-muted has-[:checked]:border-trim has-[:checked]:bg-trim-50 has-[:checked]:text-trim-700 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-trim"
            >
              <input
                id={id}
                type="radio"
                name={name}
                value={o.value}
                checked={value === o.value}
                onChange={() => onChange(o.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="grid size-5 shrink-0 place-items-center rounded-full border-[1.5px] border-ink-muted group-has-[:checked]:border-trim"
              >
                <span className="size-2.5 scale-0 rounded-full bg-trim transition-transform group-has-[:checked]:scale-100" />
              </span>
              <span className="leading-snug">{o.label}</span>
            </label>
          );
        })}
      </div>
      {children}
    </fieldset>
  );
}
