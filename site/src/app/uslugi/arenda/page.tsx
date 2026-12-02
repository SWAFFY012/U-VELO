import type { Metadata } from "next";
import { BikeCatalog } from "@/components/services/bike-catalog";
import { ServiceIntro } from "@/components/services/service-intro";
import { minRentWeek } from "@/data/bikes";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Аренда электровелосипедов",
  description: `Wenbox U2 и U2 Pro с АКБ 60 В / 45 А·ч: 850 ₽ за день, ${formatPrice(minRentWeek)} за 7 дней, 18 000 ₽ за 30 дней. Санкт-Петербург, проспект Ветеранов, 202.`,
  alternates: { canonical: "/uslugi/arenda" },
};

export default function RentPage() {
  return (
    <div className="pb-16 lg:pb-24">
      <ServiceIntro
        id="rent-title"
        title={<>Аренда<br />электровелосипедов</>}
        image="/photos/hero/fleet.webp"
        mobileImage="/photos/hero/fleet-mobile.webp"
        action={{ href: "#rent-models", label: "Смотреть модели" }}
      />

      <div id="rent-models" className="pt-8 lg:pt-12">
        <BikeCatalog mode="rent" label="Модели в аренду" />
      </div>
    </div>
  );
}
