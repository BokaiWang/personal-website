import { ImageResponse } from "next/og";

export const alt = "Kai Wang, Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialPreview() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "72px 96px",
          backgroundColor: "#FFE8D9",
          borderLeft: "20px solid #F97316",
          color: "#2A1100",
        }}
      >
        <div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1.1 }}>
          Kai Wang
        </div>
        <div style={{ marginTop: 18, fontSize: 54 }}>Full-Stack Developer</div>
        <div style={{ marginTop: 50, fontSize: 32, color: "#622901" }}>
          React · TypeScript · NestJS · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
