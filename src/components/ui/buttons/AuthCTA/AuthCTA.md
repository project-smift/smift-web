# AuthCTA

Public authentication call-to-action link.

## Purpose

`AuthCTA` creates a public auth handoff anchor from an allowlisted auth base URL and an allowlisted relative return path.

## Props

- `authBaseUrl`: absolute HTTPS auth URL. It must exactly match one entry in `allowedAuthBaseUrls`.
- `returnPath`: relative app path. It must exactly match one entry in `allowedReturnPaths`.
- `allowedAuthBaseUrls`: explicit auth URL allowlist.
- `allowedReturnPaths`: explicit return path allowlist.
- `intent`: optional public handoff intent, either `create-account` or `login`.
- `variant`: `primary` or `secondary`.
- `disabledLabel`: fallback label when the URL fails validation.

## Security Contract

The component never accepts tokens, emails, sessions, workspace identifiers, credentials, non-HTTPS auth URLs, protocol-relative URLs, or unallowlisted return paths. Unsafe input renders a disabled button instead of an anchor.

## Example

```tsx
<AuthCTA
  allowedAuthBaseUrls={["https://auth.example.com/start"]}
  allowedReturnPaths={["/public/demo"]}
  authBaseUrl="https://auth.example.com/start"
  returnPath="/public/demo"
>
  Start secure sign in
</AuthCTA>
```
