# DemoNarrative

Public data-display component for demo storytelling.

## Purpose

`DemoNarrative` presents a short public explanation with ordered evidence workflow steps.

## Props

- `eyebrow`: optional small heading.
- `title`: section heading.
- `summary`: public summary copy.
- `steps`: ordered narrative steps with `id`, `title`, `body`, and optional `evidenceLabel`.

## Accessibility Contract

The component renders a section with semantic headings and an ordered list. Step numbers are decorative and hidden from assistive technology.

## Example

```tsx
<DemoNarrative
  title="How evidence is reviewed"
  summary="A public overview of the redacted review flow."
  steps={[
    { id: "collect", title: "Collect", body: "Gather evidence." },
    { id: "redact", title: "Redact", body: "Remove sensitive fields." },
  ]}
/>
```
