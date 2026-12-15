import { ImageResponse } from "next/og";
import { OgTemplate, ogImageContentType, ogImageSize } from "@/components/og/og-template";
import { getOgFonts } from "@/lib/og-fonts";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default async function Image() {
  const fonts = await getOgFonts();
  return new ImageResponse(
    <OgTemplate accent={site.palette.accent} watermark=">_">
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", fontSize: 64, fontWeight: 700, color: site.palette.accent }}>
          Frontend Developer
        </div>
        <div style={{ display: "flex", fontSize: 28, color: site.palette.muted, maxWidth: 900 }}>
          {site.description}
        </div>
      </div>
    </OgTemplate>,
    { ...size, fonts },
  );
}
