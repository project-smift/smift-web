import { type AnchorHTMLAttributes, forwardRef } from "react";

const SENSITIVE_QUERY_KEYS = new Set([
  "access_token",
  "api_key",
  "auth_token",
  "email",
  "id_token",
  "session",
  "session_id",
  "token",
  "user",
  "user_email",
  "workspace",
  "workspace_id",
  "workspaceid",
]);

const SENSITIVE_PATH_SEGMENTS = new Set([
  "email",
  "invite",
  "session",
  "token",
  "user",
  "workspace",
  "workspaces",
]);

const EMAIL_VALUE_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type AuthCTAVariant = "primary" | "secondary";
export type AuthCTAIntent = "create-account" | "login";

export type AuthCTAProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "children" | "href"
> & {
  authBaseUrl: string;
  returnPath: string;
  allowedAuthBaseUrls: readonly string[];
  allowedReturnPaths: readonly string[];
  children: string;
  intent?: AuthCTAIntent;
  variant?: AuthCTAVariant;
  disabledLabel?: string;
};

export function buildAuthHandoffHref({
  authBaseUrl,
  intent,
  returnPath,
  allowedAuthBaseUrls,
  allowedReturnPaths,
}: Pick<
  AuthCTAProps,
  "allowedAuthBaseUrls" | "allowedReturnPaths" | "authBaseUrl" | "returnPath"
> & {
  intent?: AuthCTAIntent;
}): string | null {
  const safeBaseUrl = normalizeAllowedAuthBaseUrl(
    authBaseUrl,
    allowedAuthBaseUrls,
  );
  const safeReturnPath = normalizeAllowedReturnPath(
    returnPath,
    allowedReturnPaths,
  );

  if (!safeBaseUrl || !safeReturnPath) {
    return null;
  }

  const handoffUrl = new URL(safeBaseUrl);
  handoffUrl.searchParams.set("return_to", safeReturnPath);
  if (intent) {
    handoffUrl.searchParams.set("intent", intent);
  }

  return handoffUrl.toString();
}

export const AuthCTA = forwardRef<HTMLAnchorElement, AuthCTAProps>(
  function AuthCTA(
    {
      allowedAuthBaseUrls,
      allowedReturnPaths,
      authBaseUrl,
      className,
      children,
      disabledLabel = "Authentication unavailable",
      intent,
      returnPath,
      variant = "primary",
      rel,
      target,
      ...anchorProps
    },
    ref,
  ) {
    const href = buildAuthHandoffHref({
      allowedAuthBaseUrls,
      allowedReturnPaths,
      authBaseUrl,
      intent,
      returnPath,
    });
    const classNames = [
      "inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
      variant === "primary"
        ? "bg-foreground text-background hover:bg-zinc-800 focus-visible:outline-zinc-950 dark:hover:bg-zinc-200 dark:focus-visible:outline-zinc-50"
        : "border border-zinc-300 bg-transparent text-foreground hover:bg-zinc-100 focus-visible:outline-zinc-800 dark:border-zinc-700 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (!href) {
      return (
        <button
          aria-disabled="true"
          className={`${classNames} cursor-not-allowed opacity-60`}
          disabled
          type="button"
        >
          {disabledLabel}
        </button>
      );
    }

    const safeRel =
      target === "_blank"
        ? ["noopener", "noreferrer", rel].filter(Boolean).join(" ")
        : rel;

    return (
      <a
        {...anchorProps}
        className={classNames}
        href={href}
        ref={ref}
        rel={safeRel}
        target={target}
      >
        {children}
      </a>
    );
  },
);

function normalizeAllowedAuthBaseUrl(
  authBaseUrl: string,
  allowedAuthBaseUrls: readonly string[],
): string | null {
  const candidate = parseHttpsUrl(authBaseUrl);
  if (!candidate || candidate.username || candidate.password) {
    return null;
  }

  const normalizedCandidate = normalizeUrlWithoutHash(candidate);
  const isAllowed = allowedAuthBaseUrls.some((allowedBaseUrl) => {
    const allowed = parseHttpsUrl(allowedBaseUrl);
    return allowed
      ? normalizeUrlWithoutHash(allowed) === normalizedCandidate
      : false;
  });

  return isAllowed ? normalizedCandidate : null;
}

function normalizeAllowedReturnPath(
  returnPath: string,
  allowedReturnPaths: readonly string[],
): string | null {
  if (!isSafeRelativePath(returnPath) || hasSensitiveUrlData(returnPath)) {
    return null;
  }

  const normalizedPath = normalizeRelativePath(returnPath);
  const isAllowed = allowedReturnPaths.some(
    (allowedPath) =>
      isSafeRelativePath(allowedPath) &&
      !hasSensitiveUrlData(allowedPath) &&
      normalizeRelativePath(allowedPath) === normalizedPath,
  );

  return isAllowed ? normalizedPath : null;
}

function parseHttpsUrl(value: string): URL | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

function normalizeUrlWithoutHash(url: URL): string {
  const normalized = new URL(url.toString());
  normalized.hash = "";
  return normalized.toString();
}

function isSafeRelativePath(path: string): boolean {
  return (
    path.startsWith("/") &&
    !path.startsWith("//") &&
    !path.includes("\\") &&
    !/^[a-z][a-z0-9+.-]*:/i.test(path)
  );
}

function normalizeRelativePath(path: string): string {
  const url = new URL(path, "https://public.smift.invalid");
  return `${url.pathname}${url.search}`;
}

function hasSensitiveUrlData(path: string): boolean {
  const url = new URL(path, "https://public.smift.invalid");
  const pathSegments = url.pathname
    .split("/")
    .map((segment) => segment.toLowerCase())
    .filter(Boolean);

  if (pathSegments.some((segment) => SENSITIVE_PATH_SEGMENTS.has(segment))) {
    return true;
  }

  for (const [key, value] of url.searchParams.entries()) {
    const normalizedKey = key.toLowerCase();
    if (
      SENSITIVE_QUERY_KEYS.has(normalizedKey) ||
      normalizedKey.includes("token") ||
      normalizedKey.includes("secret") ||
      normalizedKey.includes("email") ||
      normalizedKey.includes("workspace") ||
      EMAIL_VALUE_PATTERN.test(value)
    ) {
      return true;
    }
  }

  return false;
}
