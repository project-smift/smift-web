# Smift Public Web

Public Next.js front door for the Smift hackathon demo. The site is static-first, uses Bun as the only package manager, and renders curated public content only.

## Setup

```bash
bun install
bun dev
```

Copy `.env.example` to `.env.local` for local development. The public site reads only these build-time variables through `src/lib/config.ts`:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL`
- `NEXT_PUBLIC_ALLOWED_RETURN_PATHS`

Do not add secrets, tokens, email addresses, workspace IDs, or private service URLs to `NEXT_PUBLIC_*` variables. Public variables are bundled into browser JavaScript at build time.

## Validation

```bash
bun run test
bun run lint
bun run typecheck
NEXT_PUBLIC_SITE_URL=https://public.smift.example \
NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL=https://app.smift.example/auth \
NEXT_PUBLIC_ALLOWED_RETURN_PATHS=/,/demo,/docs,/download,/evidence,/security,/enterprise \
  bun run build
```

`bun.lock` is the only package lockfile. `package-lock.json`, `yarn.lock`, and `pnpm-lock.yaml` must stay absent.

`tests/e2e/public-front-door.test.ts` validates the product front door at the required public route and responsive-width contract level: 20rem, 48rem, and 80rem.

Docker validation uses the local Bun image and build-time public variables:

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://public.smift.example \
  --build-arg NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL=https://app.smift.example/auth \
  --build-arg NEXT_PUBLIC_ALLOWED_RETURN_PATHS=/,/demo,/docs,/download,/evidence,/security,/enterprise \
  -t smift-web:local .
```

## Security Notes

- `src/lib/config.ts` fails closed for missing keys and reports only the key name.
- Public config rejects secret-shaped key names and secret-like values before they can be used by routes or components.
- Auth handoff return paths must be relative, allowlisted, and free of token, email, workspace, or session query parameters.
- Public routes are limited to `/`, `/docs`, `/download`, `/demo`, `/evidence`, `/security`, and `/enterprise`; they render static public content and do not call private workflow APIs directly.
- Public artifacts must be redacted before display or download and must not include local workspace paths.
- Evidence downloads render only for artifacts marked `public` and `redacted`; private, restricted, pending, or unredacted artifacts stay unavailable.
- Landing copy is curated in `src/content/smift.ts`; do not paste Bob transcripts, raw prompts, local file paths, or private docs into public content.
- Stack role and IBM Bob evidence sections must use public summaries only; use `Public / Redacted` status for any artifact-derived claim.
- Demo sequence and E2E safety tests live under `tests/e2e`; they scan rendered public HTML for workspace paths, secret-like values, unsafe schemes, and missing rel protections.

## Styling

This app uses Tailwind v4 tokens in `src/app/globals.css` plus CSS Modules for component-owned layout when a component needs scoped selectors.
