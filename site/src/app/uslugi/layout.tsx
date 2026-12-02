import { ServiceTabs } from "@/components/services/service-tabs";

/** Общий каркас страниц «Аренда» и «Выкуп»: вкладки и содержимое под ними. */
export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ServiceTabs />
      {children}
    </>
  );
}
