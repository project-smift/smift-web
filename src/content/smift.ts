export const publicNavLinks = [
  { href: "/docs", label: "Docs" },
  { href: "/demo", label: "Demo" },
  { href: "/evidence", label: "Evidence" },
  { href: "/security", label: "Security" },
] as const;

export const publicHeroCtas = [
  { href: "/demo", label: "Open live demo", variant: "primary" as const },
  { href: "/docs", label: "Read docs", variant: "secondary" as const },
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
