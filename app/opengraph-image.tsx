import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { headline, site } from "@/lib/data";

export const alt = `${site.name} — ${headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const portrait = await readFile(join(process.cwd(), "public", site.portrait), "base64");

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#faf7f0",
          color: "#1c1a17",
          padding: "80px",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${portrait}`}
          alt=""
          width={132}
          height={132}
          style={{ borderRadius: "50%", marginBottom: 28 }}
        />
        <div
          style={{
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            display: "flex",
            alignItems: "center",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#5c564a",
            marginTop: 24,
            lineHeight: 1.4,
            display: "flex",
          }}
        >
          {headline}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 80,
            fontSize: 24,
            color: "#736c60",
            display: "flex",
          }}
        >
          assafe.com
        </div>
      </div>
    ),
    size
  );
}
