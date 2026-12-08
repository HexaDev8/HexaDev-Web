import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/src/data/site-config";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #0F1C20 0%, #152429 65%, #004E2A 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "40px",
              fontWeight: 800,
              color: "#00A859",
            }}
          >
            <span>HEXA &lt;DEV&gt;</span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              background: "rgba(0, 168, 89, 0.2)",
              border: "1px solid rgba(0, 168, 89, 0.6)",
              color: "#6EE7B7",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {SITE_CONFIG.tagline}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "62px", fontWeight: 800, lineHeight: 1.08 }}>
            Empowering Brands Through Digital &amp; Creative Solutions
          </div>
          <div style={{ fontSize: "26px", color: "#B8C7CA" }}>
            Web Development • Mobile Apps • Windows Software • Graphic Design • Video Editing
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#E2EFEA",
          }}
        >
          <span>Unique • Fast Delivery • 24×7 Support</span>
          <span>{SITE_CONFIG.phoneDisplay} • {SITE_CONFIG.email}</span>
        </div>
      </div>
    ),
    size
  );
}
