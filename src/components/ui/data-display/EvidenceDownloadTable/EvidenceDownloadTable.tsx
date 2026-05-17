import { forwardRef, type HTMLAttributes } from "react";

const SENSITIVE_DOWNLOAD_QUERY_KEYS = new Set([
  "access_token",
  "api_key",
  "email",
  "session",
  "session_id",
  "token",
  "workspace",
  "workspace_id",
  "workspaceid",
]);

export type EvidenceArtifactVisibility = "private" | "public" | "restricted";
export type EvidenceArtifactRedactionStatus =
  | "pending"
  | "redacted"
  | "unredacted";

export type EvidenceArtifact = {
  checksum: string;
  id: string;
  fileType: string;
  name: string;
  description?: string;
  fileSizeLabel?: string;
  downloadHref?: string;
  redactionStatus: EvidenceArtifactRedactionStatus;
  updatedAtLabel?: string;
  visibility: EvidenceArtifactVisibility;
  workflowPhase: string;
};

export type EvidenceDownloadTableProps = HTMLAttributes<HTMLDivElement> & {
  artifacts: readonly EvidenceArtifact[];
  caption?: string;
  emptyLabel?: string;
};

export const EvidenceDownloadTable = forwardRef<
  HTMLDivElement,
  EvidenceDownloadTableProps
>(function EvidenceDownloadTable(
  {
    artifacts,
    caption = "Evidence artifacts",
    className,
    emptyLabel = "No public redacted evidence artifacts are available.",
    ...divProps
  },
  ref,
) {
  if (artifacts.length === 0) {
    return (
      <div
        {...divProps}
        className={[
          "rounded-md border border-zinc-200 bg-background p-4 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-300",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        ref={ref}
      >
        {emptyLabel}
      </div>
    );
  }

  return (
    <div
      {...divProps}
      className={[
        "overflow-x-auto rounded-md border border-zinc-200 bg-background dark:border-zinc-800",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      ref={ref}
    >
      <table className="w-full min-w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="border-b border-zinc-200 text-xs uppercase tracking-normal text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
          <tr>
            <th className="px-4 py-3 font-semibold" scope="col">
              Artifact
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Phase
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Visibility
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Redaction
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              File
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Checksum
            </th>
            <th className="px-4 py-3 font-semibold" scope="col">
              Updated
            </th>
            <th className="px-4 py-3 text-right font-semibold" scope="col">
              Download
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {artifacts.map((artifact) => (
            <EvidenceRow artifact={artifact} key={artifact.id} />
          ))}
        </tbody>
      </table>
    </div>
  );
});

function EvidenceRow({ artifact }: { artifact: EvidenceArtifact }) {
  const downloadHref = getPublicRedactedDownloadHref(artifact);

  return (
    <tr>
      <th className="px-4 py-4 align-top font-medium" scope="row">
        <span className="block text-foreground">{artifact.name}</span>
        {artifact.description ? (
          <span className="mt-1 block font-normal leading-6 text-zinc-600 dark:text-zinc-300">
            {artifact.description}
          </span>
        ) : null}
        {artifact.fileSizeLabel ? (
          <span className="mt-1 block font-normal text-zinc-500 dark:text-zinc-400">
            {artifact.fileSizeLabel}
          </span>
        ) : null}
      </th>
      <td className="px-4 py-4 align-top">{artifact.workflowPhase}</td>
      <td className="px-4 py-4 align-top">
        <span className="inline-flex rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium capitalize text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
          {artifact.visibility}
        </span>
      </td>
      <td className="px-4 py-4 align-top">
        <span className="inline-flex rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium capitalize text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
          {artifact.redactionStatus}
        </span>
      </td>
      <td className="px-4 py-4 align-top text-zinc-600 dark:text-zinc-300">
        {artifact.fileType}
      </td>
      <td className="px-4 py-4 align-top font-mono text-xs text-zinc-600 dark:text-zinc-300">
        {artifact.checksum}
      </td>
      <td className="px-4 py-4 align-top text-zinc-600 dark:text-zinc-300">
        {artifact.updatedAtLabel ?? "Not published"}
      </td>
      <td className="px-4 py-4 text-right align-top">
        {downloadHref ? (
          <a
            className="inline-flex min-h-10 items-center justify-center rounded-md border border-zinc-300 px-3 py-2 font-semibold text-foreground transition-colors hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-800 dark:border-zinc-700 dark:hover:bg-zinc-900 dark:focus-visible:outline-zinc-100"
            download
            href={downloadHref}
          >
            Download
          </a>
        ) : (
          <span className="text-zinc-500 dark:text-zinc-400">Unavailable</span>
        )}
      </td>
    </tr>
  );
}

export function getPublicRedactedDownloadHref(
  artifact: EvidenceArtifact,
): string | null {
  if (
    artifact.visibility !== "public" ||
    artifact.redactionStatus !== "redacted" ||
    !artifact.downloadHref
  ) {
    return null;
  }

  return getSafeDownloadHref(artifact.downloadHref);
}

function getSafeDownloadHref(href: string): string | null {
  if (!href || href.includes("\\")) {
    return null;
  }

  if (/^[a-z][a-z0-9+.-]*:/i.test(href)) {
    try {
      const url = new URL(href);
      if (
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        hasSensitiveDownloadQuery(url)
      ) {
        return null;
      }

      return url.toString();
    } catch {
      return null;
    }
  }

  if (!href.startsWith("/") || href.startsWith("//")) {
    return null;
  }

  const parsed = new URL(href, "https://public.smift.invalid");
  if (hasSensitiveDownloadQuery(parsed)) {
    return null;
  }

  return `${parsed.pathname}${parsed.search}`;
}

function hasSensitiveDownloadQuery(url: URL): boolean {
  for (const key of url.searchParams.keys()) {
    const normalizedKey = key.toLowerCase();
    if (
      SENSITIVE_DOWNLOAD_QUERY_KEYS.has(normalizedKey) ||
      normalizedKey.includes("token") ||
      normalizedKey.includes("secret") ||
      normalizedKey.includes("email") ||
      normalizedKey.includes("workspace")
    ) {
      return true;
    }
  }

  return false;
}
