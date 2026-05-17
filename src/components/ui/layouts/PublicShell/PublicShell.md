# PublicShell

Presentation-only shell for public landing pages.

## Props

- `brandName`: Visible brand label in the header.
- `brandHref`: Optional brand link target. Defaults to `/`.
- `navLinks`: Optional primary navigation links.
- `ctas`: Optional call-to-action links. Use `variant: "secondary"` for the secondary treatment.
- `children`: Main page content.

## Accessibility

- Header navigation uses `aria-label="Primary navigation"`.
- Link labels should be descriptive. Use `ariaLabel` only when visible text needs extra context.
- Links with `target="_blank"` default to `rel="noreferrer"` unless an explicit `rel` is provided.

## Example

```tsx
<PublicShell
  brandName="Smift"
  navLinks={[
    { href: "#product", label: "Product" },
    { href: "#pricing", label: "Pricing" },
  ]}
  ctas={[
    { href: "/demo", label: "Book demo" },
    { href: "/docs", label: "Docs", variant: "secondary" },
  ]}
>
  <LandingHero />
</PublicShell>
```
