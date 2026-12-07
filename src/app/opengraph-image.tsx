import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Bereket Zelalem — Senior Full-Stack Developer, Team Lead & AI Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dir = join(process.cwd(), "assets/og");
const dataUrl = async (file: string, type: string) =>
  `data:${type};base64,${(await readFile(join(dir, file))).toString("base64")}`;

const EMERALD = "#10b981";
const TEAL = "#2dd4bf";

export default async function Image() {
  const [pacifico, geist, geistBold, avatar, shot] = await Promise.all([
    readFile(join(dir, "Pacifico-Regular.ttf")),
    readFile(join(dir, "Geist-400.ttf")),
    readFile(join(dir, "Geist-700.ttf")),
    dataUrl("avatar.png", "image/png"),
    dataUrl("shot.jpg", "image/jpeg"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#06070b",
          color: "#eef0f7",
          fontFamily: "Geist",
          overflow: "hidden",
        }}
      >
        {/* glow */}
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -200,
            width: 640,
            height: 640,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(16,185,129,0.35), rgba(16,185,129,0) 70%)",
          }}
        />

        {/* product window, tilted, bleeding off the right edge */}
        <div
          style={{
            position: "absolute",
            right: -90,
            top: 150,
            width: 600,
            display: "flex",
            flexDirection: "column",
            borderRadius: 18,
            border: "2px solid #232838",
            background: "#0e111a",
            overflow: "hidden",
            transform: "rotate(-4deg)",
            boxShadow: "0 40px 80px rgba(0,0,0,0.7)",
          }}
        >
          <div style={{ display: "flex", gap: 8, padding: "12px 16px", background: "#141826" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#ff5f57" }} />
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#febc2e" }} />
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#28c840" }} />
          </div>
          <img src={shot} width={600} height={426} style={{ objectFit: "cover", objectPosition: "top left" }} alt="" />
        </div>

        {/* avatar */}
        <div
          style={{
            position: "absolute",
            right: 372,
            bottom: 48,
            display: "flex",
            padding: 5,
            borderRadius: 9999,
            background: `linear-gradient(135deg, ${EMERALD}, ${TEAL})`,
          }}
        >
          <img src={avatar} width={150} height={150} style={{ borderRadius: 9999, background: "#141826" }} alt="" />
        </div>

        {/* text */}
        <div style={{ display: "flex", flexDirection: "column", padding: "64px 72px", width: 760 }}>
          <div style={{ display: "flex", fontFamily: "Pacifico", fontSize: 56, lineHeight: 1 }}>
            <span style={{ color: "#eef0f7" }}>B</span>
            <span style={{ color: EMERALD }}>Z</span>
          </div>

          <div style={{ display: "flex", marginTop: 64, fontSize: 28, color: TEAL }}>Hi, my name is</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 74, fontWeight: 700, letterSpacing: -2.5, lineHeight: 1.05 }}>
            Bereket Zelalem.
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 30, color: "#c4c8d6", lineHeight: 1.3, width: 520 }}>
            Senior Full-Stack Developer, Team Lead &amp; AI Developer
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
            {["Telecom & VAS", "Web & mobile", "AI", "24/7 team lead"].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: 9999,
                  border: "1px solid rgba(16,185,129,0.4)",
                  background: "rgba(16,185,129,0.1)",
                  color: "#a7f3d0",
                  fontSize: 20,
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geist, style: "normal", weight: 400 },
        { name: "Geist", data: geistBold, style: "normal", weight: 700 },
        { name: "Pacifico", data: pacifico, style: "normal", weight: 400 },
      ],
    },
  );
}
