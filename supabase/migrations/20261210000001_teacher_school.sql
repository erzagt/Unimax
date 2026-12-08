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
