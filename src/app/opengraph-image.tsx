import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Prakhar Pandey | Product Management, Strategy & Data";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#080808",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          color: "#F5F3F0",
          fontFamily: "sans-serif",
          border: "1px solid #202020",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 16,
              letterSpacing: "0.22em",
              color: "#A6A6A6",
            }}
          >
            IIT (ISM) DHANBAD · IIM MUMBAI 2030
          </span>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#E32636",
            }}
          >
            PP
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#F5F3F0",
            }}
          >
            PRAKHAR PANDEY
          </div>
          <div style={{ fontSize: 28, color: "#A6A6A6" }}>
            Product Management | Strategy | Data &amp; Problem Solving
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #202020",
            paddingTop: "28px",
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 700, color: "#E32636" }}>
            8+ National-Level Case Competition Finals
          </span>
          <span style={{ fontSize: 18, color: "#A6A6A6" }}>
            IIMB Top 5 · FLAME 3rd · BITS Goa Top 10
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
