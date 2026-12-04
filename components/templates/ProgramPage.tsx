import type { PageKey } from "@/lib/pages";
import type { FaqItem } from "@/lib/faqs";
import type { Skill } from "@/lib/finder";
import { FAQ } from "@/components/sections/FAQ";
import { InnerHeader } from "./InnerHeader";
import { PlanBand } from "./PlanBand";

/** Shared shell for inner pages: header, the page's own sections, a three-question FAQ, the plan band. */
export function InnerPage({
  page,
  intro,
  photoPosition,
  split,
  faqs,
  faqTitle = "Three quick answers.",
  plan,
  planTitle,
  planText,
  children,
}: {
  page: PageKey;
  intro: React.ReactNode;
  photoPosition?: string;
  split?: boolean;
  faqs: FaqItem[];
  faqTitle?: string;
  plan?: Skill;
  planTitle: string;
  planText: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <InnerHeader page={page} intro={intro} photoPosition={photoPosition} split={split} />
      {children}
      <FAQ items={faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} title={faqTitle} />
      <PlanBand plan={plan} title={planTitle} text={planText} />
    </>
  );
}
