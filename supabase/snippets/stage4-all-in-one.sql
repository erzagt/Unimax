-- UniMax · Всё для кабинета ученика и наставника одним скриптом.
-- Supabase → SQL Editor → New query → вставить целиком → Run. Повторный запуск безопасен.


-- >>> 20261207000002_sat_attempts.sql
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

-- >>> 20261208000001_sat_attempts_full.sql
-- =====================================================================
-- UniMax · Мини-пробник SAT: полный режим (Reading & Writing + Math)
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Выполнять ПОСЛЕ 20261207000002_sat_attempts.sql.
-- =====================================================================

-- Балл полного пробника — до 1600 (раньше проверка была 200–800)
alter table public.sat_attempts drop constraint if exists sat_attempts_score_low_check;
alter table public.sat_attempts drop constraint if exists sat_attempts_score_high_check;
alter table public.sat_attempts
  add constraint sat_attempts_score_low_check check (score_low between 200 and 1600),
  add constraint sat_attempts_score_high_check check (score_high between 200 and 1600);

-- Итог по разделам: {"sections": [{"section": "rw", "correct": 20, ...}, ...]}
alter table public.sat_attempts
  add column if not exists details jsonb not null default '{}'::jsonb;

-- >>> 20261209000001_student_cabinet.sql
-- =====================================================================
-- UniMax · Этап 4: кабинет ученика.
-- Расписание, домашние задания и сдачи, эссе с разбором наставника,
-- дедлайны поступления, привязка пробников SAT к аккаунту.
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
--
-- Кто что видит:
--   • lessons, assignments — ученики с доступом «active», учителя, админы.
--     Создаёт и меняет только админ.
--   • submissions, essays — ученик видит свои, админ — все. Пишет только
--     сервер (service role) после проверок в server actions: так ученик
--     не может сам поставить себе «проверено» или вписать отзыв.
--   • deadlines — личный список ученика: он сам читает и меняет свои строки.
--   • sat_attempts — ученик видит свои попытки (user_id).
-- =====================================================================

-- Есть ли у текущего пользователя доступ к учебным разделам.
create or replace function public.has_cabinet()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid())
      and blocked_at is null
      and (role in ('admin', 'teacher') or access = 'active')
  );
$$;

revoke all on function public.has_cabinet() from public;
grant execute on function public.has_cabinet() to authenticated;

-- ---------------------------------------------------------------------
-- LESSONS: расписание занятий
-- ---------------------------------------------------------------------
create table if not exists public.lessons (
  id           uuid primary key default gen_random_uuid(),
  starts_at    timestamptz not null,
  duration_min integer not null default 90 check (duration_min between 15 and 600),
  track        text not null default 'other' check (track in ('sat', 'ec', 'essay', 'other')),
  title        text not null check (char_length(title) between 1 and 200),
  location     text check (char_length(location) <= 500),
  materials    text check (char_length(materials) <= 3000),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists lessons_starts_at_idx on public.lessons (starts_at);

alter table public.lessons enable row level security;
revoke all on public.lessons from anon, authenticated;
grant select, insert, update, delete on public.lessons to authenticated;
grant all on public.lessons to service_role;

drop policy if exists lessons_select on public.lessons;
create policy lessons_select on public.lessons
  for select to authenticated
  using ((select public.has_cabinet()));

drop policy if exists lessons_admin on public.lessons;
create policy lessons_admin on public.lessons
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop trigger if exists lessons_set_updated_at on public.lessons;
create trigger lessons_set_updated_at
  before update on public.lessons
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- ASSIGNMENTS: домашние задания (общие для всей группы)
-- ---------------------------------------------------------------------
create table if not exists public.assignments (
  id          uuid primary key default gen_random_uuid(),
  track       text not null default 'other' check (track in ('sat', 'ec', 'essay', 'other')),
  title       text not null check (char_length(title) between 1 and 200),
  body        text not null default '' check (char_length(body) <= 5000),
  due_at      timestamptz,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists assignments_due_at_idx on public.assignments (due_at);

alter table public.assignments enable row level security;
revoke all on public.assignments from anon, authenticated;
grant select, insert, update, delete on public.assignments to authenticated;
grant all on public.assignments to service_role;

drop policy if exists assignments_select on public.assignments;
create policy assignments_select on public.assignments
  for select to authenticated
  using ((select public.has_cabinet()));

drop policy if exists assignments_admin on public.assignments;
create policy assignments_admin on public.assignments
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop trigger if exists assignments_set_updated_at on public.assignments;
create trigger assignments_set_updated_at
  before update on public.assignments
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- SUBMISSIONS: сдача домашки учеником + отзыв проверяющего
-- ---------------------------------------------------------------------
create table if not exists public.submissions (
  id            uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments (id) on delete cascade,
  student_id    uuid not null references public.profiles (id) on delete cascade,
  answer        text not null default '' check (char_length(answer) <= 20000),
  link          text check (char_length(link) <= 500),
  status        text not null default 'submitted' check (status in ('submitted', 'reviewed')),
  feedback      text check (char_length(feedback) <= 10000),
  submitted_at  timestamptz not null default now(),
  reviewed_at   timestamptz,
  reviewed_by   uuid references auth.users (id) on delete set null,
  unique (assignment_id, student_id)
);

create index if not exists submissions_student_idx on public.submissions (student_id);
create index if not exists submissions_status_idx on public.submissions (status);

alter table public.submissions enable row level security;
revoke all on public.submissions from anon, authenticated;
grant select on public.submissions to authenticated;
grant all on public.submissions to service_role;

drop policy if exists submissions_select on public.submissions;
create policy submissions_select on public.submissions
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()));

