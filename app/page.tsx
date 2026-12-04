import { pageMetadata } from "@/lib/meta";
import { Hero } from "@/components/sections/Hero";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <Hero />
    </>
  );
}
