import type { EvidenceArtifact } from "@/components/ui/data-display/EvidenceDownloadTable";

export const publicRoutePaths = [
  "/",
  "/docs",
  "/download",
  "/demo",
  "/evidence",
  "/security",
  "/enterprise",
] as const;

export const publicFrontDoorViewportWidths = [
  "20rem",
  "48rem",
  "80rem",
] as const;

export const publicNavLinks = [
  { href: "/docs", label: "Docs" },
  { href: "/demo", label: "Demo" },
  { href: "/evidence", label: "Evidence" },
  { href: "/download", label: "Download" },
  { href: "/security", label: "Security" },
  { href: "/enterprise", label: "Enterprise" },
] as const;

export const publicHeroCtas = [
  { href: "/demo", label: "Open live demo", variant: "primary" as const },
  { href: "/docs", label: "Read docs", variant: "secondary" as const },
  {
    href: "/download",
    label: "Download evidence",
    variant: "secondary" as const,
  },
] as const;

export const smiftLandingContent = {
  brand: "Smift",
  eyebrow: "IBM Bob hackathon challenge",
  title: "Smift",
  oneLiner:
    "Smift turns untrusted channel work into governed agentic workflows with human review, redacted evidence, and approval gates.",
  challenge:
    "The challenge is proving that AI-assisted work can move from chat trigger to enterprise workflow without leaking prompts, secrets, local paths, or private artifacts.",
  demoEntry:
    "Follow a judge-friendly path from channel trigger to review findings, evidence packet, and final approval.",
  proofHintTitle: "Architecture evidence",
  proofHint:
    "Below the fold: service roles, IBM Bob usage, public stack proof, and redacted demo artifacts.",
} as const;

export const architecturePreview = [
  {
    name: "smift-ai-core",
    role: "Plans, labels, and reviews untrusted work before workflow execution.",
  },
  {
    name: "smift-ibm-stack",
    role: "Records Bob IDE, Bob Shell, watsonx, Orchestrate, and Prompt Lab evidence.",
  },
  {
    name: "smift-web-app",
    role: "Runs the governed operator experience behind authenticated product routes.",
  },
] as const;

export const architectureSections = [
  {
    name: "smift-ai-core",
    description:
      "Classifies untrusted work, prepares review plans, and keeps model output behind explicit human approval.",
    status: "Governed AI boundary",
    evidenceCount: 4,
    tags: ["planning", "review", "redaction"],
  },
  {
    name: "smift-openclaw",
    description:
      "Runs tool execution with narrow permissions and keeps channel input separate from executable instructions.",
    status: "Tool control",
    evidenceCount: 3,
    tags: ["zero trust", "execution"],
  },
  {
    name: "smift-ibm-stack",
    description:
      "Captures public proof for Bob IDE, Bob Shell, review mode, watsonx, Orchestrate, and Prompt Lab usage.",
    status: "IBM evidence",
    evidenceCount: 6,
    tags: ["Bob IDE", "watsonx", "Orchestrate"],
  },
  {
    name: "smift-proto",
    description:
      "Defines service contracts so review, workflow, and evidence events stay compatible across repositories.",
    status: "Contract source",
    evidenceCount: 2,
    tags: ["protobuf", "contracts"],
  },
  {
    name: "smift-schemas",
    description:
      "Owns portable data shapes for public evidence, redaction status, workflow phase, and approval state.",
    status: "Schema proof",
    evidenceCount: 2,
    tags: ["schemas", "validation"],
  },
  {
    name: "smift-back",
    description:
      "Coordinates workflow state, applies policy gates, and exposes reviewed outputs to trusted clients.",
    status: "Workflow API",
    evidenceCount: 3,
    tags: ["approval", "policy"],
  },
  {
    name: "smift-back-db",
    description:
      "Persists workflow state and evidence metadata without exposing private payloads to the public site.",
    status: "Persistence",
    evidenceCount: 2,
    tags: ["metadata", "audit"],
  },
  {
    name: "smift-web-app",
    description:
      "Hosts the authenticated operator workflow where account, review, approval, and evidence actions run.",
    status: "Product app",
    evidenceCount: 3,
    tags: ["auth", "operator UI"],
  },
  {
    name: "smift-web",
    description:
      "Publishes this public front door with curated static content, safe links, and redacted artifact summaries.",
    status: "Public site",
    evidenceCount: 5,
    tags: ["public", "redacted"],
  },
] as const;

export const bobEvidenceSummary = [
  {
    id: "bob-ide",
    label: "Bob IDE and review mode",
    summary:
      "Bob IDE is used for implementation and review mode is used to inspect scoped changes before evidence is published.",
    value: "Public / Redacted",
  },
  {
    id: "bob-shell",
    label: "Bob Shell validation",
    summary:
      "Bob Shell records command-level validation for tests, builds, and artifact checks without publishing local paths or secrets.",
    value: "Public / Redacted",
  },
  {
    id: "ibm-ai",
    label: "watsonx, Orchestrate, and Prompt Lab",
    summary:
      "The IBM stack proof explains how watsonx, Orchestrate, and Prompt Lab support the demo lifecycle using public-safe summaries.",
    value: "Public / Redacted",
  },
] as const;

