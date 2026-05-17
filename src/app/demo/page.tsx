import {
  PublicAuthActions,
  PublicProductFrame,
  PublicRouteHeader,
} from "@/app/_public/PublicProductFrame";
import { DemoNarrative } from "@/components/ui/data-display/DemoNarrative";
import { demoNarrative } from "@/content/smift";

export default function DemoPage() {
  return (
    <PublicProductFrame currentPath="/demo">
      <PublicRouteHeader
        eyebrow="Demo"
        summary="A judge-friendly path from channel trigger to governed workflow, review findings, evidence, and approval."
        title="Live demo path"
      />
      <PublicAuthActions returnPath="/demo" />
      <DemoNarrative
        eyebrow={demoNarrative.eyebrow}
        steps={[...demoNarrative.steps]}
        summary={demoNarrative.summary}
        title={demoNarrative.title}
      />
    </PublicProductFrame>
  );
}
