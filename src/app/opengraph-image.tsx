import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const dynamic = "force-static";
export const alt = `${site.name} – ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0b1020",
          color: "#e6e8f2",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 36,
              border: "3px solid #7c3aed",
              color: "#a78bfa",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            KR
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 80, fontWeight: 700 }}>{site.name}</div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 36, color: "#e6e8f2" }}>
            {site.role}
          </div>
          <div style={{ display: "flex", marginTop: 8, fontSize: 30, color: "#98a2c3" }}>
            Machine Learning · Data Science · Backend Development
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ display: "flex", width: 64, height: 4, background: "#7c3aed" }} />
          <div style={{ display: "flex", marginLeft: 20, fontSize: 26, color: "#98a2c3" }}>
            University of Moratuwa
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}