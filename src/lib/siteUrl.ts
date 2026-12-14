// Resolution order:
// 1. NEXT_PUBLIC_SITE_URL, which you set yourself (custom domain)
// 2. VERCEL_PROJECT_PRODUCTION_URL, which Vercel provides at build time (no https:// prefix)
// 3. localhost, for local development
const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProduction ? `https://${vercelProduction}` : "http://localhost:3000");