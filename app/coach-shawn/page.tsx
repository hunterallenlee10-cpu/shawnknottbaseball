import { Award, GraduationCap, UserRound } from "lucide-react";
import { business } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { coachFaqs } from "@/lib/faqs";
import { photos } from "@/lib/photos";
import Image from "next/image";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { Timeline, type Moment } from "@/components/coach/Timeline";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("coach");

const c = business.career;
const k = business.coaching;

// DRAFT: confirm each career photo with Shawn (who, year, and permission for the Orioles portrait and newspaper photo).
const MOMENTS: Moment[] = [
  {
    when: "Ages 7 to 18",
    title: "Where it started",
    lines: [c.littleLeague + "."],
    photos: [{ name: "littleLeague", caption: "Little League days", tilt: "-rotate-2" }],
  },
  {
    when: "1987",
    title: "Leonardtown state champions",
    lines: [c.highSchool + ".", c.hallOfFame + "."],
  },
  {
    when: "1989",
    title: "Junior college home runs",
    lines: [c.juco + "."],
    photos: [{ name: "sepiaSwing", caption: "Junior college years", tilt: "rotate-1" }],
  },
  {
    when: "1991 to 92",
    title: "University of Maryland",
    lines: [c.maryland + ".", c.marylandNote + "."],
    photos: [{ name: "marylandLegLift", caption: "University of Maryland", tilt: "rotate-2" }],
  },
  {
    when: "Semi-pro",
    title: "Washington DC Printers",
    lines: [c.printers + "."],
    photos: [{ name: "printersFielding", caption: "Washington DC Printers", tilt: "-rotate-1" }],
  },
  {
    when: "1992 to 93",
    title: "The Orioles system",
    lines: [c.signed + ".", c.bluefield + ".", c.appalachian + ".", c.albany + "."],
    photos: [
      { name: "oriolesPortrait", caption: "Coach Shawn, Bluefield Orioles, 1992 to 93", tilt: "-rotate-2" },
      { name: "followThrough", caption: "From the newspaper", tilt: "rotate-2" },
    ],
  },
  {
    when: "1993",
    title: "Retired by injury",
    lines: [c.retired + ".", k.eleanorRoosevelt + "."],
  },
  {
    when: "2008 to 23",
    title: "Fifteen years teaching PE",
    lines: [k.pe + ".", k.award + ".", k.demoSchool + "."],
  },
  {
    when: "2016 to 20",
    title: "Camps and all-star teams",
    lines: [k.westmont + ".", k.aces + ".", k.babeRuth + ".", k.cba + "."],
    photos: [{ name: "campGroup", caption: "Camp Westmont", tilt: "rotate-1" }],
  },
  {
    when: "2017 to now",
    title: "Back to the barn",
    lines: [
      `Owner of ${business.legalName}, a ${business.location.facility} in ${business.location.display}.`,
      `${business.experience.years}. ${business.experience.athletes}.`,
    ],
    photos: [{ name: "barnExterior", caption: "The white barn, Hollywood, MD", tilt: "-rotate-1" }],
  },
];

/** Four short blocks, each from his own Coaching Philosophy and Life Lessons pages. */
const PHILOSOPHY = [
  {
    title: "Mentorship",
    quote:
      "I enjoy being a mentor to these kids and giving them what I wish I'd had at their age. I hold them accountable and kids respond.",
  },
  {
    title: "The mental game",
    quote:
      "This game of baseball is a game of failure... It's a really hard game. Kids have to be taught how to handle their emotions... They just don't pick it up by accident, it needs to be taught and practiced.",
  },
  {
    title: "Life lessons",
    quote:
      "Really I'm in the business of people building. Everything we work on transfers back to the classroom, back at home, and life in general outside of the baseball barn.",
  },
  {
    title: "Blending new and old",
    quote:
      "It's possible to actually DEVELOP players because of the information and technology that exists now. However, some things have NOT changed... you can't replace heart, desire and simply working your butt off towards a big goal.",
  },
];

