import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import styles from "./service-intro.module.css";

export function ServiceIntro({
  id,
  title,
  lead,
  image,
  mobileImage,
}: {
  id: string;
  title: ReactNode;
  lead?: string;
  image: string;
  mobileImage: string;
}) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={styles.heroImage}>
        <picture>
          <source media="(max-width: 640px)" srcSet={mobileImage} />
          <Image src={image} alt="" fill fetchPriority="high" sizes="100vw" />
        </picture>
      </div>
      <Container className={styles.intro}>
        <h1 id={id}>{title}</h1>
        {lead && <p>{lead}</p>}
      </Container>
    </section>
  );
}
