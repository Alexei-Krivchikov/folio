import { ImageResponse } from "next/og";
import { getOgFonts } from "@/lib/og-fonts";
import { site } from "@/lib/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default async function Icon() {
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
        fontSize: 19,
        fontWeight: 800,
        letterSpacing: -1,
        fontFamily: site.ogFontFamily,
      }}
    >
      <div style={{ display: "flex" }}>{site.monogram}</div>
      <div style={{ display: "flex", width: 18, height: 3, marginTop: 1, background: site.palette.accent }} />
    </div>,
    { ...size, fonts: await getOgFonts() },
  );
}