-- ---------------------------------------------------------------------
-- ESSAYS: эссе ученика и разбор наставника (без ИИ)
-- ---------------------------------------------------------------------
create table if not exists public.essays (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.profiles (id) on delete cascade,
  title        text not null check (char_length(title) between 1 and 200),
  prompt       text not null default '' check (char_length(prompt) <= 1500),
  body         text not null default '' check (char_length(body) <= 30000),
  status       text not null default 'draft' check (status in ('draft', 'submitted', 'reviewed')),
  feedback     text check (char_length(feedback) <= 20000),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  submitted_at timestamptz,
  reviewed_at  timestamptz,
  reviewed_by  uuid references auth.users (id) on delete set null
);

create index if not exists essays_student_idx on public.essays (student_id);
create index if not exists essays_status_idx on public.essays (status);

alter table public.essays enable row level security;
revoke all on public.essays from anon, authenticated;
grant select on public.essays to authenticated;
grant all on public.essays to service_role;

drop policy if exists essays_select on public.essays;
create policy essays_select on public.essays
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_admin()));

drop trigger if exists essays_set_updated_at on public.essays;
create trigger essays_set_updated_at
  before update on public.essays
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- DEADLINES: личный список вузов и дедлайнов ученика
-- ---------------------------------------------------------------------
create table if not exists public.deadlines (
  id          uuid primary key default gen_random_uuid(),
  student_id  uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  university  text not null check (char_length(university) between 1 and 150),
  program     text check (char_length(program) <= 150),
  round       text not null default 'RD' check (round in ('ED', 'ED2', 'EA', 'REA', 'RD', 'rolling', 'scholarship', 'other')),
  due_on      date not null,
  status      text not null default 'planned' check (status in ('planned', 'in_progress', 'submitted')),
  note        text check (char_length(note) <= 1000),
  created_at  timestamptz not null default now()
);

create index if not exists deadlines_student_idx on public.deadlines (student_id, due_on);

alter table public.deadlines enable row level security;
revoke all on public.deadlines from anon, authenticated;
grant select, insert, update, delete on public.deadlines to authenticated;
grant all on public.deadlines to service_role;

drop policy if exists deadlines_own on public.deadlines;
create policy deadlines_own on public.deadlines
  for all to authenticated
  using (student_id = (select auth.uid()))
  with check (student_id = (select auth.uid()));

drop policy if exists deadlines_admin_select on public.deadlines;
create policy deadlines_admin_select on public.deadlines
  for select to authenticated
  using ((select public.is_admin()));

-- ---------------------------------------------------------------------
-- SAT_ATTEMPTS: привязка попытки к аккаунту (если ученик вошёл)
-- ---------------------------------------------------------------------
alter table public.sat_attempts
  add column if not exists user_id uuid references auth.users (id) on delete set null;

create index if not exists sat_attempts_user_idx on public.sat_attempts (user_id, created_at desc);

drop policy if exists sat_attempts_own_select on public.sat_attempts;
create policy sat_attempts_own_select on public.sat_attempts
  for select to authenticated
  using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------
-- ЖУРНАЛ АДМИНОВ: новые типы объектов
-- ---------------------------------------------------------------------
alter table public.admin_audit_log drop constraint if exists admin_audit_log_target_type_check;
alter table public.admin_audit_log
  add constraint admin_audit_log_target_type_check
  check (target_type in ('user', 'lead', 'lesson', 'assignment', 'submission', 'essay'));

-- >>> 20261210000001_teacher_school.sql
-- =====================================================================
-- UniMax · Наставник (роль teacher) в разделе «Обучение».
-- Учитель ведёт расписание и задания, видит и проверяет сданные работы
-- и эссе, отправленные на разбор (черновики эссе — нет).
-- Заявки, пользователи, заметки и журнал админа учителю недоступны.
-- Требует миграцию 20261209000001_student_cabinet.sql.
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
-- =====================================================================

-- Текущий пользователь — админ или учитель (и не заблокирован).
create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid())
      and blocked_at is null
      and role in ('admin', 'teacher')
  );
$$;

revoke all on function public.is_staff() from public;
grant execute on function public.is_staff() to authenticated;

-- Расписание и задания: менять может админ или учитель.
drop policy if exists lessons_admin on public.lessons;
drop policy if exists lessons_staff on public.lessons;
create policy lessons_staff on public.lessons
  for all to authenticated
  using ((select public.is_staff()))
  with check ((select public.is_staff()));

drop policy if exists assignments_admin on public.assignments;
drop policy if exists assignments_staff on public.assignments;
create policy assignments_staff on public.assignments
  for all to authenticated
  using ((select public.is_staff()))
  with check ((select public.is_staff()));

-- Сданные работы: ученик — свои, админ и учитель — все.
drop policy if exists submissions_select on public.submissions;
create policy submissions_select on public.submissions
  for select to authenticated
  using (student_id = (select auth.uid()) or (select public.is_staff()));

-- Эссе: ученик — свои, админ — все, учитель — только отправленные на разбор.
drop policy if exists essays_select on public.essays;
create policy essays_select on public.essays
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or ((select public.is_staff()) and status <> 'draft')
  );
