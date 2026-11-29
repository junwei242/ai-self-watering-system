create table if not exists public.sensor_readings (
 id bigint generated always as identity primary key,
 plant_id text not null,
 moisture double precision not null check (moisture between 0 and 100),
 raw integer not null check (raw between 0 and 4095),
 created_at timestamptz not null default now()
);
create index if not exists readings_plant_time on public.sensor_readings (plant_id, created_at desc);
alter table public.sensor_readings enable row level security;
revoke all on public.sensor_readings from anon, authenticated;
grant select, insert on public.sensor_readings to service_role;
