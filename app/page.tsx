import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/meta";
import { academy } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { homeFaqs } from "@/lib/faqs";
import { HOME_RAIL } from "@/lib/testimonials";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { FinderSection } from "@/components/sections/FinderSection";
import { Differentiator } from "@/components/sections/Differentiator";
import { TrainingBento } from "@/components/sections/TrainingBento";
import { RealVsFeel } from "@/components/sections/RealVsFeel";
import { ArmCareFeature } from "@/components/sections/ArmCareFeature";
import { TestimonialRail } from "@/components/sections/TestimonialRail";
import { WhiteBarn } from "@/components/sections/WhiteBarn";
import { FirstLessonSteps } from "@/components/sections/FirstLessonSteps";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCall } from "@/components/sections/FinalCall";

export const metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <JsonLd data={academy()} />
      <Hero />
      <ProofStrip />
      <FinderSection />
      <Differentiator />
      <TrainingBento />
      <RealVsFeel />
      <ArmCareFeature />
      <TestimonialRail ids={HOME_RAIL} />
      <WhiteBarn />
      <FirstLessonSteps />
      <FAQ
        items={homeFaqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))}
        after={
          <Link href="/first-lesson" className="text-link inline-flex min-h-11 items-center gap-1.5">
            More answers on the First Lesson page <ArrowRight size={17} strokeWidth={1.75} aria-hidden="true" />
          </Link>
        }
      />
      <FinalCall />
    </>
  );
}
