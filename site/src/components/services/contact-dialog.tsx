"use client";

import { Phone, Send, MessageCircle } from "lucide-react";
import { useId, type ReactNode, type Ref } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

const contact = "booking-contact min-h-14 whitespace-normal px-3 text-center font-bold";

export function ContactDialog({ dialogRef, title, compact, children }: {
  dialogRef: Ref<HTMLDialogElement>;
  title: string;
  compact?: boolean;
  children: ReactNode;
}) {
  const titleId = useId();

  return (
    <dialog
      data-lenis-prevent
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={cn("fixed inset-0 m-auto max-h-[85dvh] overflow-y-auto rounded-3xl border border-copper/50 bg-[#432b1f] p-6 pt-0 text-chalk backdrop:bg-black/75 backdrop:backdrop-blur-sm motion-safe:open:animate-[catalog-in_.24s_ease-out]", compact ? "w-[min(32rem,calc(100%-1.5rem))]" : "w-[min(62rem,calc(100%-1.5rem))]")}
      aria-labelledby={titleId}
    >
      <div className="sticky top-0 z-10 -mx-6 mb-4 flex items-center justify-between gap-3 border-b border-copper/25 bg-[#432b1f] px-6 py-4">
        <h2 id={titleId} className="text-lg font-bold">{title}</h2>
        <form method="dialog"><Button variant="secondary" type="submit">Закрыть</Button></form>
      </div>
      {children}
    </dialog>
  );
}

export function ContactActions({ message }: { message?: string }) {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";

  return (
    <>
      <ButtonLink variant="flat" className={contact + " col-span-full"} href={site.phoneHref}><Phone aria-hidden size={21} />{message ? "Позвонить" : site.phone}</ButtonLink>
      <ButtonLink variant="flat" className={contact} href={`${site.telegram}${query}`}><Send aria-hidden size={21} />Написать в Telegram</ButtonLink>
      <ButtonLink variant="flat" className={contact} href={`${site.whatsapp}${query}`}><MessageCircle aria-hidden size={21} />Написать в WhatsApp</ButtonLink>
    </>
  );
}
