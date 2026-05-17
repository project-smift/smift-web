import { type AnchorHTMLAttributes, forwardRef } from "react";

export type PublicNavLink = {
  label: string;
  href: string;
  current?: boolean;
  external?: boolean;
};

export type PublicNavProps = {
  brandLabel: string;
  brandHref?: string;
  links: readonly PublicNavLink[];
  cta?: {
    label: string;
    href: string;
  };
  ariaLabel?: string;
};

export const PublicNav = forwardRef<HTMLElement, PublicNavProps>(
  function PublicNav(
    {
      ariaLabel = "Public navigation",
      brandHref = "/",
      brandLabel,
      cta,
      links,
    },
    ref,
  ) {
    const safeBrandHref = getSafePublicHref(brandHref) ?? "/";
    const safeCtaHref = cta ? getSafePublicHref(cta.href) : null;

    return (
      <nav
        aria-label={ariaLabel}
        className="flex w-full items-center justify-between gap-4 border-b border-zinc-200 bg-background px-4 py-3 text-foreground dark:border-zinc-800"
        ref={ref}
      >
        <a
          className="shrink-0 text-base font-semibold tracking-normal"
          href={safeBrandHref}
        >
          {brandLabel}
        </a>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-2">
          <ul className="flex min-w-0 items-center gap-1 overflow-x-auto">
            {links.map((link) => {
              const href = getSafePublicHref(link.href);
              if (!href) {
                return null;
              }

              return (
                <li className="shrink-0" key={`${link.label}:${href}`}>
                  <PublicNavAnchor
                    aria-current={link.current ? "page" : undefined}
                    external={link.external}
                    href={href}
                  >
                    {link.label}
                  </PublicNavAnchor>
                </li>
              );
            })}
          </ul>
          {cta && safeCtaHref ? (
            <PublicNavAnchor
              className="hidden border border-zinc-300 font-semibold sm:inline-flex dark:border-zinc-700"
              href={safeCtaHref}
            >
              {cta.label}
            </PublicNavAnchor>
          ) : null}
        </div>
      </nav>
    );
  },
);

type PublicNavAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  external?: boolean;
};

function PublicNavAnchor({
  children,
  className,
  external = false,
  rel,
  target,
  ...props
}: PublicNavAnchorProps) {
  const safeTarget = external ? "_blank" : target;
  const safeRel =
    safeTarget === "_blank"
      ? ["noopener", "noreferrer", rel].filter(Boolean).join(" ")
      : rel;

  return (
    <a
      {...props}
      className={[
        "inline-flex min-h-10 items-center rounded-md px-3 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-foreground dark:focus-visible:outline-zinc-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      rel={safeRel}
      target={safeTarget}
    >
      {children}
    </a>
  );
}

export function getSafePublicHref(href: string): string | null {
  if (!href || href.includes("\\") || /^[a-z][a-z0-9+.-]*:/i.test(href)) {
    try {
      const url = new URL(href);
      return url.protocol === "https:" && !url.username && !url.password
        ? url.toString()
        : null;
    } catch {
      return null;
    }
  }

  if (!href.startsWith("/") || href.startsWith("//")) {
    return null;
  }

  const parsed = new URL(href, "https://public.smift.invalid");
  return `${parsed.pathname}${parsed.search}${parsed.hash}`;
}
