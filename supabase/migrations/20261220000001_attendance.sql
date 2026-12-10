-- Посещаемость уроков: отметка наставника по каждому ученику на занятии.
-- Правило буткэмпа: 2 пропуска без уважительной причины — исключение. Считаем только status = 'absent'.
-- Пишет только сервер (service role) после проверок в src/app/admin/school/attendance/actions.ts.

create table if not exists public.attendance (
  lesson_id  uuid not null references public.lessons(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  status     text not null check (status in ('present', 'late', 'absent', 'excused')),
  marked_by  uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  primary key (lesson_id, student_id)
);
create index if not exists attendance_student_idx on public.attendance (student_id);

alter table public.attendance enable row level security;

-- Ученик видит свои отметки, админ и наставник — все.
drop policy if exists "attendance: свои или персонал" on public.attendance;
create policy "attendance: свои или персонал" on public.attendance
  for select to authenticated using (student_id = auth.uid() or public.is_staff());

revoke all on public.attendance from anon, authenticated;
grant select on public.attendance to authenticated;
grant all on public.attendance to service_role;

-- Журнал действий: отметка посещаемости пишется с target_type = 'lesson' (уже разрешён).
