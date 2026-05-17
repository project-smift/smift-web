export class PublicConfigError extends Error {
  constructor(
    readonly key: string,
    reason: string,
  ) {
    super(`Invalid public configuration for ${key}: ${reason}.`);
    this.name = "PublicConfigError";
  }
}

export type PublicConfig = {
  siteUrl: string;
  webAppAuthBaseUrl: string;
  allowedReturnPaths: readonly string[];
};

type PublicEnv = Record<string, string | undefined>;

const REQUIRED_PUBLIC_KEYS = [
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL",
  "NEXT_PUBLIC_ALLOWED_RETURN_PATHS",
] as const;

const SECRET_KEY_PATTERN =
  /(secret|token|password|credential|private|api[_-]?key|session|cookie)/i;

const SECRET_VALUE_PATTERNS = [
  /sk_(live|test)_[a-z0-9]/i,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\b(bearer|basic)\s+[a-z0-9._~+/-]+=*/i,
  /(replace-with-real|changeme-token|real-token)/i,
];

const DISALLOWED_RETURN_QUERY_KEYS = [
  "token",
  "email",
  "workspace",
  "workspaceId",
  "session",
  "code",
] as const;

export function hasSecretLikeValue(value: string): boolean {
  return SECRET_VALUE_PATTERNS.some((pattern) => pattern.test(value));
}

function requirePublicValue(
  env: PublicEnv,
  key: (typeof REQUIRED_PUBLIC_KEYS)[number],
) {
  const value = env[key];

  if (!value) {
    throw new PublicConfigError(key, "missing required key");
  }

  if (hasSecretLikeValue(value)) {
    throw new PublicConfigError(key, "value looks secret-like");
  }

  return value;
}

function assertNoSecretShapedPublicEnv(env: PublicEnv) {
  for (const [key, value] of Object.entries(env)) {
    if (!key.startsWith("NEXT_PUBLIC_")) {
      continue;
    }

    if (SECRET_KEY_PATTERN.test(key)) {
      throw new PublicConfigError(key, "public key name looks secret-like");
    }

    if (value && hasSecretLikeValue(value)) {
      throw new PublicConfigError(key, "public value looks secret-like");
    }
  }
}

function parseUrl(value: string, key: string) {
  try {
    const url = new URL(value);

    if (url.protocol !== "https:") {
      throw new PublicConfigError(key, "must use https");
    }

    return url;
  } catch (error) {
    if (error instanceof PublicConfigError) {
      throw error;
    }

    throw new PublicConfigError(key, "must be a valid absolute URL");
  }
}

export function isSafeReturnPath(path: string): boolean {
  if (!path.startsWith("/") || path.startsWith("//")) {
    return false;
  }

  try {
    const url = new URL(path, "https://public.smift.local");

    if (`${url.pathname}${url.search}${url.hash}` !== path) {
      return false;
    }

    for (const key of DISALLOWED_RETURN_QUERY_KEYS) {
      if (url.searchParams.has(key)) {
        return false;
      }
    }

    return !/\/(workspace|account|session|token)(\/|$)/i.test(url.pathname);
  } catch {
    return false;
  }
}

function parseAllowedReturnPaths(value: string) {
  const paths = value
    .split(",")
    .map((path) => path.trim())
    .filter(Boolean);

  if (paths.length === 0) {
    throw new PublicConfigError(
      "NEXT_PUBLIC_ALLOWED_RETURN_PATHS",
      "must include at least one path",
    );
  }

  for (const path of paths) {
    if (!isSafeReturnPath(path)) {
      throw new PublicConfigError(
        "NEXT_PUBLIC_ALLOWED_RETURN_PATHS",
        "contains an unsafe return path",
      );
    }
  }

  return paths;
}

export function getPublicConfig(env: PublicEnv = process.env): PublicConfig {
  assertNoSecretShapedPublicEnv(env);

  const siteUrl = requirePublicValue(env, "NEXT_PUBLIC_SITE_URL");
  const webAppAuthBaseUrl = requirePublicValue(
    env,
    "NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL",
  );
  const allowedReturnPaths = requirePublicValue(
    env,
    "NEXT_PUBLIC_ALLOWED_RETURN_PATHS",
  );

  return {
    siteUrl: parseUrl(siteUrl, "NEXT_PUBLIC_SITE_URL").origin,
    webAppAuthBaseUrl: parseUrl(
      webAppAuthBaseUrl,
      "NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL",
    )
      .toString()
      .replace(/\/$/, ""),
    allowedReturnPaths: parseAllowedReturnPaths(allowedReturnPaths),
  };
}
