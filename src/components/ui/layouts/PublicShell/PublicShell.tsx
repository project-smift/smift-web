import type { ReactNode } from "react";
import styles from "./PublicShellStyles.module.css";

export type PublicShellLink = {
  href: string;
  label: string;
  ariaLabel?: string;
  rel?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
};

export type PublicShellCta = PublicShellLink & {
  variant?: "primary" | "secondary";
};

export type PublicShellProps = {
  brandName: string;
  brandHref?: string;
  navLinks?: readonly PublicShellLink[];
  ctas?: readonly PublicShellCta[];
  children: ReactNode;
};

function getExternalRel(link: PublicShellLink) {
  if (link.rel) {
    return link.rel;
  }

  return link.target === "_blank" ? "noopener noreferrer" : undefined;
}

export function PublicShell({
  brandName,
  brandHref = "/",
  navLinks = [],
  ctas = [],
  children,
}: PublicShellProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <a className={styles.brand} href={brandHref}>
          {brandName}
        </a>

        {navLinks.length > 0 ? (
          <nav className={styles.nav} aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                aria-label={link.ariaLabel}
                className={styles.navLink}
                href={link.href}
                key={`${link.href}:${link.label}`}
                rel={getExternalRel(link)}
                target={link.target}
              >
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}

        {ctas.length > 0 ? (
          <div className={styles.ctas}>
            {ctas.map((cta) => (
              <a
                aria-label={cta.ariaLabel}
                className={
                  cta.variant === "secondary"
                    ? styles.secondaryCta
                    : styles.primaryCta
                }
                href={cta.href}
                key={`${cta.href}:${cta.label}`}
                rel={getExternalRel(cta)}
                target={cta.target}
              >
                {cta.label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <main className={styles.main}>{children}</main>
    </div>
  );
}
