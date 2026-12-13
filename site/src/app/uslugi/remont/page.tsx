import type { Metadata } from "next";
import { RepairTable } from "@/components/services/repair-table";
import { ContactButton } from "@/components/services/contact-button";
import { ServiceIntro } from "@/components/services/service-intro";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { repairGroups, repairMinimum } from "@/data/repair";
import { formatPrice } from "@/lib/format";
import { locations } from "@/lib/site";

export const metadata: Metadata = {
  title: "Мастерская электровелосипедов",
  description: "Ремонт электровелосипедов и электромопедов в Санкт-Петербурге. Диагностика от 500 ₽. Прайс на электрику, тормоза, колёса и подвеску.",
  alternates: { canonical: "/uslugi/remont" },
};

/** Шаги идут по порядку, поэтому здесь нумерация уместна. */
const steps = [
  {
    title: "Предварительная оценка",
    text: "Свяжитесь с нами, укажите модель и опишите неисправность. По возможности приложите фото. Сориентируем по стоимости и согласуем время визита.",
  },
  {
    title: "Диагностика и цена",
    text: "Проверяем электрику и ходовую, находим причину. Называем цену и срок до начала работ.",
  },
  {
    title: "Ремонт и выдача",
    text: "Чиним после вашего согласия. Когда всё готово, звоним, и вы забираете электровелосипед.",
  },
];

export default function RepairPage() {
  return (
    <div className="pt-24 lg:pt-28">
      <ServiceIntro
        id="repair-title"
        title="Мастерская"
        lead="Диагностика и ремонт электровелосипедов и электромопедов"
        image="/photos/hero/workshop.webp"
        mobileImage="/photos/hero/workshop-mobile.webp"
      />

      <section id="repair-work" aria-label="Ремонтные работы" className="pt-8 lg:pt-12">
        <Container className="flex flex-col gap-12 pb-16 lg:gap-16 lg:pb-24">
          <div className="space-y-4">
            <SectionHeading as="h2" title="Цены на ремонт" />
            <p className="text-silver">
              Минимальная стоимость работ — <strong className="text-chalk">{formatPrice(repairMinimum)}</strong>.
              Для работ с ценой «от» итоговая сумма зависит от неисправности. Стоимость и срок согласуем после диагностики, до начала работ.
            </p>
          </div>
          {repairGroups.map((group, index) => {
            const headingId = `remont-gruppa-${index + 1}`;
            const block = (
              <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16">
                {/* По смыслу это h2, а размер берём поменьше: длинные названия групп не помещаются в колонку. */}
                <h2 id={headingId} className="h3 lg:pt-3">
                  {group.title}
                </h2>
                <RepairTable group={group} />
              </div>
            );
            // Первая группа видна сразу после загрузки, поэтому появляется без анимации.
            return index === 0 ? (
              <div key={group.title}>{block}</div>
            ) : (
              <Reveal key={group.title}>{block}</Reveal>
            );
          })}

        </Container>
      </section>

      <section aria-labelledby="kak-prohodit-title">
        <Container className="flex flex-col gap-10 py-16 lg:gap-14 lg:py-24">
          <Reveal>
            <SectionHeading id="kak-prohodit-title" title="Как проходит ремонт" />
          </Reveal>
          <Reveal delay={0.08}>
            <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2 border-t border-graphite-700 pt-6 md:grid-cols-1 md:gap-y-4"
                >
                  <span aria-hidden="true" className="nums font-display text-2xl font-semibold text-copper">
                    {index + 1}
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="h3">{step.title}</h3>
                    <p className="max-w-[44ch] text-silver">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="repair-shop-title">
        <Container className="flex flex-col items-start gap-5 pb-16 lg:pb-24">
          <SectionHeading id="repair-shop-title" title="Мастерская «Ю-Вело»" />
          <ul className="grid w-full max-w-3xl gap-3 sm:grid-cols-2">
            {locations.map(({ address }) => (
              <li key={address} className="rounded-xl border border-graphite-700 bg-graphite-800 p-4 font-medium text-chalk">
                {address}
              </li>
            ))}
          </ul>
          <p className="max-w-[65ch] text-silver">
            Обслуживаем Wenbox, Liming, Long, Truck, Mingto, Minako, Kugoo и технику других марок,
            включая премиум-класс. Работаем по договору с частными клиентами, компаниями и ИП.
          </p>
          <ContactButton />
        </Container>
      </section>
    </div>
  );
}
