import { PublicAuthActions } from "@/app/_public/PublicProductFrame";
import { StackCard } from "@/components/ui/cards/StackCard";
import { DemoNarrative } from "@/components/ui/data-display/DemoNarrative";
import { EvidenceSummary } from "@/components/ui/data-display/EvidenceSummary";
import { PublicShell } from "@/components/ui/layouts/PublicShell";
import {
  architectureSections,
  bobEvidenceSummary,
  demoNarrative,
  publicEvidenceItems,
  publicHeroCtas,
  publicNavLinks,
  smiftLandingContent,
} from "@/content/smift";

export default function Home() {
  return (
    <PublicShell
      brandName={smiftLandingContent.brand}
      ctas={publicHeroCtas}
      navLinks={publicNavLinks}
    >
      <section
        aria-labelledby="smift-title"
        className="grid min-h-[calc(100svh-12rem)] content-center gap-12 pb-10 md:grid-cols-[minmax(0,1.08fr)_minmax(21rem,0.92fr)] md:items-center md:pb-14"
      >
        <div className="flex flex-col gap-7">
          <p className="w-fit rounded-md bg-zinc-100 px-3 py-2 text-sm font-semibold leading-none text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
            {smiftLandingContent.eyebrow}
          </p>
          <div className="flex flex-col gap-5">
            <h1
              className="text-5xl font-semibold leading-none text-zinc-950 md:text-7xl dark:text-zinc-50"
              id="smift-title"
            >
              {smiftLandingContent.title}
            </h1>
            <p className="max-w-3xl text-xl leading-8 text-zinc-700 dark:text-zinc-300">
              {smiftLandingContent.oneLiner}
            </p>
          </div>
          <p className="max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            {smiftLandingContent.challenge}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {publicHeroCtas.map((cta) => (
              <a
                className={
                  cta.variant === "primary"
                    ? "inline-flex min-h-12 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-300"
                    : "inline-flex min-h-12 items-center justify-center rounded-md border border-zinc-300 px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-50 dark:hover:bg-zinc-900"
                }
                href={cta.href}
                key={cta.href}
              >
                {cta.label}
              </a>
            ))}
          </div>
          <PublicAuthActions returnPath="/demo" />
        </div>

        <aside
          aria-label="Demo path preview"
          className="grid gap-3 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
        >
          <p className="text-sm font-semibold uppercase text-zinc-500 dark:text-zinc-400">
            Demo path
          </p>
          <ol className="grid gap-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            <li>Channel trigger is labeled as untrusted data.</li>
            <li>Bob-assisted review produces redacted findings.</li>
            <li>Governed workflow waits for human approval.</li>
          </ol>
          <p className="border-t border-zinc-200 pt-4 text-sm leading-6 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            {smiftLandingContent.demoEntry}
          </p>
        </aside>
      </section>

      <section
        aria-labelledby="architecture-evidence"
        className="grid gap-6 border-t border-zinc-200 pt-8 md:grid-cols-[18rem_minmax(0,1fr)] dark:border-zinc-800"
      >
        <div>
          <h2
            className="text-2xl font-semibold leading-8 text-zinc-950 dark:text-zinc-50"
            id="architecture-evidence"
          >
            {smiftLandingContent.proofHintTitle}
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {smiftLandingContent.proofHint}
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {architectureSections.slice(0, 3).map((item) => (
            <StackCard
              description={item.description}
              evidenceCount={item.evidenceCount}
              key={item.name}
              name={item.name}
              status={item.status}
              tags={[...item.tags]}
            />
          ))}
        </div>
      </section>

      <section
        aria-labelledby="stack-roles"
        className="grid gap-4 pt-12 md:grid-cols-3"
      >
        <div className="md:col-span-3">
          <h2
            className="text-2xl font-semibold leading-8 text-zinc-950 dark:text-zinc-50"
            id="stack-roles"
          >
            Public stack roles
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            Every repository has a visible role in the governed demo, and the
            public site summarizes only redacted evidence.
          </p>
        </div>
        {architectureSections.map((item) => (
          <StackCard
            description={item.description}
            evidenceCount={item.evidenceCount}
            key={item.name}
            name={item.name}
            status={item.status}
            tags={[...item.tags]}
          />
        ))}
      </section>

      <section className="grid gap-4 pt-12 md:grid-cols-2">
        <EvidenceSummary evidence={[...bobEvidenceSummary]} title="IBM Bob" />
        <EvidenceSummary
          evidence={[...publicEvidenceItems]}
          title="Stack evidence"
        />
      </section>

      <DemoNarrative
        className="mt-12"
        eyebrow={demoNarrative.eyebrow}
        steps={[...demoNarrative.steps]}
        summary={demoNarrative.summary}
        title={demoNarrative.title}
      />
    </PublicShell>
  );
}
