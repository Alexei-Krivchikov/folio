import type { MetadataRoute } from "next";
import { ogColors } from "@/components/og/og-template";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    start_url: site.url.href,
    description: site.description,
    background_color: ogColors.background,
    theme_color: ogColors.background,
    icons: [
      { src: "/icon", sizes: "32x32", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
