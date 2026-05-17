# PublicNav

Responsive public navigation surface.

## Purpose

`PublicNav` renders brand, navigation links, and an optional CTA for unauthenticated public pages.

## Props

- `brandLabel`: visible brand text.
- `brandHref`: optional safe relative or HTTPS brand link. Defaults to `/`.
- `links`: public navigation links. Unsafe links are omitted.
- `cta`: optional safe CTA link.
- `ariaLabel`: navigation landmark label.

## Accessibility Contract

The component renders a `nav` landmark, marks the current page with `aria-current="page"`, and adds `noopener noreferrer` to external blank-target links.

## Example

```tsx
<PublicNav
  brandLabel="Smift"
  links={[
    { label: "Demo", href: "/public/demo", current: true },
    { label: "Docs", href: "https://docs.example.com", external: true },
  ]}
/>
```
