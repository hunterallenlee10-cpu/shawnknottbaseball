import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/photos";

/** One of Coach Shawn's photos, always with its alt text and intrinsic size from lib/photos.ts. */
export function Photo({
  name,
  sizes,
  className = "",
  fill = false,
  preload = false,
  quality = 60,
  alt,
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  fill?: boolean;
  preload?: boolean;
  quality?: 60 | 75;
  alt?: string;
}) {
  const p = photos[name];
  return fill ? (
    <Image src={p.src} alt={alt ?? p.alt} fill sizes={sizes} quality={quality} preload={preload} fetchPriority={preload ? "high" : undefined} className={className} />
  ) : (
    <Image
      src={p.src}
      alt={alt ?? p.alt}
      width={p.width}
      height={p.height}
      sizes={sizes}
      quality={quality}
      preload={preload}
      fetchPriority={preload ? "high" : undefined}
      className={className}
    />
  );
}
