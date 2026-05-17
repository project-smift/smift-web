# EvidenceSummary

Presentation-only data display for public evidence attached to a claim, stack item, or transparency surface.

## Props

- `title`: Visible heading and accessible section label prefix.
- `evidence`: Array of public evidence items with `id`, `label`, `summary`, and optional `value`.
- `emptyMessage`: Optional empty-state copy.

## Accessibility

The component renders a labelled `section`. Evidence entries use native list semantics. Empty state copy uses an `output` element with polite live-region behavior so screen readers can announce the state when the component is updated by a parent.

All content is rendered as text through React children. The component does not use `dangerouslySetInnerHTML`.

## Example

```tsx
<EvidenceSummary
  evidence={[
    {
      id: "public-repo",
      label: "Public repository",
      summary: "Source code is available for independent review.",
      value: "Verified",
    },
  ]}
  title="Evidence"
/>
```
