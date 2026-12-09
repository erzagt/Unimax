-- =====================================================================
-- Активность ученика по дням: календарь, серия дней подряд, «План на сегодня».
--   • Одна строка = ученик × день × вид занятия (course, vocab, test,
--     homework, essay) со счётчиком действий. День — по Asia/Almaty.
--   • Пишет только сервер (service role) через bump_activity() из server
--     actions. Ученик читает свои строки, наставник и админ — все.
--   • Внизу — перенос уже сделанного из существующих таблиц, чтобы
--     календарь не начинался с нуля.
-- =====================================================================

create table if not exists public.student_activity (
  user_id  uuid not null references public.profiles (id) on delete cascade,
  day      date not null,
  kind     text not null check (kind in ('course', 'vocab', 'test', 'homework', 'essay')),
  count    integer not null default 1 check (count >= 0),
  primary key (user_id, day, kind)
);

create index if not exists student_activity_user_day_idx on public.student_activity (user_id, day desc);

alter table public.student_activity enable row level security;
revoke all on public.student_activity from anon, authenticated;
grant select on public.student_activity to authenticated;
grant all on public.student_activity to service_role;

drop policy if exists student_activity_select on public.student_activity;
create policy student_activity_select on public.student_activity
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_staff()));

-- +1 действие сегодня (по времени Казахстана)
create or replace function public.bump_activity(p_user uuid, p_kind text)
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.student_activity as a (user_id, day, kind, count)
  values (p_user, (now() at time zone 'Asia/Almaty')::date, p_kind, 1)
  on conflict (user_id, day, kind) do update set count = a.count + 1;
$$;

revoke all on function public.bump_activity(uuid, text) from public, anon, authenticated;
grant execute on function public.bump_activity(uuid, text) to service_role;

-- ---------------------------------------------------------------------
-- Перенос истории (повторный запуск безопасен: on conflict do nothing)
-- ---------------------------------------------------------------------
insert into public.student_activity (user_id, day, kind, count)
select user_id, (created_at at time zone 'Asia/Almaty')::date, 'test', count(*)
from public.sat_attempts where user_id is not null
group by 1, 2
on conflict do nothing;

insert into public.student_activity (user_id, day, kind, count)
select user_id, d, 'course', count(*) from (
  select user_id, (completed_at at time zone 'Asia/Almaty')::date as d from public.course_progress
  union all
  select user_id, (updated_at at time zone 'Asia/Almaty')::date from public.course_progress
  union all
  select user_id, (submitted_at at time zone 'Asia/Almaty')::date from public.course_work
) s
group by 1, 2
on conflict do nothing;

insert into public.student_activity (user_id, day, kind, count)
select student_id, (submitted_at at time zone 'Asia/Almaty')::date, 'homework', count(*)
from public.submissions
group by 1, 2
on conflict do nothing;

insert into public.student_activity (user_id, day, kind, count)
select user_id, (last_seen at time zone 'Asia/Almaty')::date, 'vocab', count(*)
from public.vocab_progress where last_seen is not null
group by 1, 2
on conflict do nothing;
