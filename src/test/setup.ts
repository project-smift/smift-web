import "@happy-dom/global-registrator/register.js";

process.env.NEXT_PUBLIC_SITE_URL ??= "https://public.smift.example";
process.env.NEXT_PUBLIC_WEB_APP_AUTH_BASE_URL ??=
  "https://app.smift.example/auth";
process.env.NEXT_PUBLIC_ALLOWED_RETURN_PATHS ??=
  "/,/demo,/docs,/download,/evidence,/security,/enterprise";
