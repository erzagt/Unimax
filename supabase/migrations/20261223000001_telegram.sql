-- Напоминания в Telegram: привязка чата к аккаунту и журнал отправленных напоминаний.
-- Привязка: ученик в кабинете получает одноразовый код → открывает бота по ссылке t.me/<бот>?start=<код>
-- → вебхук /api/telegram/webhook сохраняет chat_id. Пишет только сервер (service role).

create table if not exists public.telegram_links (
  user_id         uuid primary key references public.profiles(id) on delete cascade,
  chat_id         bigint unique,
  link_code       text unique check (link_code is null or char_length(link_code) between 16 and 64),
  code_expires_at timestamptz,
  linked_at       timestamptz,
  updated_at      timestamptz not null default now()
);

-- Что уже отправлено: одно напоминание на ученика, вид и объект (урок, задание, день).
create table if not exists public.telegram_sent (
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind    text not null check (kind in ('digest', 'lesson', 'homework')),
  ref     text not null check (char_length(ref) between 1 and 80),
  sent_at timestamptz not null default now(),
  primary key (user_id, kind, ref)
);

alter table public.telegram_links enable row level security;
alter table public.telegram_sent enable row level security;

-- Ученик видит, подключён ли его Telegram; персонал — всё.
drop policy if exists "telegram_links: свои или персонал" on public.telegram_links;
create policy "telegram_links: свои или персонал" on public.telegram_links
  for select to authenticated using (user_id = auth.uid() or public.is_staff());

drop policy if exists "telegram_sent: персонал" on public.telegram_sent;
create policy "telegram_sent: персонал" on public.telegram_sent
  for select to authenticated using (public.is_staff());

revoke all on public.telegram_links, public.telegram_sent from anon, authenticated;
grant select on public.telegram_links, public.telegram_sent to authenticated;
grant all on public.telegram_links, public.telegram_sent to service_role;
