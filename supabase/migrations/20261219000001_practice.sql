-- Тренировка дня (/dashboard/practice): наборы задач на день и ответы ученика.
-- Задачи живут в коде (src/lib/practice): RW — написанные вручную, Math — генераторы.
-- Пишет только сервер (service role) после проверок в src/app/dashboard/practice/actions.ts.

-- Набор дня: какие задачи выданы ученику в этот день в этом режиме («mix» или навык).
-- Закрепляется при первом открытии, чтобы набор не менялся в течение дня.
create table if not exists public.practice_sets (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  day        date not null,
  mode       text not null check (char_length(mode) between 1 and 40),
  items      text[] not null default '{}',
  created_at timestamptz not null default now(),
  primary key (user_id, day, mode)
);

-- Ответы: одна задача — один ответ в день. Ошибки возвращаются на повтор в другие дни.
create table if not exists public.practice_answers (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references public.profiles(id) on delete cascade,
  item_id    text not null check (char_length(item_id) between 1 and 80),
  skill      text not null check (char_length(skill) between 1 and 40),
  day        date not null,
  answer     text not null default '' check (char_length(answer) <= 20),
  correct    boolean not null,
  created_at timestamptz not null default now(),
  unique (user_id, item_id, day)
);
create index if not exists practice_answers_user_day on public.practice_answers (user_id, day);

alter table public.practice_sets enable row level security;
alter table public.practice_answers enable row level security;

drop policy if exists "practice_sets: свои или персонал" on public.practice_sets;
create policy "practice_sets: свои или персонал" on public.practice_sets
  for select to authenticated using (user_id = auth.uid() or public.is_staff());

drop policy if exists "practice_answers: свои или персонал" on public.practice_answers;
create policy "practice_answers: свои или персонал" on public.practice_answers
  for select to authenticated using (user_id = auth.uid() or public.is_staff());

grant select on public.practice_sets, public.practice_answers to authenticated;
grant all on public.practice_sets, public.practice_answers to service_role;

-- Новый вид занятия для серии и календаря на главной кабинета
alter table public.student_activity drop constraint if exists student_activity_kind_check;
alter table public.student_activity
  add constraint student_activity_kind_check
  check (kind in ('course', 'vocab', 'test', 'homework', 'essay', 'practice'));
