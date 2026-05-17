# StackCard

Presentation-only card for showing a public technology stack item and its supporting evidence count.

## Props

- `name`: Visible stack name and accessible card label.
- `description`: Short explanatory copy.
- `status`: Optional status badge.
- `evidenceCount`: Optional count rendered with singular or plural copy.
- `tags`: Optional list of technologies.
- `href`: Optional link on the stack name.
- `actionLabel`: Optional supplementary link context, hidden from assistive technology because the link name is already the stack name.

## Accessibility

The card renders as an `article` with an `aria-label`. When `href` is provided, only the title becomes a keyboard-focusable link. Text props are rendered as React children, so callers cannot inject raw HTML through this component.

## Example

```tsx
<StackCard
  description="Privacy-preserving document verification for public claims."
  evidenceCount={4}
  href="/stack/verifier"
  name="Verifier API"
  status="Production"
  tags={["Next.js", "Bun"]}
/>
```
