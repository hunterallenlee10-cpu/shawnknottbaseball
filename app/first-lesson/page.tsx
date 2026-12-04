import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { firstLessonFaqs } from "@/lib/faqs";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { PrintButton } from "@/components/ui/PrintButton";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("firstLesson");

const g = business.gear;
const pol = business.policies;

/** Plain sections, all from his FAQ, Safety and booking pages (BUILD-SPEC section 1). */
const SECTIONS: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "before",
    title: "Before you come",
    body: (
      <ol className="steps">
        <li>
          <span>
          Fill out the <ExternalLink href={business.links.newPlayerForm}>New Player Info Form</ExternalLink>. Every new
          player needs it, so Coach Shawn has all the information he needs for the first lesson.
        </span>
        </li>
        <li>
          <span>
          Create an account and book on <ExternalLink href={business.links.swift}>Swift</ExternalLink>. You sign the
          waiver there as part of making the account.
        </span>
        </li>
        <li>
          <span>{pol.firstPay} Book 60 minutes for each skill so he can assess and get reps.</span>
        </li>
        <li>
          <span>Two emails arrive: the registration confirmation (with directions) and a purchase invoice. Arrive 15
          minutes early.</span>
        </li>
      </ol>
    ),
  },
  {
    id: "happens",
    title: "What happens",
    body: (
      <>
        <p>
          The first lesson is mostly evaluation. Coach Shawn assesses your player and explains in detail what he sees
          and the outlook for improvement, with some reps. Later lessons have much more physical activity.
        </p>
        <blockquote>
          <p>
            &ldquo;Almost always, it&rsquo;s more than just one thing that is going on... Stop guessing and get it
            fixed.&rdquo;
          </p>
        </blockquote>
      </>
    ),
  },
  {
    id: "bring",
    title: "What to bring",
    body: (
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <h3>Pitchers</h3>
          <ul className="ticks">
            {g.pitchers.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Hitters</h3>
          <ul className="ticks">
            {g.hitters.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="sm:col-span-2">
          <h3>Everyone</h3>
          <ul className="ticks">
            {g.everyone.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: "wear",
    title: "What not to wear",
    body: (
      <>
        <ul className="ticks">
          {g.never.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p>
          Players in the wrong shoes or without their gear may not be allowed to take part, and there is no refund for
          coming unprepared. Clothes should be loose and athletic. The barn is warm in summer and cold in winter.
        </p>
      </>
    ),
  },
  {
    id: "parents",
    title: "Parents and siblings",
    body: (
      <>
        <p>
          Please don&rsquo;t coach from the sideline or talk to your player during the lesson. You are welcome to speak
          with Coach Shawn before or after.
        </p>
        <p>
          The barn is not a playground. There is no childcare, so siblings stay quiet and off the equipment, and nobody
          draws the player&rsquo;s attention while he or she is being coached.
        </p>
      </>
    ),
  },
  {
    id: "safety",
    title: "Safety",
    body: (
      <>
        <p>
          Everyone stays 6 feet or more back from the hitting nets and cages. Nets stretch a long way, and bats and balls
          can reach anyone standing next to one. Never stand next to a net or cage, even if it looks safe.
        </p>
        <p>{pol.waiver} Read it fully before you sign up.</p>
      </>
    ),
  },
  {
    id: "payment",
    title: "Cancellations and payment",
    body: (
      <ul className="ticks">
        <li>{pol.fee}</li>
        <li>{pol.cancel}</li>
        <li>{pol.late}</li>
      </ul>
    ),
  },
  {
    id: "snacks",
    title: "Snacks",
    body: <p>{pol.snacks}</p>,
  },
];

const CHECKLIST = [
  "New Player Info Form filled out",
  "Booked on Swift, waiver signed, first lesson paid online",
  "Arrive 15 minutes early",
  "Pitchers: glove, cap, sneakers or turf shoes",
  "Hitters: bat, helmet (C-flap strongly encouraged), batting gloves",
  "Water",
  "Loose athletic clothes, in layers",
  "No cleats, metal spikes, molded cleats, Crocs or sandals",
];

export default function FirstLessonPage() {
  return (
    <InnerPage
      page="firstLesson"
      intro={
        <p>
          Everything a family needs before a first baseball or softball lesson at {business.owner}&rsquo;s barn in{" "}
          {business.location.display}: the form, booking, what to bring, the parent rules and safety. Print the checklist
          at the bottom.
        </p>
      }
      faqs={firstLessonFaqs}
      planTitle="Ready for day one?"
      planText={<p>Plan the first lesson in four taps. Coach Shawn gets it by text and helps you book the right one.</p>}
    >
      <section aria-labelledby="guide-title" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[16rem_1fr] lg:gap-20">
          <nav aria-labelledby="guide-title" className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="guide-title" className="eyebrow">
              On this page
            </h2>
            <ol className="mt-4 space-y-1 border-l border-rule">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-ink-muted hover:border-trim hover:text-trim">
                    {s.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#checklist-title" className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 font-semibold text-trim hover:border-trim">
                  Print this list
                </a>
              </li>
            </ol>
          </nav>
          <div className="space-y-14">
            {SECTIONS.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28 border-t border-rule pt-8">
                <p aria-hidden="true" className="font-display text-h3 leading-none font-black text-trim tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 id={`${s.id}-h`} className="mt-1 font-display text-h2 font-extrabold text-ink">
                  {s.title}
                </h2>
                <div className="prose-skb mt-5 max-w-prose">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <section id="print-checklist" aria-labelledby="checklist-title" className="pb-16 lg:pb-24">
        <div className="wrap">
          <div className="card mx-auto max-w-3xl p-8 lg:p-12">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{business.name}</p>
                <h2 id="checklist-title" className="mt-1 font-display text-h2 font-extrabold text-ink">
                  First lesson checklist
                </h2>
              </div>
              <PrintButton />
            </div>
            <ul className="mt-8 grid gap-3">
              {CHECKLIST.map((x) => (
                <li key={x} className="flex items-start gap-4 border-b border-rule pb-3 text-lead text-ink">
                  <span aria-hidden="true" className="check-box mt-1 size-5 shrink-0 rounded-sm border-2 border-trim" />
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-ink-muted">
              Questions? Call or text {business.phone.display}. {business.location.display}. Directions come with your
              booking confirmation.
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
