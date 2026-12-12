export function resolveSiteUrl(env: NodeJS.ProcessEnv): URL {
  return new URL(env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000");
}

export const siteUrl = resolveSiteUrl(process.env);

export const site = {
  url: siteUrl,
  name: "Alexei Krivchikov",
  title: "Alexei Krivchikov — Frontend Developer",
  description: "Frontend developer building a visual chatbot editor and a real-time CRM inbox.",
  locale: "en_US",
  links: {
    telegram: "https://t.me/A1exe1ch",
    email: "mailto:krivchikov.alexei@gmail.com",
    github: "https://github.com/Alexei-Krivchikov",
  },
  ogFontFamily: "Bricolage Grotesque",
} as const;

export function createMetadata(overrides: { title?: string; description?: string } = {}) {
  const title = overrides.title ? `${overrides.title} — ${site.name}` : site.title;
  const description = overrides.description ?? site.description;
  return {
    title,
    description,
    openGraph: { type: "website" as const, title, description, siteName: site.name, locale: site.locale },
    twitter: { card: "summary_large_image" as const, title, description },
  };
}
