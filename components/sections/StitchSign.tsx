import Image from "next/image";
import { photos } from "@/lib/photos";

/**
 * Signature motion 1: "Stitch and Sign". A seam of V stitches, like the red stitches on his badge,
 * draws left to right, then his real signature signs itself at the end of it.
 * Pure CSS (stroke-dashoffset on a mask, then a clip-path). The drawn state is the default,
 * so reduced motion, no JS and repeat visits simply show it finished.
 */

const W = 360;
const H = 44;
// Gentle sag that lifts at the end into the signature's tail.
const P0 = [3, 18] as const;
const P1 = [110, 40] as const;
const P2 = [250, 40] as const;
const P3 = [357, 16] as const;

function bez(t: number) {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return [a * P0[0] + b * P1[0] + c * P2[0] + d * P3[0], a * P0[1] + b * P1[1] + c * P2[1] + d * P3[1]];
}
function tangent(t: number) {
  const u = 1 - t;
  const x = 3 * u * u * (P1[0] - P0[0]) + 6 * u * t * (P2[0] - P1[0]) + 3 * t * t * (P3[0] - P2[0]);
  const y = 3 * u * u * (P1[1] - P0[1]) + 6 * u * t * (P2[1] - P1[1]) + 3 * t * t * (P3[1] - P2[1]);
  const l = Math.hypot(x, y);
  return [x / l, y / l];
}

const r = (n: number) => Math.round(n * 10) / 10;

function stitches() {
  // Sample the curve densely, then place a stitch every STEP units of arc length.
  const N = 400;
  const pts: { t: number; s: number }[] = [];
  let s = 0;
  let prev = bez(0);
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const p = bez(t);
    s += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    pts.push({ t, s });
    prev = p;
  }
  const STEP = 9.5;
  const d: string[] = [];
  for (let at = 6; at < s - 3; at += STEP) {
    const t = pts.find((q) => q.s >= at)!.t;
    const [x, y] = bez(t);
    const [tx, ty] = tangent(t);
    const [nx, ny] = [-ty, tx];
    // Like the badge: a fishbone of V stitches, arms nearly square to the seam, leaning back.
    const back = 3.8, spread = 8;
    d.push(
      `M${r(x - tx * back + nx * spread)} ${r(y - ty * back + ny * spread)}L${r(x)} ${r(y)}L${r(x - tx * back - nx * spread)} ${r(y - ty * back - ny * spread)}`,
    );
  }
  return d.join("");
}

const SEAM = `M${P0.join(" ")}C${P1.join(" ")} ${P2.join(" ")} ${P3.join(" ")}`;
const STITCHES = stitches();

export function StitchSign({ id = "hero" }: { id?: string }) {
  const maskId = `stitch-mask-${id}`;
  return (
    <div className="relative h-[96px] w-full max-w-[600px] sm:h-[120px]" aria-hidden="true">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="absolute bottom-[6px] left-0 h-auto w-[58%] overflow-visible text-stitch-on-board"
        focusable="false"
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-10" y="-20" width={W + 20} height={H + 40}>
            <path
              className="stitch-draw"
              d={SEAM}
              pathLength={1}
              fill="none"
              stroke="white"
              strokeWidth={26}
              strokeLinecap="round"
              strokeDasharray="1 2"
              strokeDashoffset={0}
            />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d={SEAM} strokeWidth={2.2} />
          <path d={STITCHES} strokeWidth={2.7} />
        </g>
      </svg>
      <Image
        src={photos.signature.src}
        alt=""
        width={photos.signature.width}
        height={photos.signature.height}
        sizes="(min-width: 640px) 290px, 190px"
        quality={75}
        className="sign-reveal absolute bottom-[10px] left-[55%] h-auto w-[max(46%,175px)] brightness-[1.3] saturate-[1.1]"
      />
    </div>
  );
}
