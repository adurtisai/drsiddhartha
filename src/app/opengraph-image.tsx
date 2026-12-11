import { ImageResponse } from "next/og";
export const alt =
  "Dr. Siddhartha Talabhaktula — Plastic, Reconstructive & Microvascular Surgeon";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OpenGraph() {
  return new ImageResponse(
    <div
      style={{
        background: "#E9F2F1",
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 90,
        color: "#102B3D",
      }}
    >
      <div style={{ fontSize: 30, color: "#176B70", marginBottom: 40 }}>
        DS + · VISAKHAPATNAM
      </div>
      <div style={{ fontSize: 62, lineHeight: 1.15 }}>
        Restoring Form, Function & Confidence.
      </div>
      <div style={{ fontSize: 30, marginTop: 40 }}>
        Dr. Siddhartha Talabhaktula
      </div>
      <div style={{ fontSize: 22, marginTop: 15, color: "#526570" }}>
        Plastic, Reconstructive & Microvascular Surgeon
      </div>
    </div>,
    size,
  );
}
