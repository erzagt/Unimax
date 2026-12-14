-- =====================================================================
-- UniMax · Группы: каждый наставник видит только своих учеников.
--
--   • groups         — группа (поток): название.
--   • group_members  — ученик в группе (не больше одной группы на ученика).
--   • group_teachers — наставники группы (у группы может быть несколько: SAT, эссе, EC).
--   • lessons.group_id, assignments.group_id — занятие / задание группы.
--     NULL = «Без группы»: для учеников, которых ещё не распределили.
--
-- Кто что видит:
--   • админ — всё;
--   • наставник, у которого есть группы, — только учеников, занятия и задания своих групп;
--   • наставник без групп — учеников «Без группы» (как было до групп: пока групп нет, видно всех);
--   • ученик — занятия и задания своей группы (или «Без группы», если его не распределили).
--
-- Менять группы может только админ — через сервер (service role), src/app/admin/groups/actions.ts.
-- Требует 20261211000001_teacher_tracks.sql и все миграции кабинета до 20261223000001_telegram.sql.
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run. Повторный запуск безопасен.
-- =====================================================================

create table if not exists public.groups (
  id         uuid primary key default gen_random_uuid(),
  name       text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);
create unique index if not exists groups_name_key on public.groups (lower(name));

create table if not exists public.group_members (
  student_id uuid primary key references public.profiles(id) on delete cascade,
  group_id   uuid not null references public.groups(id) on delete cascade,
  added_at   timestamptz not null default now()
);
create index if not exists group_members_group_idx on public.group_members (group_id);

create table if not exists public.group_teachers (
  group_id   uuid not null references public.groups(id) on delete cascade,
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  primary key (group_id, teacher_id)
);
create index if not exists group_teachers_teacher_idx on public.group_teachers (teacher_id);

-- Занятия и задания группы. Группу с занятиями или заданиями удалить нельзя (restrict).
alter table public.lessons add column if not exists group_id uuid references public.groups(id) on delete restrict;
alter table public.assignments add column if not exists group_id uuid references public.groups(id) on delete restrict;
create index if not exists lessons_group_idx on public.lessons (group_id, starts_at);
create index if not exists assignments_group_idx on public.assignments (group_id);

-- ---------------------------------------------------------------------
-- Функции видимости
-- ---------------------------------------------------------------------

-- Группа текущего ученика (NULL — без группы).
create or replace function public.my_group()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select group_id from public.group_members where student_id = (select auth.uid());
$$;

