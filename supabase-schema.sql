-- مخطط اختياري لمزامنة Supabase مستقبلًا. لم يُشغَّل ولا يلزم للتطبيق الحالي.
-- شغّله بنفسك من SQL Editor إذا قررت إضافة المزامنة. كل جدول يخص مستخدمًا واحدًا (RLS).
create table if not exists wa_leads (
  user_id uuid not null default auth.uid(),
  p text not null,                 -- الرقم الدولي بدون +
  data jsonb not null,             -- كامل سجل الجهة كما في التطبيق
  u bigint not null default 0,     -- وقت آخر تعديل (ms)
  deleted boolean not null default false,
  primary key (user_id, p)
);
create table if not exists wa_templates (
  user_id uuid not null default auth.uid(),
  id text not null,
  data jsonb not null,
  u bigint not null default 0,
  deleted boolean not null default false,
  primary key (user_id, id)
);
create table if not exists wa_settings (
  user_id uuid primary key default auth.uid(),
  data jsonb not null,
  u bigint not null default 0
);
alter table wa_leads enable row level security;
alter table wa_templates enable row level security;
alter table wa_settings enable row level security;
create policy "own leads" on wa_leads for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own templates" on wa_templates for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own settings" on wa_settings for all using (user_id = auth.uid()) with check (user_id = auth.uid());
