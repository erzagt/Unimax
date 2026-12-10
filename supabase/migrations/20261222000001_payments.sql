-- Учёт оплат буткэмпа (только админ): тариф ученика и полученные платежи.
-- Тариф: целиком или частями (по умолчанию 3 платежа раз в месяц с даты первого платежа).
-- Пишет только сервер (service role) после проверки getAuth("admin") — src/app/admin/payments/actions.ts.

create table if not exists public.payment_plans (
  student_id   uuid primary key references public.profiles(id) on delete cascade,
  total        integer not null check (total between 0 and 100000000),
  installments integer not null default 1 check (installments between 1 and 12),
  first_due    date not null,
  note         text check (char_length(note) <= 500),
  updated_at   timestamptz not null default now()
);

create table if not exists public.payments (
  id         uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  amount     integer not null check (amount between 1 and 100000000),
  paid_on    date not null,
  method     text not null default 'kaspi' check (method in ('kaspi', 'transfer', 'cash', 'other')),
  note       text check (char_length(note) <= 300),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists payments_student_idx on public.payments (student_id, paid_on);

alter table public.payment_plans enable row level security;
alter table public.payments enable row level security;

drop policy if exists "payment_plans: админ" on public.payment_plans;
create policy "payment_plans: админ" on public.payment_plans
  for select to authenticated using (public.is_admin());

drop policy if exists "payments: админ" on public.payments;
create policy "payments: админ" on public.payments
  for select to authenticated using (public.is_admin());

revoke all on public.payment_plans, public.payments from anon, authenticated;
grant select on public.payment_plans, public.payments to authenticated;
grant all on public.payment_plans, public.payments to service_role;