export const publicEvidenceItems = [
  {
    id: "architecture-map",
    label: "Architecture map",
    summary:
      "Service responsibilities and contract boundaries are summarized from curated public repository metadata.",
    value: "Public / Redacted",
  },
  {
    id: "ibm-stack-proof",
    label: "IBM stack proof",
    summary:
      "Bob IDE, Bob Shell, review mode, watsonx, Orchestrate, and Prompt Lab usage is summarized without transcripts.",
    value: "Public / Redacted",
  },
  {
    id: "demo-evidence",
    label: "Demo evidence packet",
    summary:
      "The judge path shows channel trigger, governed review, evidence, and approval with private details removed.",
    value: "Public / Redacted",
  },
] as const;

export const publicEvidenceArtifacts = [
  {
    checksum:
      "sha256:5f3a91fd0b8f51cb1ecf74f20b4c5f7e7d3d8e61f7ed1fd80a8f3d5f5b8c7a21",
    description:
      "Public architecture summary with repository roles and private paths removed.",
    downloadHref: "/evidence/architecture-map-redacted.txt",
    fileSizeLabel: "3 KB",
    fileType: "TXT",
    id: "architecture-map-redacted",
    name: "Architecture map",
    redactionStatus: "redacted",
    updatedAtLabel: "May 17, 2026",
    visibility: "public",
    workflowPhase: "Architecture evidence",
  },
  {
    checksum:
      "sha256:6b1d42eb1d63225a2c69bf23884bb09df035f4580ac5d6ac4194be9f92f10d63",
    description:
      "Public IBM Bob and IBM stack proof with only challenge-safe summaries.",
    downloadHref: "/evidence/ibm-stack-proof-redacted.txt",
    fileSizeLabel: "2 KB",
    fileType: "TXT",
    id: "ibm-stack-proof-redacted",
    name: "IBM stack proof",
    redactionStatus: "redacted",
    updatedAtLabel: "May 17, 2026",
    visibility: "public",
    workflowPhase: "Review findings",
  },
  {
    checksum:
      "sha256:29729fd8f43310b6710e89e6b84d8df3d395d6de09f20d68652f77468116011a",
    description:
      "Public demo packet covering channel trigger, review, evidence, and approval states.",
    downloadHref: "/evidence/demo-evidence-redacted.txt",
    fileSizeLabel: "4 KB",
    fileType: "TXT",
    id: "demo-evidence-redacted",
    name: "Demo evidence packet",
    redactionStatus: "redacted",
    updatedAtLabel: "May 17, 2026",
    visibility: "public",
    workflowPhase: "Approval decision",
  },
  {
    checksum: "Withheld",
    description:
      "Private source capture retained outside the public site and never offered as a download.",
    fileSizeLabel: "Withheld",
    fileType: "Internal",
    id: "private-source-capture",
    name: "Private source capture",
    redactionStatus: "unredacted",
    updatedAtLabel: "Not published",
    visibility: "private",
    workflowPhase: "Channel trigger",
  },
] as const satisfies readonly EvidenceArtifact[];

export const demoNarrative = {
  eyebrow: "Public demo sequence",
  title: "Judge path from trigger to approval",
  summary:
    "The demo sequence shows how Smift treats every channel message and generated artifact as untrusted data until policy review and human approval complete.",
  steps: [
    {
      id: "channel-trigger",
      title: "Channel trigger",
      body: "A public channel event starts the workflow and is labeled as untrusted input before any tool execution.",
      evidenceLabel: "Trigger metadata / Redacted",
    },
    {
      id: "governed-workflow",
      title: "Governed workflow",
      body: "Smift routes the request through scoped planning, execution controls, and policy checks.",
      evidenceLabel: "Workflow trace / Redacted",
    },
    {
      id: "review-findings",
      title: "Review findings",
      body: "Review mode records findings, denied actions, and required approvals without exposing private prompt text.",
      evidenceLabel: "Review report / Redacted",
    },
    {
      id: "redacted-evidence",
      title: "Redacted evidence packet",
      body: "Public artifacts show phase, checksum, and status while private payloads stay out of the site.",
      evidenceLabel: "Evidence packet / Public",
    },
    {
      id: "approval-decision",
      title: "Approval decision",
      body: "A human operator approves the governed output only after redaction and policy checks pass.",
      evidenceLabel: "Approval record / Redacted",
    },
  ],
} as const;

export const serializedPublicContent = JSON.stringify({
  architecturePreview,
  architectureSections,
  bobEvidenceSummary,
  demoNarrative,
  publicFrontDoorViewportWidths,
  publicEvidenceItems,
  publicEvidenceArtifacts,
  publicHeroCtas,
  publicNavLinks,
  publicRoutePaths,
  smiftLandingContent,
});
