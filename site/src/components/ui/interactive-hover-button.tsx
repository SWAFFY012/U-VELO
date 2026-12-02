import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function InteractiveHoverLink({ href, children, primary }: {
  href: string;
  children: string;
  primary?: boolean;
}) {
  return (
    <Link href={href} className={cn("hero-action", primary && "hero-action-primary")}>
      <span className="hero-action-label">{children}</span>
      <span className="hero-action-hover" aria-hidden="true">
        {children} <ArrowRight size={16} />
      </span>
    </Link>
  );
}

export function InteractiveHoverButton({ children, onClick }: { children: string; onClick: () => void }) {
  return (
    <button type="button" aria-haspopup="dialog" onClick={onClick} className="hero-action hero-action-primary">
      <span className="hero-action-label">{children}</span>
      <span className="hero-action-hover" aria-hidden="true">
        {children} <ArrowRight size={16} />
      </span>
    </button>
  );
}
