import type { ReactNode } from "react";
import { AuthCTA } from "@/components/ui/buttons/AuthCTA";
import { PublicNav } from "@/components/ui/navigation/PublicNav";
import { publicNavLinks, smiftLandingContent } from "@/content/smift";
import { getPublicConfig } from "@/lib/config";

export type PublicProductFrameProps = {
  children: ReactNode;
  currentPath: string;
};

export type PublicRouteHeaderProps = {
  eyebrow: string;
  summary: string;
  title: string;
};

export type PublicAuthActionsProps = {
  className?: string;
  returnPath: string;
};

export function PublicProductFrame({
  children,
  currentPath,
}: PublicProductFrameProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicNav
        brandLabel={smiftLandingContent.brand}
        links={publicNavLinks.map((link) => ({
          ...link,
          current: link.href === currentPath,
        }))}
      />
      <main className="mx-auto flex w-full max-w-[88rem] flex-col gap-10 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}

export function PublicRouteHeader({
  eyebrow,
  summary,
  title,
}: PublicRouteHeaderProps) {
  return (
    <header className="grid gap-4">
      <p className="w-fit rounded-md bg-zinc-100 px-3 py-2 text-sm font-semibold leading-none text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
        {eyebrow}
      </p>
      <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-zinc-950 md:text-5xl dark:text-zinc-50">
        {title}
      </h1>
      <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
        {summary}
      </p>
    </header>
  );
}

export function PublicAuthActions({
  className,
  returnPath,
}: PublicAuthActionsProps) {
  const config = getPublicConfig();
  const sharedAuthProps = {
    allowedAuthBaseUrls: [config.webAppAuthBaseUrl],
    allowedReturnPaths: config.allowedReturnPaths,
    authBaseUrl: config.webAppAuthBaseUrl,
    returnPath,
  } as const;

  return (
    <div
      className={["flex flex-col gap-3 sm:flex-row sm:items-center", className]
        .filter(Boolean)
        .join(" ")}
    >
      <AuthCTA {...sharedAuthProps} intent="create-account">
        Create account
      </AuthCTA>
      <AuthCTA {...sharedAuthProps} intent="login" variant="secondary">
        Log in
      </AuthCTA>
    </div>
  );
}
