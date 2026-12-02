"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { PRELOADER_EXIT_S } from "@/components/preloader";
import { Container } from "@/components/ui/container";
import { LedLine } from "@/components/ui/led-line";

export interface HeroStat {
  value: string;
  label: string;
}

const ease = [0.23, 1, 0.32, 1] as const;

/** Первый экран: заголовок поднимается из маски, световая линия прочерчивается, фото проявляется. */
export function Hero({
  lead,
  stats,
  photo,
}: {
  lead: ReactNode;
  stats: HeroStat[];
  photo: { src: string; mobileSrc: string; alt: string; width: number; height: number };
}) {
  // Одинаковая разметка на сервере и в браузере; reduced-motion учитывает MotionConfig в layout.
  const still = false;
  // Содержимое первого экрана проявляется, когда шторка начинает подниматься.
  const [base] = useState(() =>
    typeof window !== "undefined" &&
    !("skipIntro" in document.documentElement.dataset) &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? Math.max(0, PRELOADER_EXIT_S - performance.now() / 1000)
      : 0,
  );

  return (
    <section aria-labelledby="home-title" className="home-hero overflow-hidden">
      <div className="hero-main relative pt-24 pb-14 sm:pt-28 lg:pt-40 lg:pb-24">
        <div className="hero-photo absolute inset-0">
          <motion.div
            initial={still ? false : { scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.9, delay: base + 0.15, ease }}
            className="relative h-full overflow-hidden bg-graphite-900"
          >
            <picture className="block size-full">
              <source media="(max-width: 640px)" srcSet={photo.mobileSrc} />
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(min-width: 1024px) 100vw"
                loading="eager"
                fetchPriority="high"
                className="size-full object-cover object-center"
              />
            </picture>
            <div
              aria-hidden="true"
              className="absolute inset-0 hidden bg-gradient-to-r from-graphite-900 via-graphite-900/30 to-transparent lg:block"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 hidden h-44 bg-gradient-to-b from-graphite-900/85 to-transparent lg:block"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-graphite-900/80 to-transparent"
            />
          </motion.div>
        </div>

        <Container className="hero-copy relative mt-8 lg:mt-0">
          <div className="flex flex-col gap-6 lg:py-12">
            <div>
              <motion.h1
                id="home-title"
                className="hero-title h1"
                initial={still ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: base, ease }}
              >
                На смену — на электротяге
              </motion.h1>
            </div>
            <motion.p
              className="hero-lead lead"
              initial={still ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: base + 0.35, ease }}
            >
              {lead}
            </motion.p>
          </div>
        </Container>
      </div>

      <Container className="hero-stats pb-5 lg:pb-10">
        <motion.div
          className="hero-stats-line origin-left"
          initial={still ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: base + 0.5, ease }}
        >
          <LedLine full />
        </motion.div>
        <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={
                "flex min-w-0 flex-col-reverse justify-end gap-1 border-graphite-700 py-5 lg:py-2 " +
                (i % 2 === 1 ? "border-l pl-5 " : "pr-5 ") +
                (i >= 2 ? "border-t lg:border-t-0 " : "") +
                (i > 0 ? "lg:border-l lg:pl-8 " : "") +
                (i === 2 ? "lg:pr-5 " : "")
              }
            >
              <dt className="text-sm text-ash">{s.label}</dt>
              <dd className="nums font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] whitespace-nowrap sm:text-2xl xl:text-3xl">
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
