import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";
export const alt = "Cuts 4 Craft — Digital & handcrafted invitations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#fbf6f4", padding: 80, gap: 64 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={360} height={360} alt="" style={{ borderRadius: 999 }} />
        <div style={{ display: "flex", flexDirection: "column", color: "#3a1e25" }}>
          <div style={{ fontSize: 76, lineHeight: 1.02, fontFamily: "serif" }}>Invitations, cut to fit your celebration.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#6b4a50" }}>Digital invitation websites & handmade cards — India & UAE</div>
          <div style={{ marginTop: 36, display: "flex", gap: 14, fontSize: 24, color: "#955961" }}>
            Weddings · Nikah · Birthdays · Housewarmings
          </div>
        </div>
      </div>
    ),
    size,
  );
}
