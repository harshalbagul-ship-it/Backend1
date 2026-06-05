-- INI Farms Trade Fair CRM - Supabase starter schema
-- Roles: Manager / Sales Manager, Senior Manager / Head, Admin

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text not null,
  role text not null check (role in ('Manager / Sales Manager','Senior Manager / Head','Admin')),
  access_notes text,
  is_active boolean default true,
  created_at timestamptz default now()
);

create table if not exists events (
  id uuid primary key default gen_random_uuid(),
  event_name text not null,
  city text,
  country text,
  start_date date,
  end_date date,
  status text default 'planned',
  created_at timestamptz default now()
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  product_name text not null unique,
  product_category text,
  is_active boolean default true
);

create table if not exists customers (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  standard_name text,
  country text,
  city text,
  buyer_type text,
  priority text,
  contact_person text,
  phone text,
  email text,
  website text,
  linkedin_url text,
  previous_business_details text,
  buyer_context text,
  permission_level text default 'team',
  status text default 'active',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists allocations (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  assigned_to uuid references profiles(id),
  assigned_by uuid references profiles(id),
  purpose text,
  due_date date,
  status text default 'active',
  created_at timestamptz default now()
);

create table if not exists meetings (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id),
  customer_id uuid references customers(id),
  owner_id uuid references profiles(id),
  meeting_time timestamptz,
  location text,
  purpose text,
  priority text,
  status text default 'scheduled',
  request_behalf_to uuid references profiles(id),
  created_at timestamptz default now()
);

create table if not exists meeting_notes (
  id uuid primary key default gen_random_uuid(),
  meeting_id uuid references meetings(id) on delete set null,
  customer_id uuid references customers(id) on delete cascade,
  created_by uuid references profiles(id),
  note_title text,
  note_text text,
  ai_structured_summary text,
  negotiation_stage text,
  internal_comment text,
  status text default 'saved',
  created_at timestamptz default now()
);

create table if not exists scanned_assets (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete set null,
  meeting_id uuid references meetings(id) on delete set null,
  uploaded_by uuid references profiles(id),
  asset_type text check (asset_type in ('handwritten_note','visiting_card','photo','personal_note')),
  file_url text,
  ocr_text text,
  ai_summary text,
  matching_status text default 'pending_review',
  created_at timestamptz default now()
);

create table if not exists followups (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  meeting_id uuid references meetings(id) on delete set null,
  note_id uuid references meeting_notes(id) on delete set null,
  owner_id uuid references profiles(id),
  task_title text not null,
  task_details text,
  due_date date,
  priority text,
  status text default 'open',
  created_at timestamptz default now()
);

create table if not exists message_drafts (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  created_by uuid references profiles(id),
  channel text check (channel in ('gmail','whatsapp','email_copy')),
  draft_subject text,
  draft_body text,
  approval_status text default 'draft',
  sent_status text default 'not_sent',
  created_at timestamptz default now()
);

create table if not exists activity_history (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references customers(id) on delete cascade,
  actor_id uuid references profiles(id),
  activity_type text not null,
  activity_summary text,
  related_table text,
  related_id uuid,
  created_at timestamptz default now()
);

create table if not exists admin_upload_log (
  id uuid primary key default gen_random_uuid(),
  uploaded_by uuid references profiles(id),
  upload_type text,
  file_name text,
  total_rows int,
  inserted_rows int,
  duplicate_rows int,
  error_rows int,
  created_at timestamptz default now()
);
