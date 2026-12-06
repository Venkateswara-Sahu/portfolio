/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const alt =
  "Venkateswara Sahu — V/S Vol. 1 · Applied AI & Machine Learning Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  let portraitDataUri: string | null = null;
  try {
    const buf = await readFile(
      join(process.cwd(), "public", "portrait-screentone.png"),
    );
    portraitDataUri = `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    portraitDataUri = null;
  }

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#F3EFE6",
        color: "#0E0E0D",
        padding: 36,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          border: "3px solid #0E0E0D",
          background: "#F3EFE6",
        }}
      >
        {/* Left Editorial Column */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "32px 38px",
            borderRight: "3px solid #0E0E0D",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1.5px solid #0E0E0D",
              paddingBottom: 14,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 44,
                  height: 44,
                  border: "2.5px solid #C8201A",
                  color: "#B8301F",
                  fontWeight: 900,
                  fontSize: 18,
                  letterSpacing: "0.04em",
                }}
              >
                V/S
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontFamily: "monospace",
                  fontSize: 13,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#57534B",
                }}
              >
                <span>VOL. 1 · APPLIED AI &amp; ML ENGINEER</span>
                <span>EX-TRANSORG ANALYTICS · AUTHOR OF VIGIL-DRIFT</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                display: "flex",
                fontSize: 64,
                fontWeight: 900,
                lineHeight: 0.9,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              VENKATESWARA
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontSize: 32,
                color: "#B8301F",
                marginTop: 2,
                marginBottom: 2,
              }}
            >
              vs. the silent failure.
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 74,
                fontWeight: 900,
                lineHeight: 0.88,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              SAHU
            </div>
            <div
              style={{
                display: "flex",
                width: "100%",
                height: 3,
                background: "#C8201A",
                marginTop: 12,
              }}
            />
          </div>

          {/* Stamped Proof Strip */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              borderTop: "1.5px solid #0E0E0D",
              paddingTop: 14,
              fontFamily: "monospace",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 15,
                fontWeight: 700,
                color: "#0E0E0D",
              }}
            >
              <span>39/40 F1 SQL</span>
              <span style={{ color: "#B8301F" }}>·</span>
              <span>vigil-drift PyPI</span>
              <span style={{ color: "#B8301F" }}>·</span>
              <span>~15 ms/pg PDF</span>
              <span style={{ color: "#B8301F" }}>·</span>
              <span>0.7605 AUC</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 12,
                color: "#57534B",
                letterSpacing: "0.08em",
              }}
            >
              <span>BLR · HYD · PNQ · NCR · REMOTE</span>
              <span style={{ color: "#0E0E0D" }}>
                venkateswara-sahu.vercel.app
              </span>
            </div>
          </div>
        </div>

        {/* Right Halftone Portrait Panel */}
        <div
          style={{
            width: 340,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#F3EFE6",
          }}
        >
          {portraitDataUri ? (
            <img
              src={portraitDataUri}
              alt=""
              width={340}
              height={453}
              style={{
                width: 340,
                height: 453,
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
          ) : (
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 48,
                fontWeight: 900,
                color: "#B8301F",
              }}
            >
              V/S
            </div>
          )}

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              borderTop: "2.5px solid #0E0E0D",
              background: "#E6DFD1",
              padding: "12px 16px",
              fontFamily: "monospace",
            }}
          >
            <span
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: "#0E0E0D",
                letterSpacing: "0.06em",
              }}
            >
              00 · APPLIED AI &amp; ML ENGINEER
            </span>
            <span style={{ fontSize: 12, color: "#57534B", marginTop: 4 }}>
              Five verifiable Applied AI systems
            </span>
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
