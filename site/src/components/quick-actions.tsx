"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ContactCard } from "@/components/contact-card";
import { InteractiveHoverLink } from "@/components/ui/interactive-hover-button";

export function QuickActions() {
  const pathname = usePathname();
  const [afterServiceHero, setAfterServiceHero] = useState<string | null>(null);

  useEffect(() => {
    const hero = document.querySelector("#rent-title, #buyout-title")?.closest("section");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setAfterServiceHero(entry.boundingClientRect.bottom <= 0 ? pathname : null);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <nav aria-label="Быстрые действия" className="quick-actions" data-after-service-hero={afterServiceHero === pathname}>
      <ContactCard />
      <InteractiveHoverLink href="/catalog/">Смотреть модели</InteractiveHoverLink>
    </nav>
  );
}
