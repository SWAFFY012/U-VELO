import type { Metadata } from "next";
import { BikeCatalog } from "@/components/services/bike-catalog";
import { ServiceIntro } from "@/components/services/service-intro";
import { minRentWeek } from "@/data/bikes";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Аренда электровелосипедов",
  description: `Wenbox U2 и U2 Pro без АКБ или с 1–2 АКБ от ${formatPrice(minRentWeek)} за 7 дней. После первой недели — оплата по дням. Две точки в Санкт-Петербурге.`,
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
      />

      <div id="rent-models" className="pt-8 lg:pt-12">
        <BikeCatalog mode="rent" label="Модели в аренду" />
      </div>
    </div>
  );
}
