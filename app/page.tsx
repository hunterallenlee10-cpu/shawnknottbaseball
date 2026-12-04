import { pageMetadata } from "@/lib/meta";
import { Hero } from "@/components/sections/Hero";
import { FinderSection } from "@/components/sections/FinderSection";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <Hero />
      <FinderSection />
    </>
  );
}
