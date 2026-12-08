-- =====================================================================
-- UniMax · Адаптивные пробники (как цифровой SAT).
--   • В разделе пробника три набора вопросов: модуль 1 (baseline) и два
--     варианта модуля 2 — лёгкий (easy) и сложный (hard).
--   • После модуля 1 сервер считает верные ответы: не меньше порога —
--     сложный модуль 2, иначе лёгкий. Порог задаёт админ (rw_threshold,
--     math_threshold); null — значение по умолчанию из кода.
--   • Раздел без вопросов модуля 2 работает как раньше (один модуль).
-- Требует 20261212000001_question_bank.sql.
-- Запуск: Supabase → SQL Editor → вставить файл целиком → Run.
-- Повторный запуск безопасен.
-- =====================================================================

alter table public.mock_questions
  add column if not exists module text not null default 'm1';

alter table public.mock_questions drop constraint if exists mock_questions_module_check;
alter table public.mock_questions
  add constraint mock_questions_module_check check (module in ('m1', 'easy', 'hard'));

drop index if exists public.mock_questions_mock_idx;
create index if not exists mock_questions_mock_idx on public.mock_questions (mock_id, section, module, position);

alter table public.mocks
  add column if not exists rw_threshold int,
  add column if not exists math_threshold int;

alter table public.mocks drop constraint if exists mocks_rw_threshold_check;
alter table public.mocks
  add constraint mocks_rw_threshold_check check (rw_threshold is null or rw_threshold between 1 and 27);
alter table public.mocks drop constraint if exists mocks_math_threshold_check;
alter table public.mocks
  add constraint mocks_math_threshold_check check (math_threshold is null or math_threshold between 1 and 22);
