import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

export interface StackCardProps extends HTMLAttributes<HTMLElement> {
  name: string;
  description: string;
  status?: string;
  evidenceCount?: number;
  tags?: string[];
  href?: string;
  actionLabel?: string;
}

const cardClasses =
  "flex h-full flex-col gap-4 rounded-lg border border-zinc-200 bg-white p-6 text-zinc-950 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50";

const mutedTextClasses = "text-sm leading-6 text-zinc-600 dark:text-zinc-400";

function formatEvidenceCount(count: number): string {
  return `${count} evidence ${count === 1 ? "item" : "items"}`;
}

function renderHeaderContent(props: StackCardProps): ReactNode {
  const {
    actionLabel = "View stack details",
    evidenceCount,
    href,
    name,
    status,
  } = props;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-lg font-semibold leading-7">
          {href ? (
            <a
              className="underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 dark:focus-visible:ring-zinc-50"
              href={href}
            >
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        {status ? (
          <span className="w-fit rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
            {status}
          </span>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
        {typeof evidenceCount === "number" ? (
          <span>{formatEvidenceCount(evidenceCount)}</span>
        ) : null}
        {href ? <span aria-hidden="true">{actionLabel}</span> : null}
      </div>
    </div>
  );
}

export const StackCard = forwardRef<HTMLElement, StackCardProps>(
  (
    {
      actionLabel,
      className,
      description,
      evidenceCount,
      href,
      name,
      status,
      tags = [],
      ...props
    },
    ref,
  ) => {
    const classes = className ? `${cardClasses} ${className}` : cardClasses;

    return (
      <article
        aria-label={`${name} stack details`}
        className={classes}
        ref={ref}
        {...props}
      >
        {renderHeaderContent({
          actionLabel,
          description,
          evidenceCount,
          href,
          name,
          status,
          tags,
        })}
        <p className={mutedTextClasses}>{description}</p>
        {tags.length > 0 ? (
          <ul
            aria-label={`${name} technologies`}
            className="flex flex-wrap gap-2"
          >
            {tags.map((tag) => (
              <li
                className="rounded-md bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                key={tag}
              >
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    );
  },
);

StackCard.displayName = "StackCard";
