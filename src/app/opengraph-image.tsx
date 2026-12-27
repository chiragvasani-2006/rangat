import { ImageResponse } from "next/og";

export const alt = "RANGAT Digital — Every Moment Deserves Its Own Colour.";
export const size = { width: 1200, height: 630 };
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
          background: "linear-gradient(135deg, #2A0B16 0%, #1C0712 60%, #12040B 100%)",
          color: "#FBF4EC",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="72" height="72" viewBox="0 0 96 96">
            <g transform="translate(48 48)">
              <ellipse cy="-21" rx="11" ry="21" fill="#C46E08" />
              <ellipse
                cy="-21"
                rx="11"
                ry="21"
                fill="#7A0F2E"
                transform="rotate(72)"
              />
              <ellipse
                cy="-21"
                rx="11"
                ry="21"
                fill="#5D1D60"
                transform="rotate(144)"
              />
              <ellipse
                cy="-21"
                rx="11"
                ry="21"
                fill="#C42A5E"
                transform="rotate(216)"
              />
              <ellipse
                cy="-21"
                rx="11"
                ry="21"
                fill="#006A70"
                transform="rotate(288)"
              />
              <circle r="7" fill="#FBF7F2" />
            </g>
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: 1 }}>
              RANGAT
            </span>
            <span style={{ fontSize: 16, letterSpacing: 4, color: "#C9A46A" }}>
              DIGITAL
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.06,
              maxWidth: 920,
            }}
          >
            Every Moment Deserves Its Own Colour.
          </div>
          <div style={{ fontSize: 26, color: "#D5C3B3" }}>
            Personal websites for birthdays, weddings, anniversaries, love
            stories &amp; surprises.
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["#C46E08", "#7A0F2E", "#5D1D60", "#C42A5E", "#006A70"].map(
            (color) => (
              <div
                key={color}
                style={{
                  width: 96,
                  height: 12,
                  borderRadius: 999,
                  background: color,
                }}
              />
            ),
          )}
        </div>
      </div>
    ),
    { ...size },
  );
}
