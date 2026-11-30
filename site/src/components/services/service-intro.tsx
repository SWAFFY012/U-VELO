import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import styles from "./service-intro.module.css";

export function ServiceIntro({
  id,
  title,
  lead,
  image,
  action,
}: {
  id: string;
  title: string;
  lead?: string;
  image: string;
  action: { href: string; label: string };
}) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={styles.heroImage}>
        <Image src={image} alt="" fill preload sizes="100vw" />
      </div>
      <Container className={styles.intro}>
        <h1 id={id}>{title}</h1>
        {lead && <p>{lead}</p>}
        <ButtonLink href={action.href}>
          {action.label} <span aria-hidden="true">↓</span>
        </ButtonLink>
      </Container>
    </section>
  );
}
