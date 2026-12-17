-- =====================================================================
-- UniMax · Журнал ошибок SAT.
--
-- Ошибки собираются автоматически из уже сохранённых ответов (пробники,
-- мини-пробник, практика курса, тренировка дня) — здесь хранится только то,
-- что дописывает человек:
--   • error_notes    — разбор ошибки учеником: тип, «своими словами», правило;
--   • sat_goals      — целевой балл ученика;
--   • attempt_notes  — «главный вывод» после пробника (ученик или наставник).
--
-- Пишет только сервер (service role) после проверок в
-- src/app/dashboard/errors/actions.ts и src/app/admin/school/errors/actions.ts.
-- Читают: ученик — своё, наставник — учеников своих групп (staff_sees_student), админ — всё.
-- Требует 20261224000001_groups.sql. Запуск: Supabase → SQL Editor → Run. Повторный запуск безопасен.
-- =====================================================================

create table if not exists public.error_notes (
  student_id uuid not null references public.profiles(id) on delete cascade,
  item_key   text not null check (char_length(item_key) between 3 and 200),
  error_type text check (error_type in ('rule', 'question', 'careless', 'trap', 'vocab', 'time', 'guess')),
  note       text check (char_length(note) <= 1000),
  rule       text check (char_length(rule) <= 1000),
  updated_at timestamptz not null default now(),
  primary key (student_id, item_key)
);

create table if not exists public.sat_goals (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  target     integer not null check (target between 400 and 1600),
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.attempt_notes (
  attempt_id uuid primary key references public.sat_attempts(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  conclusion text not null check (char_length(conclusion) between 1 and 2000),
  author_id  uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);
create index if not exists attempt_notes_student_idx on public.attempt_notes (student_id);

alter table public.error_notes enable row level security;
alter table public.sat_goals enable row level security;
alter table public.attempt_notes enable row level security;

revoke all on public.error_notes, public.sat_goals, public.attempt_notes from anon, authenticated;
grant select on public.error_notes, public.sat_goals, public.attempt_notes to authenticated;
grant all on public.error_notes, public.sat_goals, public.attempt_notes to service_role;

drop policy if exists "error_notes: свои или персонал" on public.error_notes;
create policy "error_notes: свои или персонал" on public.error_notes
  for select to authenticated using (student_id = (select auth.uid()) or public.staff_sees_student(student_id));

drop policy if exists "sat_goals: свои или персонал" on public.sat_goals;
create policy "sat_goals: свои или персонал" on public.sat_goals
  for select to authenticated using (student_id = (select auth.uid()) or public.staff_sees_student(student_id));

drop policy if exists "attempt_notes: свои или персонал" on public.attempt_notes;
create policy "attempt_notes: свои или персонал" on public.attempt_notes
  for select to authenticated using (student_id = (select auth.uid()) or public.staff_sees_student(student_id));
