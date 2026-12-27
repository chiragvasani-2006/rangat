import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2A0B16",
        }}
      >
        <svg width="136" height="136" viewBox="0 0 96 96">
          <g transform="translate(48 48)">
            <ellipse cy="-19" rx="10" ry="19" fill="#C46E08" />
            <ellipse
              cy="-19"
              rx="10"
              ry="19"
              fill="#7A0F2E"
              transform="rotate(72)"
            />
            <ellipse
              cy="-19"
              rx="10"
              ry="19"
              fill="#5D1D60"
              transform="rotate(144)"
            />
            <ellipse
              cy="-19"
              rx="10"
              ry="19"
              fill="#C42A5E"
              transform="rotate(216)"
            />
            <ellipse
              cy="-19"
              rx="10"
              ry="19"
              fill="#006A70"
              transform="rotate(288)"
            />
            <circle r="6.5" fill="#FBF7F2" />
          </g>
        </svg>
      </div>
    ),
    { ...size },
  );
}
