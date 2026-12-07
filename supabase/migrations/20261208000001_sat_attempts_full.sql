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
