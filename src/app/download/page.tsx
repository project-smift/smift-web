import {
  PublicAuthActions,
  PublicProductFrame,
  PublicRouteHeader,
} from "@/app/_public/PublicProductFrame";
import { EvidenceDownloadTable } from "@/components/ui/data-display/EvidenceDownloadTable";
import { publicEvidenceArtifacts } from "@/content/smift";

export default function DownloadPage() {
  return (
    <PublicProductFrame currentPath="/download">
      <PublicRouteHeader
        eyebrow="Download"
        summary="Download only public-redacted artifacts. Private, restricted, pending, and unredacted materials stay unavailable."
        title="Redacted evidence downloads"
      />
      <EvidenceDownloadTable artifacts={publicEvidenceArtifacts} />
      <PublicAuthActions returnPath="/download" />
    </PublicProductFrame>
  );
}
