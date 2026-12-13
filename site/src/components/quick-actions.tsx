import { ContactCard } from "@/components/contact-card";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";

export function QuickActions() {
  return (
    <nav aria-label="Быстрые действия" className="quick-actions">
      <ContactCard />
      <InteractiveHoverLink href="/catalog/">Смотреть модели</InteractiveHoverLink>
    </nav>
  );
}
