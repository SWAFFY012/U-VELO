import { ButtonLink } from "@/components/ui/button";
import { bikePackages, type Bike } from "@/data/bikes";
import { formatPrice } from "@/lib/format";
import { BikeGallery } from "./bike-gallery";
import { ContactButton } from "./contact-button";
import styles from "./bike-row.module.css";

export type CatalogMode = "rent" | "buy";

function BuyoutPrices({ bike }: { bike: Bike }) {
  const offer = bike.buyout;
  if (!offer) return null;

  const packages = [
    { ...offer, batteryLabel: offer.batteryLabel ?? "Без аккумулятора" },
    ...(bike.additionalBuyouts ?? []),
  ];

  return (
    <div className="grid gap-3">
      <p className="text-sm font-semibold text-silver">График платежей</p>
      <ul className="divide-y divide-graphite-700 border-y border-graphite-700">
        {packages.map((item) => (
          <li key={item.batteryLabel} className="space-y-1.5 py-3">
            <p className="font-semibold text-chalk">{item.batteryLabel}</p>
            {item.rangeKm && <p className="text-sm text-silver">Запас хода до {item.rangeKm} км</p>}
            <p className="nums font-display text-4xl font-bold tracking-tight text-copper sm:text-5xl">
              {formatPrice(item.week)} <span className="inline-block text-2xl">× {offer.weeks} недель</span>
            </p>
            {(item.noDeposit || !!item.requirements?.length) && (
              <details className={styles.terms}>
                <summary className="cursor-pointer text-sm text-silver transition-colors hover:text-copper">Условия выкупа</summary>
                <div className="mt-2 space-y-1 text-sm text-silver">
                  {item.noDeposit && <p>Без залога</p>}
                  {!!item.requirements?.length && (
                    <ul className="list-disc space-y-1 pl-5">
                      {item.requirements.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                  )}
                </div>
              </details>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Общая карточка аренды и выкупа с фотографиями и подтверждёнными тарифами. */
export function BikeRow({ bike, mode, eager }: { bike: Bike; mode: CatalogMode; eager?: boolean }) {
  const headingId = `model-${bike.slug}`;
  const { rangeKm, maxSpeedKmh } = bike.specs;
  const showModelRange = rangeKm !== null && (mode === "rent" || !bike.buyout?.rangeKm);
  const rentPackages = bikePackages(bike, "rent");

  return (
    <article
      aria-labelledby={headingId}
      className="grid items-start gap-8 rounded-[4px] border border-graphite-700 p-4 sm:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12 lg:p-10 xl:gap-16"
    >
      <BikeGallery className={mode === "buy" ? styles.gallery : undefined} photos={bike.photos} eager={eager} />

      <div className="flex min-w-0 flex-col gap-5">
        <div className="space-y-2">
          <h2 id={headingId} className="font-display text-[clamp(2rem,1.3rem+2.6vw,3.5rem)] leading-[1.06] font-bold tracking-tight text-copper">
            {bike.name}
          </h2>
          <p className="max-w-[46ch] text-lg leading-snug font-medium text-chalk sm:text-xl">{bike.summary}</p>
        </div>

        {(maxSpeedKmh !== null || showModelRange) && (
          <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-silver">
            {showModelRange && (
              <div>
                <dt>Запас хода модели</dt>
                <dd className="font-semibold text-chalk">до {rangeKm} км</dd>
              </div>
            )}
            {maxSpeedKmh !== null && (
              <div>
                <dt>Максимальная скорость</dt>
                <dd className="font-semibold text-chalk">до {maxSpeedKmh} км/ч</dd>
              </div>
            )}
          </dl>
        )}

        {mode === "buy" ? <BuyoutPrices bike={bike} /> : (
          <div className="grid gap-3">
            <ul className="divide-y divide-graphite-700 border-y border-graphite-700">
              {(bike.rent.weeklyPackages ?? rentPackages.map(p => ({ ...p, day: null, twoWeeks: null, month: null }))).map((item) => (
                <li key={item.batteryLabel} className="grid gap-1.5 py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span className="font-semibold text-chalk">{item.batteryLabel}</span>
                    {item.week != null && <strong className="nums whitespace-nowrap text-copper">{formatPrice(item.week)} / 7 дн.</strong>}
                  </div>
                  {item.day != null && (
                    <p className="nums text-sm text-silver">
                      14 дн.: {formatPrice(item.twoWeeks)} · 30 дн.: {formatPrice(item.month)} · далее {formatPrice(item.day)}/день
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-sm text-silver">Оплата с 1-й недели, после первой недели — можно по дням. Оформление 10 минут.</p>
          </div>
        )}

        <div className="flex flex-col flex-wrap gap-3 sm:flex-row">
          <ContactButton />
          <ButtonLink variant="secondary" size="lg" href={`/catalog/${bike.slug}/`}>Подробнее</ButtonLink>
        </div>
      </div>
    </article>
  );
}
