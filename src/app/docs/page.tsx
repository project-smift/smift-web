import {
  PublicAuthActions,
  PublicProductFrame,
  PublicRouteHeader,
} from "@/app/_public/PublicProductFrame";
import { architectureSections, demoNarrative } from "@/content/smift";

export default function DocsPage() {
  return (
    <PublicProductFrame currentPath="/docs">
      <PublicRouteHeader
        eyebrow="Docs"
        summary="Public implementation notes for the Smift demo boundary, architecture roles, and judge flow."
        title="Build notes for the governed workflow demo"
      />
      <section
        aria-labelledby="docs-sections"
        className="grid gap-4 md:grid-cols-3"
      >
        <h2 className="sr-only" id="docs-sections">
          Documentation sections
        </h2>
        {architectureSections.slice(0, 6).map((section) => (
          <article
            className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800"
            key={section.name}
          >
            <h3 className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
              {section.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
              {section.description}
            </p>
          </article>
        ))}
      </section>
      <section className="grid gap-3 border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
          Demo sequence
        </h2>
        <ol className="grid gap-3 text-sm leading-6 text-zinc-700 md:grid-cols-5 dark:text-zinc-300">
          {demoNarrative.steps.map((step) => (
            <li
              className="rounded-md border border-zinc-200 p-4 dark:border-zinc-800"
              key={step.id}
            >
              {step.title}
            </li>
          ))}
        </ol>
      </section>
      <PublicAuthActions returnPath="/docs" />
    </PublicProductFrame>
  );
}
