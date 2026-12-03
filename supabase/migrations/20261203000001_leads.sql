-- Заявки с лендинга Madeira 2027. Контент сайта — в коде; в базе только заявки.
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  expedition text not null default 'madeira-2027',
  name text not null check (char_length(name) between 1 and 100),
  phone_e164 text not null check (phone_e164 ~ '^\+[1-9][0-9]{6,14}$'),
  business text check (char_length(business) <= 200),
  room_type text not null check (room_type in ('dbl', 'sgl')),
  price_tier text not null check (price_tier in ('early', 'full')),
  price_eur integer,
  comment text check (char_length(comment) <= 1000),
  locale text not null check (locale in ('ru', 'ro')),
  status text not null default 'new' check (status in ('new', 'in_progress', 'paid_deposit', 'closed')),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  fbclid text,
  gclid text,
  referrer text,
  landing_url text,
  consent_given boolean not null check (consent_given),
  consent_version text not null,
  consent_at timestamptz not null default now(),
  ip_hash text,
  user_agent text,
  telegram_status text not null default 'pending' check (telegram_status in ('pending', 'sent', 'failed')),
  telegram_attempts integer not null default 0,
  telegram_error text,
  telegram_sent_at timestamptz
);

comment on table public.leads is 'Заявки с лендинга экспедиции. Пишет только сервер (service role).';

create index leads_phone_created_idx on public.leads (phone_e164, created_at desc);
create index leads_ip_created_idx on public.leads (ip_hash, created_at desc);
create index leads_telegram_pending_idx on public.leads (created_at) where telegram_status <> 'sent';

-- RLS включён, политик для anon/authenticated нет: читать и писать может только service role на сервере.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
