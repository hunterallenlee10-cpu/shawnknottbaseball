import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { business } from "./business";
import { pages, type PageKey } from "./pages";

/**
 * The 1200x630 link preview for every page: barn paint, the badge, the page's headline in
 * Big Shoulders, a strip of the page's own photo and a stitch line. Hex values match the
 * @theme tokens in app/globals.css (satori cannot read CSS variables).
 */
export const ogSize = { width: 1200, height: 630 };

const C = {
  barn: "#F3EFE6",
  chalk: "#FBF8F2",
  ink: "#1C1915",
  inkMuted: "#5C554B",
  trim: "#8C2F3C",
  stitch: "#D7262E",
  rule: "#DCD4C4",
};

const asset = (f: string) => readFile(join(process.cwd(), "assets/og", f));
const dataUri = (b: Buffer, type: string) => `data:${type};base64,${b.toString("base64")}`;

/** A seam with V stitches, the same mark as the hero and the Finder. */
function Seam() {
  const stitches = Array.from({ length: 22 }, (_, i) => 18 + i * 32);
  return (
    <svg width="740" height="28" viewBox="0 0 740 28">
      <path d="M2 14 H738" stroke={C.stitch} strokeWidth="2.5" fill="none" />
      {stitches.map((x) => (
        <path key={x} d={`M${x} 4 L${x + 6} 14 L${x} 24`} stroke={C.stitch} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  );
}

/** The share card for the home page leads with the barn itself, the clearest picture of SKB. */
const OG_PHOTO: Partial<Record<PageKey, string>> = { home: "barnExterior" };

export async function ogImage(key: PageKey) {
  const p = pages[key];
  const [display, body, badge, strip] = await Promise.all([
    asset("BigShoulders-Black.ttf"),
    asset("PublicSans-SemiBold.ttf"),
    asset("badge.png"),
    asset(`${OG_PHOTO[key] ?? p.photo}.jpg`),
  ]);
  const long = p.headline.length > 28;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: C.barn }}>
        <div style={{ display: "flex", flexDirection: "column", width: 800, padding: "56px 56px 48px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={dataUri(badge, "image/png")} width={88} height={88} alt="" />
            <div style={{ display: "flex", flexDirection: "column", fontFamily: "Public Sans", color: C.ink }}>
              <span style={{ fontSize: 24 }}>{business.name}</span>
              <span style={{ fontSize: 20, color: C.inkMuted }}>{business.location.display}</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
            <span style={{ fontFamily: "Public Sans", fontSize: 20, letterSpacing: 2, color: C.trim, textTransform: "uppercase" }}>
              {p.eyebrow}
            </span>
            <span
              style={{
                marginTop: 14,
                fontFamily: "Big Shoulders",
                fontSize: long ? 88 : 112,
                lineHeight: 0.95,
                color: C.ink,
                textTransform: "uppercase",
              }}
            >
              {p.headline}
            </span>
          </div>
          <Seam />
          <span style={{ marginTop: 18, fontFamily: "Public Sans", fontSize: 22, color: C.ink }}>
            Call or text {business.phone.display}
          </span>
        </div>
        <div style={{ display: "flex", width: 400, height: 630, borderLeft: `8px solid ${C.chalk}` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dataUri(strip, "image/jpeg")} width={392} height={630} style={{ objectFit: "cover" }} alt="" />
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Big Shoulders", data: display, weight: 900, style: "normal" },
        { name: "Public Sans", data: body, weight: 600, style: "normal" },
      ],
    },
  );
}
