import { RentalOffers } from "@/components/home/rental-offers";
import { Reviews } from "@/components/home/reviews";
import { Hero } from "@/components/home/hero";
import { Advantages, Faq, Gallery, LeadBand, Models, Steps } from "@/components/home/sections";
import { bikes, minRentWeek } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export default function HomePage() {
  const maxRange = Math.max(...bikes.flatMap((b) => b.specs.rangeKm === null ? [] : [b.specs.rangeKm]));
  const photo = { src: "/photos/hero/facade.webp", mobileSrc: "/photos/hero/facade-mobile.webp", alt: "Концепция фасада Ю-Вело с открытым входом", width: 3840, height: 2160 };

  return (
    <>
      <Hero
        lead={
          <>
            Аренда<br />
            {`электровелосипедов от ${formatPrice(minRentWeek)} в неделю, выкуп и ремонт. Работаем официально по\u00a0договору.`}
          </>
        }
        photo={photo}
        stats={[
          { value: `от ${formatPrice(minRentWeek)}`, label: "за неделю аренды" },
          { value: "10 минут", label: "на оформление выкупа" },
          { value: `до ${maxRange} км`, label: "заявленный запас хода" },
          { value: site.hoursShort, label: "ежедневно" },
        ]}
      />
      <RentalOffers />
      <Advantages />
      <Models />
      <Steps />
      <Gallery />
      <Reviews />
      <Faq />
      <LeadBand />
    </>
  );
}
