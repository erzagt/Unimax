-- =====================================================================
-- UniMax · Курс SAT в кабинете: прогресс ученика по шагам.
--   • Шаг курса = закрепление одного урока: конспект, алгоритм,
--     разобранные примеры и практика. Сами шаги и ответы к практике
--     хранятся в коде (src/lib/course), в базе — только результаты.
--   • Ученик видит только свой прогресс, наставник и админ — всех.
--   • Пишет только сервер (service role) после проверки ответов
--     в server action: ученик не может сам поставить себе результат.
-- Требует 20261210000001_teacher_school.sql (функция is_staff()).
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
-- =====================================================================

create table if not exists public.course_progress (
  user_id       uuid not null references auth.users (id) on delete cascade,
  step_id       text not null check (step_id ~ '^[a-z0-9-]{1,20}$'),
  attempts      integer not null default 0 check (attempts >= 0),
  first_correct integer not null check (first_correct >= 0),
  best_correct  integer not null check (best_correct >= 0),
  last_correct  integer not null check (last_correct >= 0),
  total         integer not null check (total between 1 and 100),
  last_answers  jsonb not null default '{}'::jsonb,
  completed_at  timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  primary key (user_id, step_id)
);

create index if not exists course_progress_step_idx on public.course_progress (step_id);

alter table public.course_progress enable row level security;
revoke all on public.course_progress from anon, authenticated;
grant select on public.course_progress to authenticated;
grant all on public.course_progress to service_role;

drop policy if exists course_progress_own on public.course_progress;
create policy course_progress_own on public.course_progress
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists course_progress_staff on public.course_progress;
create policy course_progress_staff on public.course_progress
  for select to authenticated
  using ((select public.is_staff()));
