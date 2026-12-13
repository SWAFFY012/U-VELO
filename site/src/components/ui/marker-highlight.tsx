import { cn } from "@/lib/cn";

export function MarkerHighlight({ highlight, className }: { highlight: string; className?: string }) {
  return <span className={cn("marker-highlight", className)}>{highlight}</span>;
}
