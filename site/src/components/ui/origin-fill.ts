import type { PointerEvent } from "react";

export function setFillOrigin(event: PointerEvent<HTMLElement>) {
  const target = event.currentTarget;
  const bounds = target.getBoundingClientRect();
  target.style.setProperty("--fill-x", `${event.clientX - bounds.left}px`);
  target.style.setProperty("--fill-y", `${event.clientY - bounds.top}px`);
}
