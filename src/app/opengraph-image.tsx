import { ImageResponse } from "next/og";
import { LETTERS, WORDMARK_VIEWBOX } from "@/components/site/InvitoLogo";

export const dynamic = "force-static";
export const alt = "INVITO — Digital invitations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const wordmark = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${WORDMARK_VIEWBOX}"><path d="${LETTERS}" fill="#ffffff" fill-rule="evenodd"/></svg>`,
)}`;

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "linear-gradient(180deg, #6f5f66 0%, #8b6f72 45%, #a87d7c 80%, #c9a3a0 100%)",
          color: "#ffffff",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={wordmark} width={600} height={184} alt="" />
        <div style={{ marginTop: 48, fontSize: 30, color: "rgba(255,255,255,0.85)" }}>
          Digital invitations for Nikah, weddings and every celebration
        </div>
      </div>
    ),
    size,
  );
}
