-- =====================================================================
-- SAT Vocab: прогресс ученика по словам (карточки).
--   • Сами слова (определение, перевод, пример) лежат в коде:
--     src/lib/vocab/words.ts. В таблице — только состояние слова у ученика.
--   • Каждый день ученику открывается до 10 новых слов в его личном
--     порядке (у каждого свой) + до 5 слов на повтор.
--   • status = 'known' — ученик отметил «Помню»: слово больше не
--     попадается в карточках и показывается на странице «Мои слова».
--   • Ученик читает только свои строки, наставник и админ — все
--     (is_staff()). Пишет только сервер (service role) из server actions.
-- =====================================================================

create table if not exists public.vocab_progress (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  word        text not null check (char_length(word) between 1 and 40),
  status      text not null default 'learning' check (status in ('learning', 'known')),
  first_seen  date not null,
  last_seen   timestamptz,
  seen_count  integer not null default 0 check (seen_count >= 0),
  known_at    timestamptz,
  primary key (user_id, word)
);

create index if not exists vocab_progress_user_status_idx on public.vocab_progress (user_id, status);

alter table public.vocab_progress enable row level security;
revoke all on public.vocab_progress from anon, authenticated;
grant select on public.vocab_progress to authenticated;
grant all on public.vocab_progress to service_role;

drop policy if exists vocab_progress_select on public.vocab_progress;
create policy vocab_progress_select on public.vocab_progress
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_staff()));
