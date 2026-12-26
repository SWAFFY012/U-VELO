import Image from "next/image";
import { Clock, HandCoins, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { LedLine } from "@/components/ui/led-line";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { MarqueeGallery } from "@/components/ui/marquee-gallery";
import { Accordion } from "@/components/ui/accordion";
import { bikes, bikeSpecRows } from "@/data/bikes";
import { faq } from "@/data/faq";
import { galleryPhotos, galleryVideos } from "@/data/gallery";
import { formatPrice } from "@/lib/format";

const sectionClass = "py-8 lg:py-14";

const advantages: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Clock, title: "Оформление за 10 минут", text: "Нужен паспорт РФ с любой пропиской. Выдача с 18 лет, либо с 17 лет с родителями." },
  {
    icon: ShieldCheck,
    title: "Замена АКБ и поддержка",
    text: "Можно заменить разряженный аккумулятор на заряженный с переоформлением договора.",
  },
  { icon: HandCoins, title: "Гибкая оплата и выкуп", text: "После 1-й недели — оплата по дням. При оплате месяца возможна доставка после подписания договора." },
  { icon: Wrench, title: "Две полноценные точки", text: "Пр. Ветеранов, 202 и ул. Маршала Казакова, 29к2 — выдача, замена и ремонт в обеих." },
];

export function Advantages() {
  return (
    <section aria-labelledby="advantages-title" className={sectionClass}>
      <Container>
        <SectionHeading id="advantages-title" title="Почему берут у нас" />
        <ul className="feature-stack mt-10">
          {advantages.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="feature-card">
              <span className="feature-mark" aria-hidden="true">
                <Icon className="feature-icon" />
                <span className="stack-number">{String(i + 1).padStart(2, "0")}</span>
              </span>
              <div>
                <h3 className="feature-title">{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Models() {
  return (
    <section aria-labelledby="models-title" className="pt-8 lg:pt-14">
      <Container>
        <SectionHeading id="models-title" title="Модели в парке" />
        <div className="flex flex-col">
          {bikes.filter((bike) => bike.photos.length > 0).map((bike, i) => {
            const photo = bike.photos[0];
            const specs = bikeSpecRows(bike).slice(0, 3);
            return (
              <Reveal key={bike.slug}>
                <article className="grid grid-cols-1 items-center gap-7 border-b border-graphite-700 py-8 lg:grid-cols-2 lg:gap-16 lg:py-14">
                  <div className={"rounded-xl overflow-hidden bg-graphite-800 " + (i % 2 === 1 ? "lg:order-2" : "")}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1320px) 620px, (min-width: 1024px) 46vw, 100vw"
                      className="aspect-[4/3] w-full object-cover lg:aspect-[5/4]"
                    />
                  </div>
                  <div className="flex min-w-0 flex-col gap-5">
                    <h3 className="font-display text-[2rem] leading-none font-bold tracking-[-0.035em] sm:text-5xl lg:text-6xl">
                      {bike.name}
                    </h3>
                    <p className="max-w-[46ch] text-lg text-silver lg:text-xl">{bike.summary}</p>
                    <dl className="grid grid-cols-3 border-y border-graphite-700 py-5">
                      {specs.map((s, k) => (
                        <div
                          key={s.label}
                          className={"flex min-w-0 flex-col gap-1 pr-2 " + (k > 0 ? "border-l border-graphite-700 pl-3 sm:pl-5" : "")}
                        >
                          <dt className="text-sm text-ash">{s.label}</dt>
                          <dd className="nums font-display text-base font-medium sm:text-xl lg:text-2xl">{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {(bike.rent.week !== null || bike.buyout) && <p className="nums font-display text-2xl font-semibold tracking-[-0.02em] text-amber lg:text-3xl">
                      {bike.rent.week !== null
                        ? `${bike.rent.weeklyPackages ? "от " : ""}${formatPrice(bike.rent.week)} / 7 дней`
                        : bike.buyout
                          ? `${bike.additionalBuyouts?.length ? "от " : ""}${formatPrice(bike.buyout.week)} × ${bike.buyout.weeks} недель`
                          : null}
                    </p>}
                    <div>
                      <ButtonLink href={bike.rent.offered ? "/uslugi/arenda" : bike.buyout ? "/uslugi/pokupka" : "/kontakty"} variant="secondary" size="lg" className="w-full sm:w-auto">
                        {bike.rent.offered ? "Условия аренды" : bike.buyout ? "Условия выкупа" : "Уточнить условия"}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const steps = [
  "Связываетесь с нами",
  "Приезжаете с паспортом",
  "Согласуем срок и комплектацию, подписываем договор",
  "Уезжаете на заряженном электровелосипеде",
];

export function Steps() {
  return (
    <section aria-labelledby="steps-title" className={sectionClass}>
      <Container>
        <SectionHeading id="steps-title" title="Как взять в аренду" />
        <ol className="steps-stack mt-10">
          {steps.map((text, i) => (
            <li key={text}>
              <span aria-hidden="true" className="stack-number">{String(i + 1).padStart(2, "0")}</span>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className={sectionClass}>
      <Container>
        <SectionHeading id="gallery-title" title="Фото и видео" />
      </Container>
      <div className="mt-10 overflow-hidden lg:mt-14">
        <MarqueeGallery photos={galleryPhotos} />
      </div>
      <Container>
        {galleryVideos.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {galleryVideos.map((v) => (
              <video
                key={v.src}
                controls
                preload="none"
                poster={v.poster}
                aria-label={v.title}
                className="aspect-video w-full rounded-[4px] bg-graphite-800"
              >
                <source src={v.src} type="video/mp4" />
              </video>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}

export function Faq() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section aria-labelledby="faq-title" className="pt-8 pb-6 lg:pt-14 lg:pb-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="faq-title" title="Частые вопросы" />
        </div>
        <Reveal>
          <Accordion items={faq} />
        </Reveal>
      </Container>
    </section>
  );
}

export function LeadBand() {
  return (
    <section aria-labelledby="lead-band-title" className="pt-6 pb-16 lg:pt-8 lg:pb-24">
      <Container className="flex flex-col items-start gap-6">
        <LedLine />
        <h2 id="lead-band-title" className="lead-band-title">Связаться с нами</h2>
        <p className="lead">Поможем выбрать электровелосипед и ответим на вопросы об аренде, выкупе и ремонте.</p>
        <Reveal delay={0.07}>
          <ButtonLink href="/kontakty" size="lg">
            Готов газовать <span aria-hidden="true">💨</span>
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
