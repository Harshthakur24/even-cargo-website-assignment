import { ImageResponse } from "next/og";

export const alt = "Even Cargo: Empowering Women. Delivering Change.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const kerb = Array.from({ length: 12 }, (_, i) => (i % 2 ? "#fff" : "#17202b"));

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#1353a7",
        color: "#fff",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", padding: "72px 80px" }}>
        <div style={{ fontSize: 40 }}>Even Cargo</div>
        <div style={{ marginTop: 90, fontSize: 108, lineHeight: 1 }}>
          Empowering Women.
        </div>
        <div style={{ marginTop: 12, fontSize: 108, lineHeight: 1, color: "#f79f2d" }}>
          Delivering Change.
        </div>
      </div>
      <div style={{ display: "flex", height: 36 }}>
        {kerb.map((background, i) => (
          <div key={i} style={{ flex: 1, background }} />
        ))}
      </div>
    </div>,
    size,
  );
}
