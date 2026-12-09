"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/** Ключ в localStorage; то же имя читает скрипт в <head> (THEME_SCRIPT). */
export const THEME_KEY = "unimax:theme";

/**
 * Ставит тему до первой отрисовки, чтобы не было вспышки светлой страницы.
 * По умолчанию — светлая (фирменный вид); выбор пользователя хранится в localStorage.
 */
/** Свёрнутый сайдбар админки (тот же скрипт ставит атрибут до отрисовки, чтобы не было прыжка). */
export const SIDEBAR_KEY = "unimax:sidebar";

export const THEME_SCRIPT = `(function(){try{var d=document.documentElement,t=localStorage.getItem("${THEME_KEY}");if(t==="dark"){d.dataset.theme="dark";}if(localStorage.getItem("${SIDEBAR_KEY}")==="collapsed"){d.dataset.sidebar="collapsed";}}catch(e){}})();`;

/**
 * Кнопка «светлая / тёмная тема». Иконка выбирается через CSS (dark:),
 * поэтому серверная и клиентская разметка совпадают.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (next === "dark") root.dataset.theme = "dark";
    else delete root.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // приватный режим — тема просто не запомнится
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        className,
      )}
    >
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
      <Sun aria-hidden="true" className="hidden size-4 dark:block" />
      <span className="sr-only dark:hidden">Включить тёмную тему</span>
      <span className="sr-only hidden dark:inline">Включить светлую тему</span>
    </button>
  );
}
