import { ExternalLink as ExtIcon } from "lucide-react";

/** External links open in a new tab, with an icon and a visually hidden note. */
export function ExternalLink({
  href,
  children,
  className = "text-link",
  icon = true,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  icon?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {icon && (
        <ExtIcon
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className="ml-1 inline-block -translate-y-px align-middle"
        />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
