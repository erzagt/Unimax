-- =====================================================================
-- Файлы к домашкам: PDF, Word и фото решения (до 10 МБ, до 3 файлов).
--   • Файлы лежат в приватном бакете Storage `homework-files`, не в базе.
--     В таблицах — только список {path, name, size, type}.
--   • Ученик с доступом загружает файл сам, только в свою папку
--     `<user_id>/<uuid>.<ext>`. Читать бакет напрямую не может никто:
--     ссылки на скачивание (на 1 час) выдаёт сервер после проверки,
--     что работу можно смотреть (ученик — свою, наставник — по RLS).
--   • Задание курса теперь можно сдать файлом без текста.
-- =====================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'homework-files',
  'homework-files',
  false,
  10485760,
  array[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/heic',
    'image/heif'
  ]
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists homework_files_insert on storage.objects;
create policy homework_files_insert on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'homework-files'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select public.has_cabinet())
  );

-- Списки файлов в работах
alter table public.submissions
  add column if not exists files jsonb not null default '[]'::jsonb;
alter table public.submissions drop constraint if exists submissions_files_check;
alter table public.submissions
  add constraint submissions_files_check
  check (jsonb_typeof(files) = 'array' and jsonb_array_length(files) <= 3);

alter table public.course_work
  add column if not exists files jsonb not null default '[]'::jsonb;
alter table public.course_work drop constraint if exists course_work_files_check;
alter table public.course_work
  add constraint course_work_files_check
  check (jsonb_typeof(files) = 'array' and jsonb_array_length(files) <= 3);

-- Текст задания курса может быть пустым, если приложен файл (проверяет сервер)
alter table public.course_work drop constraint if exists course_work_body_check;
alter table public.course_work
  add constraint course_work_body_check check (char_length(body) <= 15000);