export default function CoachPage() {
  const sig = photos.signature;
  return (
    <InnerPage
      page="coach"
      split
      photoPosition="object-[50%_35%]"
      intro={
        <p>
          {business.owner} is a {business.credentialLine.replace(/^Former/, "former")}{" "}
          who coaches pitchers and hitters at his barn in {business.location.display}. From St. Mary&rsquo;s County
          Little League to the Orioles system, and back home.
        </p>
      }
      faqs={coachFaqs}
      planTitle="Meet him at the barn."
      planText={<p>The first lesson is mostly evaluation. He assesses your player, explains what he sees and gets some reps in.</p>}
    >
      <section aria-labelledby="story-title" className="section">
        <div className="wrap">
          <SectionHead
            id="story-title"
            eyebrow="The story"
            title="Little League to the Orioles, and back home."
            lead={<p>Every stop on the way, from Little League to the Orioles minor leagues to the barn.</p>}
          />
          <Timeline moments={MOMENTS} />
        </div>
      </section>

      <section aria-labelledby="creds-title" className="border-y border-rule bg-chalk py-14 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-3 lg:gap-12">
          <h2 id="creds-title" className="sr-only">
            Certifications and education
          </h2>
          <div>
            <Award size={26} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
            <h3 className="mt-3 text-lead font-semibold text-ink">Certified</h3>
            <ul className="mt-2 space-y-1 text-ink-muted">
              {business.certifications.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <GraduationCap size={26} strokeWidth={1.75} aria-hidden="true" className="text-trim" />
            <h3 className="mt-3 text-lead font-semibold text-ink">Educated</h3>
            <ul className="mt-2 space-y-1 text-ink-muted">
              {k.education.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <span aria-hidden="true" className="block font-display text-h3 leading-none font-black text-trim">20+</span>
            <h3 className="mt-3 text-lead font-semibold text-ink">Years of combined coaching and teaching</h3>
            <p className="mt-2 text-ink-muted">{k.coursework}.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="philosophy-title" className="plank on-board">
        <div className="wrap py-16 lg:py-24">
          <SectionHead id="philosophy-title" eyebrow="Coaching philosophy" title="More than just baseball." dark />
          <div className="mt-12 grid gap-px overflow-hidden rounded-card bg-board-muted/20 md:grid-cols-2">
            {PHILOSOPHY.map((p) => (
              <figure key={p.title} className="bg-board-800 p-7 lg:p-9">
                <h3 className="font-display text-h3 font-extrabold text-barn">{p.title}</h3>
                <blockquote className="mt-3 text-lead text-board-muted">
                  <p>&ldquo;{p.quote}&rdquo;</p>
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="note-title" className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="card p-8 lg:p-12">
            <p className="eyebrow">A note from Coach Shawn</p>
            <h2 id="note-title" className="mt-2 font-display text-h2 font-extrabold text-ink">
              If you want the truth, let&rsquo;s talk.
            </h2>
            {/* DRAFT: confirm wording with Shawn. Built only from his own published sentences. */}
            <div className="prose-skb mt-6">
              <p>
                I offer pitching and hitting baseball instruction for all levels and infuse it with good ole&rsquo; life
                lessons. I actually don&rsquo;t know how you can have one without the other.
              </p>
              <p>
                If you want someone to simply tell you how good you are, I&rsquo;m probably not your guy. If you want the
                truth about what you need to do to reach your true potential, then let&rsquo;s talk. I&rsquo;m demanding,
                but I keep it fun.
              </p>
              <p>I look forward to helping you achieve your dreams. Anything is possible, if you are willing to work for it.</p>
            </div>
            <Image
              src={sig.src}
              alt={sig.alt}
              width={sig.width}
              height={sig.height}
              sizes="220px"
              className="mt-6 h-auto w-[220px]"
            />
          </div>
          <div className="print-frame rotate-1">
            <Photo name="campHitter" sizes="(min-width: 1024px) 480px, 100vw" className="h-auto w-full" />
          </div>
        </div>
      </section>

      <section aria-labelledby="coaches-title" className="section bg-chalk">
        <div className="wrap">
          <SectionHead
            id="coaches-title"
            eyebrow="The coaches"
            title="Four coaches on the booking page."
            lead={<p>Coach Shawn and the coaches listed on Swift, where you pick a coach when you book.</p>}
          />
          {/* DRAFT: get last names, roles and photos for Coaches Barry, Logan and Troy. */}
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {business.coaches.map((name, i) => (
              <li key={name} className="card flex items-center gap-4 p-5">
                {i === 0 ? (
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-full">
                    <Photo name="teeWork" fill sizes="56px" className="object-cover object-[38%_40%]" alt="" />
                  </span>
                ) : (
                  <span data-placeholder="photo" aria-hidden="true" className="placeholder-photo size-14 shrink-0 rounded-full">
                    <UserRound size={22} strokeWidth={1.75} />
                  </span>
                )}
                <div>
                  <p className="font-semibold text-ink">{name}</p>
                  <p className="text-label text-ink-muted">{i === 0 ? `Owner, ${business.ownerJobTitle.toLowerCase()}` : "Details coming soon"}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </InnerPage>
  );
}
