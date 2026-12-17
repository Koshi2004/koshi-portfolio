const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProduction
    ? `https://${vercelProduction}`
    : process.env.GITHUB_PAGES === "true"
      ? "https://koshi2004.github.io/koshi-portfolio"
      : "http://localhost:3000");