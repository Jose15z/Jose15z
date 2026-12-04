import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Jose Manuel Rodriguez Ospina — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const photo = await readFile(join(process.cwd(), "public/images/profile/jose-manuel-og.jpg"));
const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#08090d",
          color: "#f5f5f7",
          padding: 64,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: -120,
            top: -200,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(139,124,255,0.35), rgba(8,9,13,0) 65%)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, color: "#a1a1aa" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#4ade80" }} />
            Open to opportunities · Remote
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, color: "#a1a1aa", marginBottom: 18 }}>Jose Manuel Rodriguez Ospina</div>
            <div style={{ fontSize: 88, lineHeight: 0.95, letterSpacing: -4, display: "flex", flexDirection: "column" }}>
              <span>Engineering</span>
              <span style={{ color: "#8b7cff" }}>ideas into products.</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#a1a1aa", gap: 28 }}>
            <span>Software Engineer</span>
            <span style={{ color: "#6b6b76" }}>·</span>
            <span>Backend · Full-stack · AI</span>
          </div>
        </div>
        <div style={{ display: "flex", width: 380, height: 502, borderRadius: 28, overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)" }}>
          <img src={src} alt="" width={380} height={502} style={{ objectFit: "cover", objectPosition: "42% 30%" }} />
        </div>
      </div>
    ),
    size,
  );
}
