import {
  PublicAuthActions,
  PublicProductFrame,
  PublicRouteHeader,
} from "@/app/_public/PublicProductFrame";
import { EvidenceDownloadTable } from "@/components/ui/data-display/EvidenceDownloadTable";
import { EvidenceSummary } from "@/components/ui/data-display/EvidenceSummary";
import {
  bobEvidenceSummary,
  publicEvidenceArtifacts,
  publicEvidenceItems,
} from "@/content/smift";

export default function EvidencePage() {
  return (
    <PublicProductFrame currentPath="/evidence">
      <PublicRouteHeader
        eyebrow="Evidence"
        summary="Curated public evidence for architecture, IBM Bob usage, and demo proof with private payloads removed."
        title="Public redacted evidence"
      />
      <section className="grid gap-4 md:grid-cols-2">
        <EvidenceSummary evidence={[...bobEvidenceSummary]} title="IBM Bob" />
        <EvidenceSummary
          evidence={[...publicEvidenceItems]}
          title="Stack evidence"
        />
      </section>
      <EvidenceDownloadTable artifacts={publicEvidenceArtifacts} />
      <PublicAuthActions returnPath="/evidence" />
    </PublicProductFrame>
  );
}
