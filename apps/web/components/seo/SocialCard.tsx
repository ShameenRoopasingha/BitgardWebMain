import { ImageResponse } from "next/og";
import { BITGARD_LOGO_MARK_DATA_URI } from "./logo-mark-data";

export function renderSocialCardImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#000000",
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(232, 115, 42, 0.28), transparent 48%), radial-gradient(circle at 18% 85%, rgba(232, 115, 42, 0.14), transparent 45%)",
          padding: "64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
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
              gap: "14px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BITGARD_LOGO_MARK_DATA_URI}
              alt="Bitgard Logo"
              width={52}
              height={52}
              style={{
                width: "52px",
                height: "52px",
                objectFit: "contain",
              }}
            />
            <span
              style={{
                fontSize: "30px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              BITGARD
            </span>
          </div>

          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "rgba(232, 115, 42, 0.14)",
              border: "1px solid rgba(232, 115, 42, 0.4)",
              color: "#E8732A",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Commercial Business OS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            Dreams Forged in Code.
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#A3A3A3",
              lineHeight: 1.4,
              maxWidth: "900px",
            }}
          >
            Vigil Tour &amp; Fleet OS, Bitgard POS + Inventory, and Enterprise HRM engineered with offline resilience.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#D4D4D4",
          }}
        >
          <span>Vigil Fleet OS &bull; Bitgard POS &bull; Bitgard HRM</span>
          <span style={{ color: "#E8732A", fontWeight: 700 }}>
            Bitgard Technologies &bull; Sri Lanka &amp; Global
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
