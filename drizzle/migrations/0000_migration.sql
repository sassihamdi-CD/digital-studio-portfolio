create type public.app_role as enum ('admin','user');
create table public.user_roles (id uuid primary key default gen_random_uuid(), user_id uuid references auth.users(id) on delete cascade not null, role app_role not null, unique(user_id, role));
grant select on public.user_roles to authenticated; grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create or replace function public.has_role(_user_id uuid, _role app_role) returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.user_roles where user_id=_user_id and role=_role) $$;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

-- first user becomes admin
create or replace function public.handle_first_admin() returns trigger language plpgsql security definer set search_path=public as $$
begin
  if not exists (select 1 from public.user_roles where role='admin') then
    insert into public.user_roles(user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_first_admin after insert on auth.users for each row execute function public.handle_first_admin();

create table public.services (id uuid primary key default gen_random_uuid(), slug text unique not null, title text not null, summary text not null, details text not null default '', icon text not null default 'code', sort int not null default 0, created_at timestamptz not null default now());
create table public.projects (id uuid primary key default gen_random_uuid(), title text not null, client text not null default '', category text not null default '', summary text not null default '', result text not null default '', image_url text, video_url text, featured boolean not null default true, sort int not null default 0, created_at timestamptz not null default now());
create table public.testimonials (id uuid primary key default gen_random_uuid(), name text not null, role text not null default '', company text not null default '', quote text not null, video_url text, sort int not null default 0, created_at timestamptz not null default now());
create table public.site_settings (key text primary key, value text not null default '');
create table public.leads (id uuid primary key default gen_random_uuid(), name text not null, email text not null, company text, service text, budget text, timeline text, message text not null, consent boolean not null default false, created_at timestamptz not null default now());

grant select on public.services, public.projects, public.testimonials, public.site_settings to anon, authenticated;
grant insert, update, delete on public.services, public.projects, public.testimonials, public.site_settings to authenticated;
grant select, delete on public.leads to authenticated;
grant all on public.services, public.projects, public.testimonials, public.site_settings, public.leads to service_role;

alter table public.services enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;
alter table public.leads enable row level security;

create policy "public read" on public.services for select using (true);
create policy "public read" on public.projects for select using (true);
create policy "public read" on public.testimonials for select using (true);
create policy "public read" on public.site_settings for select using (true);
create policy "admin write" on public.services for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin write" on public.projects for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin write" on public.testimonials for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin write" on public.site_settings for all to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin read leads" on public.leads for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "admin delete leads" on public.leads for delete to authenticated using (public.has_role(auth.uid(),'admin'));

insert into public.services(slug,title,summary,details,icon,sort) values
('mobile-app-development','Mobile app development','Native-quality iOS and Android apps built with React Native, Flutter and Swift — from MVP to App Store in weeks, not quarters.','Product discovery, UX/UI, cross-platform engineering, offline-first sync, payments, push notifications, App Store and Google Play release, and long-term maintenance under a B2B contract.','smartphone',1),
('web-apps-saas','Web apps & SaaS platforms','Scalable SaaS products, client portals and internal tools engineered for performance, security and conversion.','React, Next.js, TanStack, Node.js and Python backends, multi-tenant architecture, Stripe billing, role-based access, analytics and integrations with your ERP or CRM.','layout',2),
('ai-automation','AI & machine learning','Applied AI that pays for itself: LLM assistants, document automation, computer vision and predictive models in production.','Use-case audits, RAG and agent systems, fine-tuning, MLOps, data pipelines and EU AI Act–aware delivery with your data kept in the EU.','sparkles',3),
('cloud-devops-consulting','Cloud, DevOps & platform engineering','Reliable, cost-efficient infrastructure on AWS, GCP and Azure with CI/CD, Kubernetes and observability built in.','Cloud migration, Terraform, Kubernetes, platform teams, SRE, FinOps cost reduction and fractional CTO consulting for scale-ups.','cloud',4);

insert into public.projects(title,client,category,summary,result,sort) values
('Wealth app for a European fintech','Fintech scale-up · Milano','Mobile app','Cross-platform investment app with real-time portfolio tracking, PSD2 bank sync and biometric login.','4.8★ store rating · 60k users in 6 months',1),
('AI analytics platform','Manufacturing group · Bologna','AI & SaaS','LLM-powered analytics dashboard that turns production data into daily decisions for plant managers.','-32% reporting time · ROI in 4 months',2),
('Cloud migration & platform','Logistics company · Roma','Cloud / DevOps','Migration of legacy monolith to Kubernetes on AWS with full CI/CD and observability.','-41% infrastructure cost · 99.95% uptime',3);

insert into public.testimonials(name,role,company,quote,sort) values
('Client name','CTO','Fintech scale-up','A senior team that behaves like an in-house product department. They shipped our app on time and challenged us on every decision that mattered.',1),
('Client name','Operations Director','Manufacturing group','The AI tooling paid for itself within one quarter. Clear contracts, clear communication, zero surprises.',2);

insert into public.site_settings(key,value) values ('hero_video_url',''),('contact_email','hamdysassy7@gmail.com'),('whatsapp','');