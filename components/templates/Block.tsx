import { SectionHead } from "@/components/ui/SectionHead";

/**
 * A plain content section for inner pages: heading on the left or top, content beside it,
 * an optional media column. Keeps inner pages calm and consistent.
 */
export function Block({
  id,
  eyebrow,
  title,
  children,
  media,
  mediaFirst = false,
  tone = "barn",
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  children: React.ReactNode;
  media?: React.ReactNode;
  mediaFirst?: boolean;
  tone?: "barn" | "chalk";
}) {
  return (
    <section aria-labelledby={id} className={`section ${tone === "chalk" ? "bg-chalk" : ""}`}>
      <div className={`wrap grid gap-10 ${media ? "items-center lg:grid-cols-2 lg:gap-16" : ""}`}>
        <div className={media && mediaFirst ? "lg:order-2" : ""}>
          <SectionHead id={id} eyebrow={eyebrow} title={title} />
          <div className="prose-skb mt-6 max-w-prose">{children}</div>
        </div>
        {media && <div>{media}</div>}
      </div>
    </section>
  );
}
