import type { Metadata } from "next";
import { ServiceIntro } from "@/components/services/service-intro";
import { BikeGallery } from "@/components/services/bike-gallery";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { buyoutBikes } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import styles from "./buyout.module.css";

export const metadata: Metadata = {
  title: "Выкуп электровелосипедов",
  description: "Аренда с выкупом электровелосипедов Wenbox U2 Pro, Strong 350Z и Wenbox U7 в Санкт-Петербурге. Wenbox U2 Pro с двумя аккумуляторами — 8 050 ₽ в неделю. От 4 900 ₽ в неделю на 26 недель.",
  alternates: { canonical: "/uslugi/pokupka" },
};

const models = [...buyoutBikes].sort((a, b) => Number(Boolean(b.buyout)) - Number(Boolean(a.buyout)));

export default function BuyPage() {
  return (
    <>
      <ServiceIntro
        id="buyout-title"
        title="Аренда с выкупом"
        lead="Электровелосипеды для курьеров"
        image="/photos/hero/buyout-transaction.webp"
        mobileImage="/photos/hero/buy-mobile.webp"
        action={{ href: "#buyout-models", label: "Смотреть модели" }}
      />

      <Container className="pb-16 lg:pb-24">
        <div className={styles.schedule} aria-label="График выкупа">
          <span>Первый платёж при оформлении</span>
          <span>26 еженедельных платежей</span>
          <span>Затем велосипед ваш</span>
        </div>

        <section id="buyout-models" className={styles.models} aria-label="Модели для выкупа">
          {models.map((bike) => {
            const offer = bike.buyout;
            const packages = offer ? [
              { week: offer.week, batteryLabel: offer.batteryLabel ?? "Без аккумулятора", rangeKm: offer.rangeKm, requirements: offer.requirements, noDeposit: false },
              ...(bike.additionalBuyouts ?? []),
            ] : [];
            return (
              <article key={bike.slug} className={styles.model} aria-labelledby={bike.slug}>
                <BikeGallery className={styles.gallery} photos={bike.photos} />
                <Reveal className={styles.offer} delay={0.08}>
                  <h2 id={bike.slug} className="h3">{bike.name}</h2>
                  {offer ? (
                    <ul className={styles.packages}>
                      {packages.map((item) => (
                        <li key={item.batteryLabel}>
                          <details>
                            <summary>
                              <span>{item.batteryLabel}</span>
                              <span className="grid gap-1 text-right">
                                <strong className="text-xl">{formatPrice(item.week * offer.weeks)}</strong>
                                <small>{formatPrice(item.week)} × {offer.weeks} недель</small>
                              </span>
                            </summary>
                            <div className={styles.terms}>
                              {item.rangeKm && <p>Заявленный запас хода до {item.rangeKm} км</p>}
                              {item.noDeposit && <p>Без залога</p>}
                              {!!item.requirements?.length && <ul>{item.requirements.map((text) => <li key={text}>{text}</li>)}</ul>}
                            </div>
                          </details>
                        </li>
                      ))}
                    </ul>
                  ) : <p className="text-silver">Тариф и комплектация по запросу</p>}
                  <ButtonLink href="/kontakty" variant="secondary">Уточнить наличие</ButtonLink>
                </Reveal>
              </article>
            );
          })}
        </section>
      </Container>
    </>
  );
}
