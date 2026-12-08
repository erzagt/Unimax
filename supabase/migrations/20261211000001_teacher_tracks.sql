-- =====================================================================
-- UniMax · Направления наставника (SAT / EC / эссе).
-- Админ отмечает в карточке учителя его направления. Учитель видит и
-- меняет занятия и задания только своих направлений (и «Общее»),
-- проверяет домашку только по ним, эссе — только если у него «Эссе».
-- Требует 20261210000001_teacher_school.sql.
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
-- =====================================================================

alter table public.profiles
  add column if not exists teacher_tracks text[] not null default '{}';

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'profiles_teacher_tracks_check') then
    alter table public.profiles
      add constraint profiles_teacher_tracks_check
      check (teacher_tracks <@ array['sat', 'ec', 'essay']::text[]);
  end if;
end $$;

-- Может ли текущий пользователь работать с направлением:
-- админ — с любым; учитель — со своими и с «Общим» (other).
create or replace function public.staff_can(p_track text)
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
      and (
        role = 'admin'
        or (role = 'teacher' and (p_track = 'other' or p_track = any (teacher_tracks)))
      )
  );
$$;

revoke all on function public.staff_can(text) from public;
grant execute on function public.staff_can(text) to authenticated;

-- Расписание и задания — только своих направлений.
drop policy if exists lessons_staff on public.lessons;
create policy lessons_staff on public.lessons
  for all to authenticated
  using ((select public.staff_can(track)))
  with check ((select public.staff_can(track)));

drop policy if exists assignments_staff on public.assignments;
create policy assignments_staff on public.assignments
  for all to authenticated
  using ((select public.staff_can(track)))
  with check ((select public.staff_can(track)));

-- Сданная домашка — только по заданиям своих направлений.
drop policy if exists submissions_select on public.submissions;
create policy submissions_select on public.submissions
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or exists (
      select 1 from public.assignments a
      where a.id = assignment_id and public.staff_can(a.track)
    )
  );

-- Эссе — учителю с направлением «Эссе», только отправленные на разбор.
drop policy if exists essays_select on public.essays;
create policy essays_select on public.essays
  for select to authenticated
  using (
    student_id = (select auth.uid())
    or (select public.is_admin())
    or ((select public.staff_can('essay')) and status <> 'draft')
  );
