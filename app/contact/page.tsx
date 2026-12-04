import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { business, smsBody, smsHref } from "@/lib/business";
import { pageMetadata } from "@/lib/meta";
import { contactFaqs } from "@/lib/faqs";
import { Photo } from "@/components/ui/Photo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/Icons";
import { SectionHead } from "@/components/ui/SectionHead";
import { FinalCall } from "@/components/sections/FinalCall";
import Planner from "@/components/planner/Planner";
import { InnerPage } from "@/components/templates/ProgramPage";

export const metadata = pageMetadata("contact");

const l = business.location;

const TILES = [
  { icon: Phone, label: "Call", value: business.phone.display, href: business.phone.tel, note: "Talk to Coach Shawn." },
  { icon: MessageSquare, label: "Text", value: business.phone.display, href: smsHref(smsBody.general), note: "Ask a quick question." },
  { icon: Mail, label: "Email", value: business.email, href: `mailto:${business.email}`, note: "Write it all out." },
];

export default function ContactPage() {
  return (
    <InnerPage
      page="contact"
      intro={
        <p>
          Call or text {business.owner} at {business.phone.display}, or email. {business.name} is in {l.display},{" "}
          {l.county}. The fastest way to start is to plan a first lesson below.
        </p>
      }
      faqs={contactFaqs}
      planTitle=""
      planText={null}
      band={<FinalCall />}
    >
      <section aria-label="Ways to reach Coach Shawn" className="pt-12 lg:pt-16">
        <ul className="wrap grid gap-4 md:grid-cols-3">
          {TILES.map((t) => (
            <li key={t.label}>
              <a href={t.href} className="card group flex h-full items-start gap-4 p-6 hover:border-trim">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-trim-50 text-trim group-hover:bg-trim group-hover:text-barn">
                  <t.icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-label font-semibold tracking-[0.08em] text-trim uppercase">{t.label}</span>
                  <span
                    className={`mt-1 block text-ink ${t.label === "Email" ? "text-lead font-semibold" : "font-display text-h3 font-extrabold"}`}
                  >
                    {t.label === "Email" ? (
                      <>
                        {t.value.split("@")[0]}
                        <wbr />@{t.value.split("@")[1]}
                      </>
                    ) : (
                      t.value
                    )}
                  </span>
                  <span className="mt-1 block text-ink-muted">{t.note}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="plan-inline-title" className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-x-16 lg:gap-y-10">
          <div className="lg:col-start-1 lg:row-start-1">
            <SectionHead
                id="plan-inline-title"
                eyebrow="Plan My First Lesson"
                title="Four taps, then one text."
                lead={
                  <p>
                    Pick the player&rsquo;s age, the skill, what is going on and when. The plan goes to Coach Shawn as a text from
                    your phone. Nothing is sent until you hit send.
                  </p>
                }
              />
          </div>
          <div className="lg:sticky lg:top-28 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <Planner inline />
          </div>
          <div className="card overflow-hidden lg:col-start-1 lg:row-start-2 lg:self-start">
            <div className="relative aspect-[4/3]">
              <Photo name="barnExterior" fill sizes="(min-width: 1024px) 520px, 100vw" quality={75} className="object-cover" />
            </div>
            <div className="p-6">
              <p className="flex items-start gap-3 text-lead font-semibold text-ink">
                <MapPin size={22} strokeWidth={1.75} aria-hidden="true" className="mt-1 shrink-0 text-trim" />
                {l.display}, {l.county}.
              </p>
              <p className="mt-2 pl-[34px] text-ink-muted">
                {l.driveFromDC}. Directions are emailed when you book. {business.hours}.
              </p>
              <ul className="mt-4 flex gap-2 pl-[34px]">
                <li>
                  <a href={business.links.facebook} target="_blank" rel="noopener noreferrer" aria-label="Shawn Knott Baseball Academy on Facebook (opens in a new tab)" className="grid size-11 place-items-center rounded-card border border-rule text-ink hover:border-trim hover:text-trim">
                    <FacebookIcon />
                  </a>
                </li>
                <li>
                  <a href={business.links.instagram} target="_blank" rel="noopener noreferrer" aria-label="Shawn Knott Baseball Academy on Instagram (opens in a new tab)" className="grid size-11 place-items-center rounded-card border border-rule text-ink hover:border-trim hover:text-trim">
                    <InstagramIcon />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
