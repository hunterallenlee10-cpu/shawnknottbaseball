import { CircleAlert } from "lucide-react";
import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { armCareFaqs } from "@/lib/faqs";
import { byId } from "@/lib/testimonials";
import { Photo } from "@/components/ui/Photo";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Gallery, type GalleryItem } from "@/components/gallery/Gallery";
import { ARM_CARE_CHIPS } from "@/components/sections/ArmCareFeature";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("armcare");

/** Photos 06 to 12. Two columns on phones, five on large screens, every column ending level. */
const GALLERY: GalleryItem[] = [
  { name: "splitSquat", place: "col-start-1 row-start-1 row-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-2" },
  { name: "invertedRows", place: "col-start-2 row-start-1 lg:col-start-2 lg:row-start-1" },
  { name: "liftingArea", place: "col-start-1 row-start-3 lg:col-start-2 lg:row-start-2" },
  { name: "pulldown", place: "col-start-2 row-start-2 row-span-2 lg:col-start-3 lg:row-start-1 lg:row-span-2" },
  { name: "rackRows", place: "col-start-2 row-start-4 lg:col-start-4 lg:row-start-1" },
  { name: "lunge", place: "col-start-2 row-start-5 lg:col-start-4 lg:row-start-2" },
  { name: "medBall", place: "col-start-1 row-start-4 row-span-2 lg:col-start-5 lg:row-start-1 lg:row-span-2", pos: "object-[50%_30%]" },
];

/** What a session looks like, from his program page. */
const SESSION = [
  { title: "Yoga and mobility", text: "Flexibility, stability and mobility for tight shoulders and hips." },
  { title: "Plyometrics and explosiveness", text: "Power, speed, agility and reaction time." },
  { title: "Ground force", text: "How to apply force through the ground and use the lower half." },
  { title: "Arm care", text: "Making the arm, the shoulder and the whole kinetic chain more durable." },
  { title: "Body weight and age appropriate lifting", text: "Strength and endurance, at the right level for the player." },
  { title: "Learning the gym", text: "“Players are introduced and taught how to lift and get familiar with the ‘gym’.”" },
];

export default function ArmCarePage() {
  const a = business.armCarePlus;
  const featured = byId("lee");
  const rest = ["barrick", "noe", "reece"].map(byId);
  return (
    <InnerPage
      page="armcare"
      split
      photoPosition="object-[72%_45%] lg:object-[50%_45%]"
      intro={
        <p>
          Arm Care Plus is arm care and athletic lifting for baseball and softball players at {business.owner}&rsquo;s
          barn in {business.location.display}. It runs {a.season}, {a.frequency}, in {a.groups.toLowerCase()}.
        </p>
      }
      faqs={armCareFaqs}
      plan="armcare"
      planTitle="Save a spot for this season."
      planText={<p>{a.note}</p>}
    >
      <section aria-label="Arm Care Plus at a glance" className="border-b border-rule bg-chalk">
        <ul className="wrap flex flex-wrap gap-2 py-5 sm:gap-3">
          {[...ARM_CARE_CHIPS, a.signup].map((c) => (
            <li key={c} className="chip">
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="why-title" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHead id="why-title" eyebrow="Why it exists" title="What holds players back at 11, 12, 13." />
            <div className="prose-skb mt-6 max-w-prose">
              <p>
                In his words: &ldquo;Arm Care Plus was designed to address what we&rsquo;ve seen over the past decade that
                is holding players back from being their best, especially once they hit 11, 12, 13+ years old. Strength
                deficits, flexibility, mobility and mechanical limitations all head the list.&rdquo;
              </p>
              <p>
                &ldquo;You might be shocked to see just how weak players are in their upper body and lower body and just
                how tight they are in their shoulders and hips. When we see this, is it really a shock they struggle to
                throw hard or hit the ball hard?&rdquo;
              </p>
            </div>
          </div>
          <div className="lg:pt-16">
            <Quote>Prepare the body for baseball/softball.</Quote>
            <p className="mt-8 max-w-prose text-ink-muted">
              Designed with pitchers, catchers and hitters in mind, though every position can benefit. &ldquo;You have to
              remember this simple fact that ALL baseball players throw as part of their job.&rdquo;
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="hitters-title" className="plank on-board">
        <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card">
            <Photo name="lunge" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover object-[60%_50%]" />
          </div>
          <div>
            <SectionHead id="hitters-title" eyebrow="Not only for pitchers" title="It helps hitters too." dark />
            <div className="mt-6 max-w-prose space-y-4 text-lead text-board-muted">
              <p>
                &ldquo;The name says Arm Care and it&rsquo;s definitely designed with the pitchers in mind... But, trust
                us when we say this, it benefits hitters just as much!&rdquo;
              </p>
              <p>
                &ldquo;Year after year we see hitters begin to use their entire lower half differently because of the
                program and hit with authority like never before.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="session-title" className="section">
        <div className="wrap">
          <SectionHead
            id="session-title"
            eyebrow="What a session looks like"
            title="Train like a ballplayer."
            lead={<p>&ldquo;The perfect introductory program for the player who needs to LEARN how to workout.&rdquo;</p>}
          />
          <ol className="mt-10 grid gap-x-10 gap-y-0 border-t border-rule sm:grid-cols-2 lg:grid-cols-3">
            {SESSION.map((s, i) => (
              <li key={s.title} className="border-b border-rule py-6">
                <p className="font-display text-h3 font-extrabold text-trim tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lead font-semibold text-ink">{s.title}</h3>
                <p className="mt-1 text-ink-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="gallery-title" className="section bg-chalk">
        <div className="wrap">
          <SectionHead id="gallery-title" eyebrow="Inside the program" title="The work, in the barn." lead={<p>Tap any photo to see it larger.</p>} />
          <div className="mt-10">
            <Gallery items={GALLERY} label="Arm Care Plus photos" />
          </div>
        </div>
      </section>

      <section aria-labelledby="ac-results-title" className="section">
        <div className="wrap">
          <SectionHead id="ac-results-title" eyebrow="Arm Care Plus results" title="Ask the Arm Care families." />
          <figure className="mt-10 max-w-3xl">
            <blockquote className="font-display text-h2 leading-none font-extrabold text-ink">
              <p>&ldquo;{featured.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-4 text-ink-muted">
              <span className="font-semibold text-ink">{featured.author}</span>, {featured.role}, {featured.levels?.join(", ")}
            </figcaption>
          </figure>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {rest.map((t) => (
              <TestimonialCard key={t.id} t={t} full />
            ))}
          </div>
          <p className="mt-4 text-label text-ink-muted">From the SKB Arm Care Plus page.</p>
          <p className="mt-10 flex max-w-prose items-start gap-3 rounded-card border border-trim-100 bg-trim-50 p-5 font-semibold text-ink">
            <CircleAlert size={22} strokeWidth={1.75} aria-hidden="true" className="mt-0.5 shrink-0 text-trim" />
            {a.note}
          </p>
        </div>
      </section>
    </InnerPage>
  );
}
