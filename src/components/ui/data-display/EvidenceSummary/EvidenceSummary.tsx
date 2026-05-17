import { forwardRef, type HTMLAttributes } from "react";

export interface EvidenceSummaryItem {
  id: string;
  label: string;
  summary: string;
  value?: string;
}

export interface EvidenceSummaryProps extends HTMLAttributes<HTMLElement> {
  title: string;
  evidence: EvidenceSummaryItem[];
  emptyMessage?: string;
}

const sectionClasses =
  "rounded-lg border border-zinc-200 bg-white p-6 text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50";

export const EvidenceSummary = forwardRef<HTMLElement, EvidenceSummaryProps>(
  (
    {
      className,
      emptyMessage = "No public evidence is available.",
      evidence,
      title,
      ...props
    },
    ref,
  ) => {
    const classes = className
      ? `${sectionClasses} ${className}`
      : sectionClasses;

    return (
      <section
        aria-label={`${title} evidence summary`}
        className={classes}
        ref={ref}
        {...props}
      >
        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold leading-7">{title}</h2>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {evidence.length}{" "}
            {evidence.length === 1
              ? "public evidence item"
              : "public evidence items"}
          </p>
        </div>

        {evidence.length === 0 ? (
          <output
            aria-live="polite"
            className="mt-4 block text-sm leading-6 text-zinc-600 dark:text-zinc-400"
          >
            {emptyMessage}
          </output>
        ) : (
          <ul className="mt-5 flex flex-col gap-4">
            {evidence.map((item) => (
              <li
                className="border-t border-zinc-200 pt-4 first:border-t-0 first:pt-0 dark:border-zinc-800"
                key={item.id}
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="text-base font-medium leading-6">
                    {item.label}
                  </h3>
                  {item.value ? (
                    <span className="w-fit rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                      {item.value}
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {item.summary}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  },
);

EvidenceSummary.displayName = "EvidenceSummary";
