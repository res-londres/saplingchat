create table if not exists messages (
  id bigint generated always as identity primary key,
  sender_uuid uuid default gen_random_uuid(),
  sender_id text references users(id), -- null for anon messages
  sender text not null,
  content text not null,
  created_at timestamptz default now() not null,
  deleted_at timestamptz
);

create table if not exists accounts (
  id text primary key,
  username text not null, -- last username
  password_hash text not null,
  created_at timestamptz default now() not null,
  deleted_at timestamptz
);