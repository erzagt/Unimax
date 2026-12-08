-- =====================================================================
-- UniMax · Домашние задания внутри курсов (курс эссе и следующие).
--   • В шаге курса может быть письменное задание: ученик пишет текст
--     прямо в шаге и отмечает чеклист самопроверки.
--   • Одна работа на шаг: ученик может сдать заново (статус снова
--     «submitted»), отклик наставника сохраняется.
--   • Ученик видит свои работы, наставник — работы своего направления
--     (staff_can(track)), админ — все. Пишет только сервер (service role)
--     после проверок в server actions.
-- Требует 20261211000001_teacher_tracks.sql (функция staff_can()).
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
-- =====================================================================

create table if not exists public.course_work (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  step_id       text not null check (step_id ~ '^[a-z0-9-]{1,20}$'),
  track         text not null check (track in ('sat', 'essay', 'ec', 'other')),
  body          text not null check (char_length(body) between 1 and 15000),
  checklist     jsonb not null default '{}'::jsonb,
  status        text not null default 'submitted' check (status in ('submitted', 'reviewed')),
  feedback      text check (char_length(feedback) <= 20000),
  reviewed_by   uuid references auth.users (id) on delete set null,
  submitted_at  timestamptz not null default now(),
  reviewed_at   timestamptz,
  updated_at    timestamptz not null default now(),
  unique (user_id, step_id)
);

create index if not exists course_work_status_idx on public.course_work (track, status, submitted_at);

alter table public.course_work enable row level security;
revoke all on public.course_work from anon, authenticated;
grant select on public.course_work to authenticated;
grant all on public.course_work to service_role;

drop policy if exists course_work_own on public.course_work;
create policy course_work_own on public.course_work
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists course_work_staff on public.course_work;
create policy course_work_staff on public.course_work
  for select to authenticated
  using ((select public.staff_can(track)));

-- ---------------------------------------------------------------------
-- Журнал админов: отклики на задания курсов
-- ---------------------------------------------------------------------
alter table public.admin_audit_log drop constraint if exists admin_audit_log_target_type_check;
alter table public.admin_audit_log
  add constraint admin_audit_log_target_type_check
  check (target_type in ('user', 'lead', 'lesson', 'assignment', 'submission', 'essay', 'mock', 'course_work'));
