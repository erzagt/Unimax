-- =====================================================================
-- UniMax · Банк вопросов SAT и пробники из него.
--   • mocks — пробник: Reading and Writing (27 вопросов) и/или Math (22).
--   • mock_questions — вопросы с ответами и разбором. Читает и пишет
--     только админ; ученику вопросы отдаёт сервер без ответов.
--   • Пробник можно открыть оплатившим как тренировку (practice)
--     или задать домашкой (assignments.mock_id).
--   • Попытка — в sat_attempts (mock_id, assignment_id); сдача домашки
--     ссылается на попытку (submissions.attempt_id).
--   • Картинки к вопросам — Storage, публичный бакет sat-images,
--     загружает только админ.
-- Требует 20261211000001_teacher_tracks.sql.
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
-- =====================================================================

-- ---------------------------------------------------------------------
-- MOCKS
-- ---------------------------------------------------------------------
create table if not exists public.mocks (
  id            uuid primary key default gen_random_uuid(),
  title         text not null check (char_length(title) between 1 and 200),
  description   text not null default '' check (char_length(description) <= 2000),
  rw_minutes    int not null default 32 check (rw_minutes between 1 and 180),
  math_minutes  int not null default 35 check (math_minutes between 1 and 180),
  status        text not null default 'draft' check (status in ('draft', 'published')),
  -- открыт оплатившим ученикам как тренировка (в разделе «Пробники»)
  practice      boolean not null default false,
  created_by    uuid references auth.users (id) on delete set null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

alter table public.mocks enable row level security;
revoke all on public.mocks from anon, authenticated;
grant select, insert, update, delete on public.mocks to authenticated;
grant all on public.mocks to service_role;

-- Админ — всё; наставник видит список (чтобы задать домашкой);
-- ученик с доступом — только опубликованные.
drop policy if exists mocks_admin on public.mocks;
create policy mocks_admin on public.mocks
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists mocks_select on public.mocks;
create policy mocks_select on public.mocks
  for select to authenticated
  using (
    (select public.is_staff())
    or (status = 'published' and (select public.has_cabinet()))
  );

drop trigger if exists mocks_set_updated_at on public.mocks;
create trigger mocks_set_updated_at
  before update on public.mocks
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- MOCK_QUESTIONS (с ответами — только админ)
-- ---------------------------------------------------------------------
create table if not exists public.mock_questions (
  id            uuid primary key default gen_random_uuid(),
  mock_id       uuid not null references public.mocks (id) on delete cascade,
  section       text not null check (section in ('rw', 'math')),
  position      int not null default 0,
  domain        text not null check (char_length(domain) <= 40),
  skill         text not null check (char_length(skill) <= 40),
  difficulty    text not null default 'medium' check (difficulty in ('easy', 'medium', 'hard')),
  passage       text not null default '' check (char_length(passage) <= 6000),
  prompt        text not null check (char_length(prompt) between 1 and 2000),
  -- 4 варианта; null — ответ вписывается (Math)
  choices       text[] check (choices is null or cardinality(choices) = 4),
  -- буква A–D или вписываемый ответ (число/дробь)
  answer        text not null check (char_length(answer) between 1 and 20),
  explanation   text not null default '' check (char_length(explanation) <= 5000),
  image_path    text check (char_length(image_path) <= 300),
  image_alt     text check (char_length(image_alt) <= 500),
  image_width   int check (image_width between 1 and 10000),
  image_height  int check (image_height between 1 and 10000),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists mock_questions_mock_idx on public.mock_questions (mock_id, section, position);

alter table public.mock_questions enable row level security;
revoke all on public.mock_questions from anon, authenticated;
grant select, insert, update, delete on public.mock_questions to authenticated;
grant all on public.mock_questions to service_role;

drop policy if exists mock_questions_admin on public.mock_questions;
create policy mock_questions_admin on public.mock_questions
  for all to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop trigger if exists mock_questions_set_updated_at on public.mock_questions;
create trigger mock_questions_set_updated_at
  before update on public.mock_questions
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- Домашка-пробник, попытки, сдача
-- ---------------------------------------------------------------------
alter table public.assignments
  add column if not exists mock_id uuid references public.mocks (id) on delete set null,
  add column if not exists mock_mode text;

alter table public.assignments drop constraint if exists assignments_mock_mode_check;
alter table public.assignments
  add constraint assignments_mock_mode_check check (mock_mode is null or mock_mode in ('full', 'rw', 'math'));

alter table public.sat_attempts
  add column if not exists mock_id uuid references public.mocks (id) on delete cascade,
  add column if not exists assignment_id uuid references public.assignments (id) on delete set null;

create index if not exists sat_attempts_mock_idx on public.sat_attempts (user_id, mock_id);

alter table public.submissions
  add column if not exists attempt_id uuid references public.sat_attempts (id) on delete set null;

-- ---------------------------------------------------------------------
-- Журнал админов: пробники
-- ---------------------------------------------------------------------
alter table public.admin_audit_log drop constraint if exists admin_audit_log_target_type_check;
alter table public.admin_audit_log
  add constraint admin_audit_log_target_type_check
  check (target_type in ('user', 'lead', 'lesson', 'assignment', 'submission', 'essay', 'mock'));

-- ---------------------------------------------------------------------
-- STORAGE: картинки к вопросам (графики, таблицы, фигуры)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('sat-images', 'sat-images', true, 2097152, array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists sat_images_admin_insert on storage.objects;
create policy sat_images_admin_insert on storage.objects
  for insert to authenticated
  with check (bucket_id = 'sat-images' and (select public.is_admin()));

drop policy if exists sat_images_admin_update on storage.objects;
create policy sat_images_admin_update on storage.objects
  for update to authenticated
  using (bucket_id = 'sat-images' and (select public.is_admin()));

drop policy if exists sat_images_admin_delete on storage.objects;
create policy sat_images_admin_delete on storage.objects
  for delete to authenticated
  using (bucket_id = 'sat-images' and (select public.is_admin()));
