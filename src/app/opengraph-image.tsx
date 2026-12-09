import { ImageResponse } from "next/og";

export const alt = "Daba Diarra & Daniel Dione — 16 Janvier 2027 · Dakar";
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
          background:
            "radial-gradient(circle at 25% 22%, #6A101D 0%, #3B0B13 62%, #24050B 100%)",
          color: "#FFFFFF",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          padding: "56px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Subtle Champagne Gold Frame */}
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(243, 217, 177, 0.35)",
            borderRadius: "16px",
            display: "flex",
          }}
        />

        {/* Monogram Crest */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "92px",
            height: "92px",
            borderRadius: "999px",
            border: "1.5px solid rgba(243, 217, 177, 0.72)",
            background: "rgba(128, 22, 36, 0.45)",
            marginBottom: "30px",
            fontSize: "26px",
            color: "#F3D9B1",
            letterSpacing: "4px",
          }}
        >
          D·D
        </div>

        <div
          style={{
            fontSize: "15px",
            letterSpacing: "7px",
            textTransform: "uppercase",
            color: "#F3D9B1",
            marginBottom: "18px",
            display: "flex",
          }}
        >
          L&apos;ÉCRIN DE LEUR UNION
        </div>

        <div
          style={{
            fontSize: "66px",
            fontWeight: 400,
            letterSpacing: "1px",
            color: "#FFFFFF",
            display: "flex",
            textAlign: "center",
          }}
        >
          Daba Diarra &amp; Daniel Dione
        </div>

        <div
          style={{
            width: "150px",
            height: "1px",
            background: "rgba(243, 217, 177, 0.65)",
            marginTop: "26px",
            marginBottom: "26px",
            display: "flex",
          }}
        />

        <div
          style={{
            fontSize: "20px",
            letterSpacing: "4px",
            textTransform: "uppercase",
            color: "#F3D9B1",
            display: "flex",
          }}
        >
          SAMEDI 16 JANVIER 2027 · PARCELLES ASSAINIES, DAKAR
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "48px",
            fontSize: "13px",
            letterSpacing: "3px",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.58)",
            display: "flex",
          }}
        >
          MAJELI CONNECT
        </div>
      </div>
    ),
    { ...size }
  );
}
