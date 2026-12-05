export function resolveSiteUrl(env: NodeJS.ProcessEnv): URL {
  return new URL(env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000");
}

export const siteUrl = resolveSiteUrl(process.env);
