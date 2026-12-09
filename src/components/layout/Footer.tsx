import Link from "next/link";
import { Mail, Phone, Video } from "lucide-react";
import { bootcamp } from "@content/bootcamp";
import { site } from "@content/site";
import { Button, Container } from "@/components/ui";
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from "@/components/icons";
import { Logo } from "./Logo";

const { contacts } = site;
const linkCls = "inline-flex items-center gap-3 hover:text-canvas";

export function Footer() {
  return (
    <footer className="px-gutter pb-gutter sm:px-4 sm:pb-4">
      <div className="rounded-panel bg-ink text-canvas">
        <Container className="py-14 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div className="max-w-sm">
              <Logo inverse />
              <p className="mt-5 text-[15px] leading-relaxed text-canvas/70">{site.description}</p>
              <Button
                href={contacts.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse"
                className="mt-8"
                iconLeft={<TelegramIcon className="size-5" />}
              >
                Написать в Telegram
              </Button>
            </div>

            <nav aria-label="Разделы сайта">
              <p className="text-xs font-medium tracking-[0.16em] text-canvas/60 uppercase">Разделы</p>
              <ul className="mt-5 flex flex-col gap-3">
                {site.nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[15px] text-canvas/85 hover:text-canvas">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/privacy" className="text-[15px] text-canvas/85 hover:text-canvas">
                    Политика конфиденциальности
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[15px] text-canvas/85 hover:text-canvas">
                    Условия участия
                  </Link>
                </li>
                <li>
                  <Link href="/auth/home" prefetch={false} className="text-sm text-canvas/60 hover:text-canvas">
                    Войти в кабинет
                  </Link>
                </li>
              </ul>
            </nav>

            <div>
              <p className="text-xs font-medium tracking-[0.16em] text-canvas/60 uppercase">Контакты</p>
              <ul className="mt-5 flex flex-col gap-4 text-[15px] text-canvas/85">
                <li>
                  <a href={contacts.telegramHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <TelegramIcon className="size-4" />
                    {contacts.telegramHandle}
                  </a>
                </li>
                <li>
                  <a href={contacts.whatsappHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    <WhatsAppIcon className="size-4" />
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={contacts.phoneHref} className={linkCls}>
                    <Phone aria-hidden="true" className="size-4" />
                    {contacts.phoneDisplay}
                  </a>
                </li>
                {contacts.instagramHref && contacts.instagramHandle && (
                  <li>
                    <a href={contacts.instagramHref} target="_blank" rel="noopener noreferrer" className={linkCls}>
                      <InstagramIcon className="size-4" />
                      {contacts.instagramHandle}
                    </a>
                  </li>
                )}
                {contacts.emailHref && contacts.email && (
                  <li>
                    <a href={contacts.emailHref} className={linkCls}>
                      <Mail aria-hidden="true" className="size-4" />
                      {contacts.email}
                    </a>
                  </li>
                )}
                <li className="flex items-start gap-3 text-canvas/70">
                  <Video aria-hidden="true" className="mt-1 size-4 shrink-0" />
                  <span>Онлайн · {bootcamp.online}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-canvas/15 pt-6 text-sm text-canvas/60 sm:flex-row sm:justify-between">
            <p>© {site.name}. Все права защищены.</p>
            <p>Не гарантируем поступление — даём систему подготовки.</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
