import { ImageResponse } from "next/og";
import { getOgFonts } from "@/lib/og-fonts";
import { site } from "@/lib/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: site.palette.background,
        color: site.palette.foreground,
        fontSize: 96,
        fontWeight: 800,
        letterSpacing: -4,
        fontFamily: site.ogFontFamily,
      }}
    >
      <div style={{ display: "flex" }}>{site.monogram}</div>
      <div style={{ display: "flex", width: 96, height: 10, marginTop: 4, background: site.palette.accent }} />
    </div>,
    { ...size, fonts: await getOgFonts() },
  );
}
