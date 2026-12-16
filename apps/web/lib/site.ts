import type { CSSProperties } from "react";

export function resolveSiteUrl(env: { NEXT_PUBLIC_SITE_URL?: string }): URL {
  return new URL(env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000");
}

export const siteUrl = resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL });

const name = "Alexei Krivchikov";

export const site = {
  url: siteUrl,
  name,
  monogram: name
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .join(""),
  title: `${name} — Frontend Developer`,
  description: "Frontend developer building a visual chatbot editor and a real-time CRM inbox.",
  locale: "en_US",
  links: {
    telegram: "https://t.me/A1exe1ch",
    email: "mailto:krivchikov.alexei@gmail.com",
    github: "https://github.com/Alexei-Krivchikov",
  },
  ogFontFamily: "Bricolage Grotesque",
  palette: {
    background: "#0b0908",
    foreground: "#f5efe9",
    muted: "#a39a91",
    dim: "#7a7068",
    accent: "#ff6b3d",
    accentFrom: "#ffb347",
    accentTo: "#ff3d2e",
    border: "#2a2421",
  },
} as const;

export function copyrightLine(year = new Date().getFullYear()): string {
  return `© ${year} ${site.name}`;
}

export function paletteCustomProperties(): CSSProperties & Record<`--${string}`, string> {
  return {
    "--background": site.palette.background,
    "--foreground": site.palette.foreground,
    "--muted": site.palette.muted,
    "--dim": site.palette.dim,
    "--accent": site.palette.accent,
    "--accent-from": site.palette.accentFrom,
    "--accent-to": site.palette.accentTo,
    "--border": site.palette.border,
  };
}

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
