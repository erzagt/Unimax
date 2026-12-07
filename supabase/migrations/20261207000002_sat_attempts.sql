-- =====================================================================
-- UniMax · Попытки мини-пробника SAT
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Пишет только сервер (service role), читает только админ.
-- =====================================================================

create table if not exists public.sat_attempts (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  test_id      text not null check (char_length(test_id) <= 40),
  -- ответы ученика: {"rw1-01": "A", ...}
  answers      jsonb not null default '{}'::jsonb,
  correct      int not null check (correct >= 0),
  total        int not null check (total > 0 and correct <= total),
  score_low    int not null check (score_low between 200 and 800),
  score_high   int not null check (score_high between 200 and 800),
  -- сколько секунд ушло на тест (по данным браузера, справочно)
  duration_sec int check (duration_sec between 0 and 86400),
  -- заявка, оставленная, чтобы открыть разбор
  lead_id      uuid references public.leads (id) on delete set null,
  unlocked_at  timestamptz
);

create index if not exists sat_attempts_created_at_idx on public.sat_attempts (created_at desc);
create index if not exists sat_attempts_lead_id_idx on public.sat_attempts (lead_id);

alter table public.sat_attempts enable row level security;
revoke all on public.sat_attempts from anon, authenticated;
grant select on public.sat_attempts to authenticated;
grant all on public.sat_attempts to service_role;

drop policy if exists sat_attempts_admin_select on public.sat_attempts;
create policy sat_attempts_admin_select on public.sat_attempts
  for select to authenticated
  using ((select public.is_admin()));
