-- =====================================================================
-- UniMax · Заявки на буткэмп: Telegram, страна, согласия
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- =====================================================================

-- Контакт теперь — телефон ИЛИ Telegram (хотя бы одно)
alter table public.leads alter column phone drop not null;

alter table public.leads
  add column if not exists telegram   text,
  add column if not exists country    text,
  add column if not exists pd_consent_at timestamptz;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'leads_telegram_check') then
    alter table public.leads
      add constraint leads_telegram_check check (telegram is null or telegram ~ '^[A-Za-z0-9_]{5,32}$');
  end if;
  if not exists (select 1 from pg_constraint where conname = 'leads_country_check') then
    alter table public.leads
      add constraint leads_country_check check (country is null or country in ('usa', 'asia', 'europe', 'unknown'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'leads_contact_check') then
    alter table public.leads
      add constraint leads_contact_check check (phone is not null or telegram is not null);
  end if;
end $$;
