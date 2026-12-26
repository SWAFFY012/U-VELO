"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ContactActions, ContactDialog } from "./contact-dialog";

export function ContactButton({ className, size = "lg" }: { className?: string; size?: "md" | "lg" } = {}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <Button size={size} className={className} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Связаться с нами</Button>
      <ContactDialog dialogRef={dialog} title="Связаться с нами" compact>
        <div className="grid gap-3 min-[460px]:grid-cols-2">
          <ContactActions />
        </div>
      </ContactDialog>
    </>
  );
}
