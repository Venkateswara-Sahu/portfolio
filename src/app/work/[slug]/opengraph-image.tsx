/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { CHAPTERS, getChapterBySlug } from "@/content/chapters";
import { getFact } from "@/content/facts";

export const alt = "V/S Chapter Tear-Down — Venkateswara Sahu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CHAPTERS.map((chapter) => ({ slug: chapter.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug) ?? CHAPTERS[0];
  const headlineFact = getFact(chapter.headlineFactId);

  let plateDataUri: string | null = null;
  try {
    const filePath = join(process.cwd(), "public", chapter.plate.replace(/^\//, ""));
    const buf = await readFile(filePath);
    plateDataUri = `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    plateDataUri = null;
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
        {/* Left Fight Card */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "30px 36px",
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
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "6px 10px",
                  border: "2.5px solid #C8201A",
                  color: "#B8301F",
                  fontFamily: "monospace",
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {chapter.code}
              </div>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 13,
                  color: "#57534B",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {chapter.discipline}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 38,
                height: 38,
                border: "2px solid #0E0E0D",
                fontWeight: 900,
                fontSize: 15,
              }}
            >
              V/S
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                display: "flex",
                fontSize: 58,
                fontWeight: 900,
                lineHeight: 0.92,
                letterSpacing: "-0.03em",
                textTransform: "uppercase",
              }}
            >
              {chapter.title}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                fontSize: 30,
                color: "#B8301F",
              }}
            >
              vs. {chapter.antagonist}
            </div>
          </div>

          {/* Stamped Headline Metric Panel */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              background: "#0D0D0C",
              color: "#F3EFE6",
              padding: "18px 22px",
              gap: 6,
            }}
          >
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 12,
                color: "#E05A4F",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              VERIFIED FIGURE · {headlineFact.label}
            </span>
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.0,
              }}
            >
              {chapter.impactHeadline}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: "monospace",
              fontSize: 13,
              color: "#57534B",
              letterSpacing: "0.06em",
            }}
          >
            <span>VENKATESWARA SAHU</span>
            <span style={{ color: "#0E0E0D" }}>
              venkateswara-sahu.vercel.app/work/{chapter.slug}
            </span>
          </div>
        </div>

        {/* Right Plate Frame */}
        <div
          style={{
            width: 440,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#F3EFE6",
          }}
        >
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 18,
              background: "#F3EFE6",
            }}
          >
            {plateDataUri ? (
              <img
                src={plateDataUri}
                alt=""
                width={404}
                height={302}
                style={{
                  width: 404,
                  height: 302,
                  objectFit: "contain",
                  border: "2px solid #0E0E0D",
                }}
              />
            ) : null}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "2.5px solid #0E0E0D",
              background: "#E6DFD1",
              padding: "14px 18px",
              fontFamily: "monospace",
              fontSize: 12,
              color: "#0E0E0D",
              letterSpacing: "0.08em",
            }}
          >
            <span>PLATE {chapter.number} · VOL. 1</span>
            <span style={{ color: "#B8301F" }}>TEAR-DOWN</span>
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
