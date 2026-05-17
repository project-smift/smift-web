import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  getPublicConfig,
  hasSecretLikeValue,
  isSafeReturnPath,
  PublicConfigError,
} from "./config";

const validEnv = {
  NEXT_PUBLIC_SITE_URL: "https://smift.example",
  NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL: "https://app.smift.example/auth",
  NEXT_PUBLIC_ALLOWED_RETURN_PATHS:
    "/,/demo,/docs,/download,/evidence,/security,/enterprise",
};

describe("public config", () => {
  test("loads validated public-only configuration", () => {
    const config = getPublicConfig(validEnv);

    expect(config.siteUrl).toBe("https://smift.example");
    expect(config.webAppAuthBaseUrl).toBe("https://app.smift.example/auth");
    expect(config.allowedReturnPaths).toContain("/evidence");
  });

  test("throws a typed error for a missing key without echoing a value", () => {
    expect(() => getPublicConfig({})).toThrow(PublicConfigError);

    try {
      getPublicConfig({
        NEXT_PUBLIC_SITE_URL: "https://smift.example",
        NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL: "super-secret-auth-host",
      });
    } catch (error) {
      expect(error).toBeInstanceOf(PublicConfigError);
      expect((error as PublicConfigError).key).toBe(
        "NEXT_PUBLIC_ALLOWED_RETURN_PATHS",
      );
      expect((error as Error).message).not.toContain("super-secret-auth-host");
    }
  });

  test("rejects public environment keys and values that look secret-like", () => {
    expect(() =>
      getPublicConfig({
        ...validEnv,
        NEXT_PUBLIC_API_TOKEN: "replace-with-real-token",
      }),
    ).toThrow(PublicConfigError);

    expect(() =>
      getPublicConfig({
        ...validEnv,
        NEXT_PUBLIC_MARKETING_LABEL: "sk_live_1234567890",
      }),
    ).toThrow(PublicConfigError);
  });

  test("allows only safe relative return paths", () => {
    expect(isSafeReturnPath("/demo")).toBe(true);
    expect(isSafeReturnPath("https://evil.example/demo")).toBe(false);
    expect(isSafeReturnPath("//evil.example/demo")).toBe(false);
    expect(isSafeReturnPath("/demo?token=abc")).toBe(false);
    expect(isSafeReturnPath("/workspace/123")).toBe(false);
  });

  test("detects secret-like values without reporting the value", () => {
    expect(hasSecretLikeValue("replace-with-real-token")).toBe(true);
    expect(hasSecretLikeValue("public evidence packet")).toBe(false);
  });

  test("keeps Bun as the only package lockfile", () => {
    const root = join(import.meta.dir, "..", "..");

    expect(existsSync(join(root, "bun.lock"))).toBe(true);
    expect(existsSync(join(root, "package-lock.json"))).toBe(false);
    expect(existsSync(join(root, "yarn.lock"))).toBe(false);
    expect(existsSync(join(root, "pnpm-lock.yaml"))).toBe(false);
  });
});
