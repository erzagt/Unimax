"use client";

import { useEffect } from "react";

/** На узком экране вкладки прокручиваются: показываем активную. */
export function ActiveTabIntoView({ navId }: { navId: string }) {
  useEffect(() => {
    const nav = document.getElementById(navId);
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }, [navId]);
  return null;
}
