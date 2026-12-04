import { ThumbsUp } from "lucide-react";
import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { resultsFaqs } from "@/lib/faqs";
import { testimonials } from "@/lib/testimonials";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Photo } from "@/components/ui/Photo";
import { ResultsGrid } from "@/components/results/ResultsGrid";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("results");

export default function ResultsPage() {
  return (
    <InnerPage
      page="results"
      intro={
        <p>
          Reviews from baseball and softball families across Southern Maryland, word for word from {business.owner}
          &rsquo;s website, with the towns, teams and levels they gave. Pitching, hitting and Arm Care Plus.
        </p>
      }
      faqs={resultsFaqs}
      planTitle="Start your own story."
      planText={<p>Four quick questions, and Coach Shawn gets your plan by text. Nothing is sent until you hit send.</p>}
    >
      <section aria-labelledby="all-results-title" className="section">
        <div className="wrap">
          <div className="grid items-center gap-8 border-b border-rule pb-10 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div>
              <h2 id="all-results-title" className="font-display text-h2 font-extrabold text-ink">
                Every family, every level.
              </h2>
              <p className="mt-4 flex items-center gap-3 text-lead font-semibold text-ink">
                <ThumbsUp size={22} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
                {business.reviews.facebookShort}
              </p>
              <p className="mt-2 text-ink-muted">
                From the SKB testimonials, Arm Care Plus and home pages. No dates are published, so none are shown.{" "}
                <ExternalLink href={business.links.facebook}>See the Facebook page</ExternalLink>
              </p>
            </div>
            <div className="print-frame hidden w-64 rotate-2 lg:block">
              <Photo name="youthPitcher" sizes="256px" className="h-auto w-full" />
            </div>
          </div>
          <div className="mt-10">
            <ResultsGrid items={testimonials} />
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
