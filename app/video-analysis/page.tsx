import { Camera, MessageSquare, Video } from "lucide-react";
import { business, smsHref } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { videoFaqs } from "@/lib/faqs";
import { Photo } from "@/components/ui/Photo";
import { PlanButton } from "@/components/ui/PlanButton";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("video");

const STEPS = [
  { icon: MessageSquare, title: "Text Coach Shawn", text: "Say which skill: hitting, pitching or both. He tells you which video angles he needs." },
  { icon: Camera, title: "Film the angles", text: "Record the swing or the delivery from the angles he asks for and send it over." },
  { icon: Video, title: "Get the breakdown", text: "A 5 to 15 minute recorded video, with Coach Shawn talking you through it using highlighting and markup tools." },
];

const v = business.videoAnalysis;

export default function VideoPage() {
  return (
    <InnerPage
      page="video"
      photoPosition="object-[50%_30%]"
      intro={
        <p>
          Online pitching and hitting video analysis from {business.owner} in {business.location.display}. Film the
          angles he asks for, wherever you are, and get a marked-up breakdown back. In person at the barn too.
        </p>
      }
      faqs={videoFaqs}
      plan="video"
      planTitle="Send your first video."
      planText={<p>Tell Coach Shawn which skill and he texts back the angles to film. {v.singleLabel}, {v.comboLabel}.</p>}
    >
      <section aria-labelledby="how-title" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHead
              id="how-title"
              eyebrow="How it works"
              title="Slow it down before you fix it."
              lead={
                <p>
                  &ldquo;The human eye can only see so much at &lsquo;game speed&rsquo; movement. Slow motion technology is
                  used to determine exactly what is happening before any &lsquo;fixing&rsquo; occurs.&rdquo;
                </p>
              }
            />
            <ol className="mt-10 space-y-8">
              {STEPS.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="grid size-12 place-items-center rounded-full bg-trim-50 text-trim">
                    <s.icon size={22} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lead font-semibold text-ink">
                      <span className="text-trim">{i + 1}.</span> {s.title}
                    </h3>
                    <p className="mt-1 text-ink-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure aria-labelledby="back-title" className="mx-auto w-full max-w-[300px] lg:sticky lg:top-28 lg:self-start">
            <h3 id="back-title" className="eyebrow text-center">
              What you get back
            </h3>
            <div className="phone-frame mt-4">
              <Photo name="markupScreenshot" sizes="280px" quality={75} className="block h-auto w-full" />
            </div>
            <figcaption className="mt-4 text-center text-label text-ink-muted">
              A real breakdown: two frames of a delivery, circled and marked up.
            </figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="realfeel-title" className="plank on-board">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <SectionHead id="realfeel-title" eyebrow="Real vs. Feel" title="What it feels like is not always what it is." dark />
            <div className="mt-6 max-w-prose space-y-4 text-lead text-board-muted">
              <p>
                &ldquo;One of my goals is to determine what a player &lsquo;feels&rsquo; (during a swing or throw) to what
                is actually happening in reality and then attack the mechanical issues that may exist with drills and
                reps.&rdquo;
              </p>
            </div>
            <div className="mt-8">
              <Quote dark>
                The truth is, many times what a player &lsquo;feels&rsquo; they are doing, is in fact, not what they are
                actually doing at all.
              </Quote>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Photo name="hittraxScreen" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[50%_50%]" />
          </div>
        </div>
      </section>

      <section aria-labelledby="price-title" className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHead
            id="price-title"
            eyebrow="Special limited offer"
            title="What it costs."
            lead={<p>Online analysis, one time, for hitting or pitching.</p>}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {/* DRAFT: confirm the Special Limited Offer is still running */}
            <div className="card p-7">
              <p className="eyebrow">One skill</p>
              <p className="mt-2 font-display text-display leading-none font-black text-ink">${v.single}</p>
              <p className="mt-3 text-ink-muted">Hitting or pitching, online.</p>
            </div>
            <div className="card border-trim p-7">
              <p className="eyebrow">Both skills</p>
              <p className="mt-2 font-display text-display leading-none font-black text-trim">${v.combo}</p>
              <p className="mt-3 text-ink-muted">Hitting and pitching, online.</p>
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <PlanButton plan="video">Plan this</PlanButton>
              <a href={smsHref("Hi Coach Shawn, I'd like a video analysis. Which angles should I film?")} className="text-link inline-flex min-h-11 items-center">
                Or text to ask which angles
              </a>
            </div>
            <p className="sm:col-span-2 border-t border-rule pt-4 text-ink-muted">
              <span className="font-semibold text-ink">In person:</span> available at the barn at a different price, for
              one or two skills. Limited availability.
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
