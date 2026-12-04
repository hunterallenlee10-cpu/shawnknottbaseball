import { ogImage, ogSize } from "@/lib/og";
import { pages } from "@/lib/pages";

export const alt = pages.pitching.title;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("pitching");
}