-- Видит ли текущий наставник группу (NULL — «Без группы»).
create or replace function public.staff_sees_group(p_group uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin()
    or (
      public.is_staff()
      and case
        when p_group is null then not exists (
          select 1 from public.group_teachers where teacher_id = (select auth.uid())
        )
        else exists (
          select 1 from public.group_teachers where teacher_id = (select auth.uid()) and group_id = p_group
        )
      end
    );
$$;

-- Видит ли текущий наставник ученика: по группе ученика.
create or replace function public.staff_sees_student(p_student uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.staff_sees_group((select group_id from public.group_members where student_id = p_student));
$$;

revoke all on function public.my_group() from public;
revoke all on function public.staff_sees_group(uuid) from public;
revoke all on function public.staff_sees_student(uuid) from public;
grant execute on function public.my_group() to authenticated;
grant execute on function public.staff_sees_group(uuid) to authenticated;
grant execute on function public.staff_sees_student(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- RLS групп: читать — персонал (и ученик — свою строку), писать — только сервер
-- ---------------------------------------------------------------------
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.group_teachers enable row level security;

revoke all on public.groups, public.group_members, public.group_teachers from anon, authenticated;
grant select on public.groups, public.group_members, public.group_teachers to authenticated;
grant all on public.groups, public.group_members, public.group_teachers to service_role;

drop policy if exists "groups: персонал" on public.groups;
create policy "groups: персонал" on public.groups
  for select to authenticated using ((select public.is_staff()));

drop policy if exists "group_members: своя или персонал" on public.group_members;
create policy "group_members: своя или персонал" on public.group_members
  for select to authenticated using (student_id = (select auth.uid()) or (select public.is_staff()));

drop policy if exists "group_teachers: персонал" on public.group_teachers;
create policy "group_teachers: персонал" on public.group_teachers
  for select to authenticated using ((select public.is_staff()));

-- ---------------------------------------------------------------------
-- Занятия и задания: ученик — своей группы, наставник — своих направлений и групп
-- ---------------------------------------------------------------------
drop policy if exists lessons_select on public.lessons;
create policy lessons_select on public.lessons
  for select to authenticated
  using (
    (select public.has_cabinet())
    and not (select public.is_staff())
    and group_id is not distinct from (select public.my_group())
  );

drop policy if exists lessons_staff on public.lessons;
create policy lessons_staff on public.lessons
  for all to authenticated
  using ((select public.staff_can(track)) and public.staff_sees_group(group_id))
  with check ((select public.staff_can(track)) and public.staff_sees_group(group_id));

drop policy if exists assignments_select on public.assignments;
create policy assignments_select on public.assignments
  for select to authenticated
  using (
    (select public.has_cabinet())
    and not (select public.is_staff())
    and group_id is not distinct from (select public.my_group())
  );

drop policy if exists assignments_staff on public.assignments;
create policy assignments_staff on public.assignments
  for all to authenticated
  using ((select public.staff_can(track)) and public.staff_sees_group(group_id))
  with check ((select public.staff_can(track)) and public.staff_sees_group(group_id));

-- ---------------------------------------------------------------------
-- Работы и прогресс учеников: наставнику — только ученики его групп
-- ---------------------------------------------------------------------
drop policy if exists submissions_select on public.submissions;
create policy submissions_select on public.submissions
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or (
      public.staff_sees_student(student_id)
      and exists (select 1 from public.assignments a where a.id = assignment_id and public.staff_can(a.track))
    )
  );

drop policy if exists essays_select on public.essays;
create policy essays_select on public.essays
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or ((select public.staff_can('essay')) and status <> 'draft' and public.staff_sees_student(student_id))
  );

drop policy if exists course_progress_staff on public.course_progress;
create policy course_progress_staff on public.course_progress
  for select to authenticated
  using (public.staff_sees_student(user_id));

drop policy if exists course_work_staff on public.course_work;
create policy course_work_staff on public.course_work
  for select to authenticated
  using ((select public.staff_can(track)) and public.staff_sees_student(user_id));

drop policy if exists vocab_progress_select on public.vocab_progress;
create policy vocab_progress_select on public.vocab_progress
  for select to authenticated
  using (user_id = (select auth.uid()) or public.staff_sees_student(user_id));

drop policy if exists student_activity_select on public.student_activity;
create policy student_activity_select on public.student_activity
  for select to authenticated
  using (user_id = (select auth.uid()) or public.staff_sees_student(user_id));

drop policy if exists "practice_sets: свои или персонал" on public.practice_sets;
create policy "practice_sets: свои или персонал" on public.practice_sets
  for select to authenticated using (user_id = (select auth.uid()) or public.staff_sees_student(user_id));

drop policy if exists "practice_answers: свои или персонал" on public.practice_answers;
create policy "practice_answers: свои или персонал" on public.practice_answers
  for select to authenticated using (user_id = (select auth.uid()) or public.staff_sees_student(user_id));

drop policy if exists "attendance: свои или персонал" on public.attendance;
create policy "attendance: свои или персонал" on public.attendance
  for select to authenticated using (student_id = (select auth.uid()) or public.staff_sees_student(student_id));

drop policy if exists "parent_reports: персонал" on public.parent_reports;
create policy "parent_reports: персонал" on public.parent_reports
  for select to authenticated using (public.staff_sees_student(student_id));

drop policy if exists "telegram_links: свои или персонал" on public.telegram_links;
create policy "telegram_links: свои или персонал" on public.telegram_links
  for select to authenticated using (user_id = (select auth.uid()) or public.staff_sees_student(user_id));

-- ---------------------------------------------------------------------
-- Журнал админов: действия с группами
-- ---------------------------------------------------------------------
alter table public.admin_audit_log drop constraint if exists admin_audit_log_target_type_check;
alter table public.admin_audit_log
  add constraint admin_audit_log_target_type_check
  check (target_type in ('user', 'lead', 'lesson', 'assignment', 'submission', 'essay', 'mock', 'course_work', 'group'));
