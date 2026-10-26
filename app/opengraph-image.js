import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { siteConfig } from "@/lib/site-data";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const emblemData = await readFile(
  join(process.cwd(), "public/brand/fox-emblem.png"),
  "base64",
);
const emblemSrc = `data:image/png;base64,${emblemData}`;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #0f5c54 0%, #0c4b45 45%, #062925 100%)",
          color: "#faf7f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={emblemSrc} width={96} height={96} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: 6,
                textTransform: "uppercase",
              }}
            >
              Prairie Fox
            </div>
            <div
              style={{
                fontSize: 18,
                letterSpacing: 8,
                textTransform: "uppercase",
                color: "#d4b896",
                marginTop: 4,
              }}
            >
              Payment Solutions
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 66,
            lineHeight: 1.08,
            fontWeight: 600,
            maxWidth: 940,
            letterSpacing: -1,
          }}
        >
          Payments shouldn&apos;t be the hardest part of running your business.
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 24,
            borderTop: "1px solid rgba(250, 247, 242, 0.2)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", color: "#d4b896" }}>
            {siteConfig.tagline}
          </div>
          <div style={{ display: "flex", color: "rgba(250, 247, 242, 0.7)" }}>
            {siteConfig.location} · {siteConfig.phone}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
