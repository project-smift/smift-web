import { forwardRef, type HTMLAttributes } from "react";

export type DemoNarrativeStep = {
  id: string;
  title: string;
  body: string;
  evidenceLabel?: string;
};

export type DemoNarrativeProps = HTMLAttributes<HTMLElement> & {
  eyebrow?: string;
  title: string;
  summary: string;
  steps: readonly DemoNarrativeStep[];
};

export const DemoNarrative = forwardRef<HTMLElement, DemoNarrativeProps>(
  function DemoNarrative(
    { className, eyebrow, steps, summary, title, ...sectionProps },
    ref,
  ) {
    return (
      <section
        {...sectionProps}
        className={[
          "grid gap-6 rounded-md border border-zinc-200 bg-background p-5 text-foreground dark:border-zinc-800",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        ref={ref}
      >
        <div className="grid gap-2">
          {eyebrow ? (
            <p className="text-sm font-medium uppercase tracking-normal text-zinc-500 dark:text-zinc-400">
              {eyebrow}
            </p>
          ) : null}
          <h2 className="text-2xl font-semibold leading-tight">{title}</h2>
          <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
            {summary}
          </p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              className="grid gap-3 rounded-md border border-zinc-200 p-4 dark:border-zinc-800"
              key={step.id}
            >
              <span
                aria-hidden="true"
                className="flex size-8 items-center justify-center rounded-full bg-zinc-100 text-sm font-semibold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                {index + 1}
              </span>
              <div className="grid gap-2">
                <h3 className="text-base font-semibold">{step.title}</h3>
                <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  {step.body}
                </p>
                {step.evidenceLabel ? (
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
                    {step.evidenceLabel}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  },
);
