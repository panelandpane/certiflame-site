-- certiFLAME door register (for the "Verify a door" page)
-- Run the whole block in the Supabase SQL editor. Safe to run more than once.
-- NOTE: unlike the Ops Portal tables, we KEEP Row Level Security ON here.
-- The public website reads it server-side with the service role key, so
-- with RLS on and no policies, nobody can read or change it from a browser.

create table if not exists certiflame_doors (
  id uuid primary key default gen_random_uuid(),
  serial text not null unique,               -- e.g. CF-000123 (printed on the door-edge label)
  range text not null,                       -- 'SANS 1253 tested' or 'EN tested'
  rating text not null,                      -- e.g. 'Class E · 30 min' or 'EI30'
  door_type text not null,                   -- e.g. 'Single leaf, solid · 813 × 2032'
  test_report text not null,                 -- test / classification report number
  test_house text,
  report_url text,                           -- public link to the report PDF (optional)
  manufactured_on date,
  project text,                              -- e.g. 'Harbour View Apartments, Cape Town'
  door_ref text,                             -- door number on the schedule, e.g. 'D12'
  product_code text,                         -- Pastel / Ops Portal product code (link to production)
  is_active boolean not null default true,   -- set false to withdraw a serial
  created_at timestamptz not null default now()
);

alter table certiflame_doors add column if not exists product_code text;
alter table certiflame_doors add column if not exists is_active boolean not null default true;

create index if not exists certiflame_doors_serial_idx on certiflame_doors (serial);

alter table certiflame_doors enable row level security;

-- A test door so you can try the Verify page straight away (delete it before launch):
insert into certiflame_doors (serial, range, rating, door_type, test_report, test_house, manufactured_on, project, door_ref)
values ('CF-TEST01', 'SANS 1253 tested', '[CLASS · MIN]', 'Single leaf, solid · [W × H]', '[REPORT NO.]', '[TEST HOUSE]', current_date, 'Test project, Cape Town', 'D1')
on conflict (serial) do nothing;

notify pgrst, 'reload schema';
