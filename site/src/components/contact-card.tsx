"use client";

import { X } from "lucide-react";
import { useId, useRef } from "react";
import { site } from "@/lib/site";
import { buttonClass } from "@/components/ui/button";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

export function ContactCard({ offer = false }: { offer?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useId();
  const open = () => dialog.current?.showModal();

  return (
    <>
      {offer ? (
        <button type="button" aria-haspopup="dialog" className={buttonClass("secondary", "md", "promo-action justify-self-start")} onClick={open}>
          Узнать условия
        </button>
      ) : <InteractiveHoverButton onClick={open}>Оставить заявку</InteractiveHoverButton>}
      <dialog ref={dialog} aria-labelledby={heading} className="contact-card" onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}>
        <div className="contact-card-content">
          <button type="button" className="contact-card-close" aria-label="Закрыть" onClick={() => dialog.current?.close()}><X size={20} /></button>
          <h2 className="h3" id={heading}>{offer ? "Акция «Приведи друга»" : "Оставить заявку"}</h2>
          <p>{offer ? "Свяжитесь с нами, чтобы узнать условия акции." : "Напишите или позвоните. Подберём модель и согласуем выдачу."}</p>
          <a className="font-bold" href={site.phoneHref}>{site.phone}</a>
          <div className="flex flex-wrap gap-2">
            <a href={site.telegram} className={buttonClass()}>Telegram</a>
            <a href={site.whatsapp} className={buttonClass("secondary")}>WhatsApp</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
