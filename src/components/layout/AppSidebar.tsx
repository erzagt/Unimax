"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CalendarDays,
  Dumbbell,
  ChevronsLeft,
  ChevronsRight,
  ClipboardList,
  FileText,
  Flag,
  GraduationCap,
  HelpCircle,
  House,
  Inbox,
  KeyRound,
  Layers,
  Library,
  Lock,
  LogOut,
  Menu,
  PenLine,
  ScrollText,
  ShieldCheck,
  Timer,
  NotebookPen,
  Users,
  Boxes,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { SIDEBAR_KEY, ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";
import { Tour } from "./Tour";
import { TOUR_HELP_LABEL, TOURS, tourStorageKey, type TourId } from "./tours";

/** Пункт меню. Иконка — по id (компоненты иконок нельзя передать с сервера в клиент). */
export type SidebarItem = { id: string; label: string; href: string; locked?: boolean };

const ICONS: Record<string, LucideIcon> = {
  // админка
  leads: Inbox,
  users: Users,
  groups: Boxes,
  payments: Wallet,
  school: GraduationCap,
  bank: Library,
  log: ScrollText,
  // кабинет ученика
  home: House,
  course: BookOpen,
  practice: Dumbbell,
  vocab: Layers,
  schedule: CalendarDays,
  homework: ClipboardList,
  tests: Timer,
  errors: NotebookPen,
  essays: PenLine,
  deadlines: Flag,
  // переходы между кабинетом и админкой
  admin: ShieldCheck,
  cabinet: FileText,
};

type Props = {
  items: SidebarItem[];
  active: string;
  email?: string;
  /** Подпись рядом с логотипом («Админка», «Наставник»), необязательно. */
  roleLabel?: string;
  /** Подпись меню для скринридеров. */
  label: string;
  /** Ознакомительный тур (показывается при первом входе и по кнопке внизу меню). */
  tour?: TourId;
};

/**
 * Навигация админки и кабинета. На широком экране — сайдбар слева, сворачивается до иконок
 * (атрибут <html data-sidebar="collapsed"> + localStorage). На узком — кнопка «Меню»
 * и выезжающая панель. Анимации отключаются при prefers-reduced-motion.
 */
export function AppSidebar(props: Props) {
  const [open, setOpen] = useState(false);
  const [touring, setTouring] = useState(false);
  const drawerByTour = useRef(false);

  const startTour = useCallback(() => {
    // На узком экране пункты меню спрятаны в панели — открываем её на время тура
    if (window.innerWidth < 1024) {
      drawerByTour.current = true;
      setOpen(true);
    }
    setTouring(true);
  }, []);

  const endTour = useCallback(() => {
    setTouring(false);
    if (props.tour) {
      try {
        localStorage.setItem(tourStorageKey(props.tour), "done");
      } catch {
        // приватный режим — тур просто покажется ещё раз
      }
    }
    if (drawerByTour.current) {
      drawerByTour.current = false;
      setOpen(false);
    }
  }, [props.tour]);

  // Первый вход: тур запускается сам (один раз на устройство)
  useEffect(() => {
    if (!props.tour || props.items.length === 0) return;
    let seen = true;
    try {
      seen = localStorage.getItem(tourStorageKey(props.tour)) === "done";
    } catch {
      seen = true;
    }
    if (seen) return;
    const t = window.setTimeout(startTour, 700);
    return () => window.clearTimeout(t);
  }, [props.tour, props.items.length, startTour]);

  const ids = new Set(props.items.map((t) => t.id));
  const steps = props.tour
    ? TOURS[props.tour].filter((s) => !s.target || ids.has(s.target) || (s.target === "password" && props.email))
    : [];
  const onHelp = props.tour ? startTour : undefined;
  const helpLabel = props.tour ? TOUR_HELP_LABEL[props.tour] : "";
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  // Закрыть панель при переходе на другую страницу
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- реакция на смену адреса, а не на рендер
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const opener = openerRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  return (
    <>
      {/* Узкий экран: верхняя полоса с кнопкой меню */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-line bg-canvas/90 px-4 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <Logo />
          {props.roleLabel && <Badge tone="outline">{props.roleLabel}</Badge>}
        </div>
        <button
          ref={openerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="admin-drawer"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <Menu aria-hidden="true" className="size-5" />
          <span className="sr-only">Открыть меню</span>
        </button>
      </div>

      {/* Узкий экран: выезжающая панель */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-ink/40 transition-opacity duration-300 motion-reduce:transition-none lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <div
        id="admin-drawer"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={props.label}
        inert={!open}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line bg-canvas shadow-soft transition-transform duration-300 ease-out motion-reduce:transition-none lg:hidden",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center justify-between gap-3 border-b border-line px-4">
          <div className="flex items-center gap-3">
            <Logo />
            {props.roleLabel && <Badge tone="outline">{props.roleLabel}</Badge>}
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-line/60 focus-visible:outline-2 focus-visible:outline-ink"
          >
            <X aria-hidden="true" className="size-5" />
            <span className="sr-only">Закрыть меню</span>
          </button>
        </div>
        <SidebarBody {...props} compact={false} onHelp={onHelp} helpLabel={helpLabel} />
      </div>

      {/* Широкий экран: постоянный сайдбар */}
      <aside
        aria-label={props.label}
        className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-canvas transition-[width] duration-300 ease-out motion-reduce:transition-none lg:flex sidebar-collapsed:w-18"
      >
        <div className="flex h-16 items-center gap-3 overflow-hidden px-5 sidebar-collapsed:justify-center sidebar-collapsed:px-0">
          <span className="sidebar-collapsed:hidden">
            <Logo />
          </span>
          {props.roleLabel && (
            <Badge tone="outline" className="sidebar-collapsed:hidden">
              {props.roleLabel}
            </Badge>
          )}
          <Link
            href={props.items[0]?.href ?? "/admin"}
            className="hidden size-10 items-center justify-center rounded-full bg-ink font-serif text-lg text-canvas sidebar-collapsed:inline-flex"
            title="UniMax"
          >
            U<span className="sr-only">niMax — в начало</span>
          </Link>
        </div>
        <SidebarBody {...props} compact onHelp={onHelp} helpLabel={helpLabel} />
      </aside>

      {touring && steps.length > 0 && <Tour steps={steps} onClose={endTour} />}
    </>
  );
}

function SidebarBody({
  items,
  active,
  email,
  compact,
  onHelp,
  helpLabel,
}: Props & { compact: boolean; onHelp?: () => void; helpLabel: string }) {
  // На широком экране в свёрнутом виде подписи прячутся (остаются для скринридеров), иконки — с подсказкой title
  const label = compact ? "sidebar-collapsed:sr-only" : "";
  const row = cn(
    "flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
    compact && "sidebar-collapsed:justify-center sidebar-collapsed:px-0",
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <nav aria-label="Разделы" className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="grid gap-1">
          {items.map((t) => {
            const Icon = ICONS[t.id] ?? Inbox;
            const current = t.id === active;
            return (
              <li key={t.id}>
                <Link
                  href={t.href}
                  data-tour={t.id}
                  aria-current={current ? "page" : undefined}
                  title={compact ? t.label : undefined}
                  className={cn(row, current ? "bg-ink text-canvas" : "text-ink hover:bg-line/50")}
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0" />
                  <span className={cn("min-w-0 flex-1 truncate", label)}>{t.label}</span>
                  {t.locked && (
                    <Lock aria-label="закрыто" className={cn("size-3.5 shrink-0 opacity-60", compact && "sidebar-collapsed:hidden")} />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="grid gap-1 border-t border-line px-3 py-4">
        <div className={cn("flex items-center gap-3 px-4 pb-2", compact && "sidebar-collapsed:justify-center sidebar-collapsed:px-0")}>
          <ThemeToggle />
          <span className={cn("text-sm text-muted", label)}>Тема</span>
        </div>
        {onHelp && (
          <button type="button" onClick={onHelp} title={compact ? helpLabel : undefined} className={cn(row, "w-full text-ink hover:bg-line/50")}>
            <HelpCircle aria-hidden="true" className="size-5 shrink-0" />
            <span className={label}>{helpLabel}</span>
          </button>
        )}
        {email && (
          <>
            <Link
              href="/account/password"
              data-tour="password"
              title={compact ? "Пароль для входа" : undefined}
              className={cn(row, "text-ink hover:bg-line/50")}
            >
              <KeyRound aria-hidden="true" className="size-5 shrink-0" />
              <span className={label}>Пароль для входа</span>
            </Link>
            <form action="/auth/signout" method="post">
              <button type="submit" title={compact ? "Выйти" : undefined} className={cn(row, "w-full text-ink hover:bg-line/50")}>
                <LogOut aria-hidden="true" className="size-5 shrink-0" />
                <span className={label}>Выйти</span>
              </button>
            </form>
            <p className={cn("truncate px-4 pt-1 text-xs text-muted", compact && "sidebar-collapsed:hidden")} title={email}>
              {email}
            </p>
          </>
        )}
        {compact && <CollapseToggle />}
      </div>
    </div>
  );
}

/** Свернуть / развернуть сайдбар. Состояние — атрибут на <html>, как у темы, поэтому без лишних перерисовок. */
function CollapseToggle() {
  function toggle() {
    const root = document.documentElement;
    const collapsed = root.dataset.sidebar !== "collapsed";
    if (collapsed) root.dataset.sidebar = "collapsed";
    else delete root.dataset.sidebar;
    try {
      localStorage.setItem(SIDEBAR_KEY, collapsed ? "collapsed" : "open");
    } catch {
      // приватный режим — выбор просто не запомнится
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      className="mt-2 flex items-center gap-3 rounded-full px-4 py-2.5 text-sm text-muted transition-colors hover:bg-line/50 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sidebar-collapsed:justify-center sidebar-collapsed:px-0"
    >
      <ChevronsLeft aria-hidden="true" className="size-5 shrink-0 sidebar-collapsed:hidden" />
      <ChevronsRight aria-hidden="true" className="hidden size-5 shrink-0 sidebar-collapsed:block" />
      <span className="sidebar-collapsed:hidden">Свернуть меню</span>
      <span className="sr-only hidden sidebar-collapsed:inline">Развернуть меню</span>
    </button>
  );
}
