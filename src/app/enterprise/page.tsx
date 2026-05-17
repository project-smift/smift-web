import {
  PublicAuthActions,
  PublicProductFrame,
  PublicRouteHeader,
} from "@/app/_public/PublicProductFrame";
import { architectureSections } from "@/content/smift";

export default function EnterprisePage() {
  return (
    <PublicProductFrame currentPath="/enterprise">
      <PublicRouteHeader
        eyebrow="Enterprise"
        summary="Smift presents the demo as a governed path from untrusted work intake to reviewed workflow output."
        title="Enterprise-ready control points"
      />
      <section
        aria-labelledby="enterprise-controls"
        className="grid gap-4 md:grid-cols-3"
      >
        <h2 className="sr-only" id="enterprise-controls">
          Enterprise control points
        </h2>
        {architectureSections
          .filter((section) =>
            ["smift-ai-core", "smift-openclaw", "smift-back"].includes(
              section.name,
            ),
          )
          .map((section) => (
            <article
              className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800"
              key={section.name}
            >
              <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                {section.status}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                {section.description}
              </p>
            </article>
          ))}
      </section>
      <PublicAuthActions returnPath="/enterprise" />
    </PublicProductFrame>
  );
}
