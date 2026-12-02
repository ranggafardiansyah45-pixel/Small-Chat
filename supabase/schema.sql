-- Starter schema for Small Chat. Review and enable RLS policies before production.
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'User',
  avatar_url text,
  status_text text default '',
  created_at timestamptz not null default now()
);
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  title text,
  is_group boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.conversation_members (
  conversation_id uuid references public.conversations(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'member',
  joined_at timestamptz not null default now(),
  primary key(conversation_id,user_id)
);
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid references auth.users(id) on delete set null,
  content text,
  message_type text not null default 'text' check(message_type in ('text','voice','image','file','system')),
  media_path text,
  created_at timestamptz not null default now(),
  edited_at timestamptz,
  deleted_at timestamptz
);
create index if not exists messages_conversation_created_idx on public.messages(conversation_id,created_at desc);
create table if not exists public.call_sessions (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations(id) on delete cascade,
  caller_id uuid references auth.users(id) on delete set null,
  callee_id uuid references auth.users(id) on delete set null,
  call_type text not null check(call_type in ('audio','video')),
  status text not null default 'ringing' check(status in ('ringing','accepted','rejected','ended','missed')),
  started_at timestamptz not null default now(),
  ended_at timestamptz
);
-- RLS is intentionally not enabled in this starter until membership-based policies are added.
-- Do not deploy this schema to production without securing every table and Storage bucket.
