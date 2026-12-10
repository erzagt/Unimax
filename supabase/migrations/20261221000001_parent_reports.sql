-- Отчёты для родителей: страница /report/<token> без входа, только чтение.
-- Токен случайный (24 байта), ссылку можно отозвать (revoked_at). Данные отчёта — на дату создания.
-- Создаёт и отзывает наставник или админ через сервер (service role) — src/app/admin/school/reports/actions.ts.
-- Страница отчёта читает данные через service role по токену; анонимного доступа к таблице нет.

create table if not exists public.parent_reports (
  id             uuid primary key default gen_random_uuid(),
  student_id     uuid not null references public.profiles(id) on delete cascade,
  token          text not null unique check (char_length(token) between 24 and 64),
  stage          text not null check (stage in ('start', 'middle', 'end', 'other')),
  comment        text check (char_length(comment) <= 4000),
  created_by     uuid references public.profiles(id) on delete set null,
  created_at     timestamptz not null default now(),
  revoked_at     timestamptz,
  views          integer not null default 0,
  last_viewed_at timestamptz
);
create index if not exists parent_reports_student_idx on public.parent_reports (student_id, created_at desc);

alter table public.parent_reports enable row level security;

drop policy if exists "parent_reports: персонал" on public.parent_reports;
create policy "parent_reports: персонал" on public.parent_reports
  for select to authenticated using (public.is_staff());

revoke all on public.parent_reports from anon, authenticated;
grant select on public.parent_reports to authenticated;
grant all on public.parent_reports to service_role;
