# EvidenceDownloadTable

Public evidence artifact table.

## Purpose

`EvidenceDownloadTable` lists evidence artifacts with workflow phase, visibility, redaction status, file type, checksum, and download availability. It exposes downloads only when an artifact is both public and redacted.

## Props

- `artifacts`: evidence artifact rows.
- `caption`: screen-reader table caption.
- `emptyLabel`: message used when no artifacts are provided.

## Security Contract

The component only renders a download anchor when `visibility` is `public`, `redactionStatus` is `redacted`, and `downloadHref` is a safe relative or HTTPS URL without credentials, tokens, emails, sessions, or workspace identifiers.

## Example

```tsx
<EvidenceDownloadTable
  artifacts={[
    {
      id: "packet",
      name: "Redacted packet",
      workflowPhase: "Review findings",
      fileType: "PDF",
      checksum: "sha256:example",
      visibility: "public",
      redactionStatus: "redacted",
      downloadHref: "/evidence/packet.pdf",
    },
  ]}
/>
```
