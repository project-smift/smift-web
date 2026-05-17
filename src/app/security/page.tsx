import {
  PublicAuthActions,
  PublicProductFrame,
  PublicRouteHeader,
} from "@/app/_public/PublicProductFrame";

const securityChecks = [
  "Channel input, model output, repository content, and generated artifacts are treated as untrusted until reviewed.",
  "Public configuration is validated through one typed module and rejects secret-shaped values.",
  "Auth handoff accepts only HTTPS auth bases and allowlisted relative return paths.",
  "Evidence downloads are available only when artifacts are public and redacted.",
] as const;

export default function SecurityPage() {
  return (
    <PublicProductFrame currentPath="/security">
      <PublicRouteHeader
        eyebrow="Security"
        summary="The public site shows only curated content, safe links, and redacted artifacts. It does not call private workflow APIs directly."
        title="Zero-trust public boundary"
      />
      <section
        aria-labelledby="security-checks"
        className="grid gap-4 md:grid-cols-2"
      >
        <h2 className="sr-only" id="security-checks">
          Security checks
        </h2>
        {securityChecks.map((check) => (
          <article
            className="rounded-md border border-zinc-200 p-4 text-sm leading-6 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300"
            key={check}
          >
            {check}
          </article>
        ))}
      </section>
      <PublicAuthActions returnPath="/security" />
    </PublicProductFrame>
  );
}
