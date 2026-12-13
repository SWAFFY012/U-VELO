import type { Metadata } from "next";
import { ServiceIntro } from "@/components/services/service-intro";
import { BikeCatalog } from "@/components/services/bike-catalog";
import { Container } from "@/components/ui/container";
import styles from "./buyout.module.css";

export const metadata: Metadata = {
  title: "Выкуп электровелосипедов",
  description: "Аренда с выкупом электровелосипедов Wenbox U2 Pro, Strong 350Z и Wenbox U7 в Санкт-Петербурге. Wenbox U2 Pro с двумя аккумуляторами — 8 050 ₽ в неделю. От 4 900 ₽ в неделю на 26 недель.",
  alternates: { canonical: "/uslugi/pokupka" },
};

export default function BuyPage() {
  return (
    <>
      <ServiceIntro
        id="buyout-title"
        title="Аренда с выкупом"
        image="/photos/hero/buyout-transaction.webp"
        mobileImage="/photos/hero/buy-mobile.webp"
      />

      <Container>
        <div className={styles.schedule} aria-label="График выкупа">
          <span>Первый платёж при оформлении</span>
          <span>26 еженедельных платежей</span>
          <span>Затем велосипед ваш</span>
        </div>
      </Container>

      <div id="buyout-models" className="pb-16 lg:pb-24">
        <BikeCatalog mode="buy" label="Модели для выкупа" />
      </div>
    </>
  );
}
