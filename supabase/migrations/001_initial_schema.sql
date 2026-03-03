-- ============================================================
-- Writing Practice App — Initial Schema
-- Run this in the Supabase SQL editor or via Supabase CLI
-- ============================================================

-- -------------------------------------------------------
-- CHILDREN
-- -------------------------------------------------------
create table if not exists children (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users (id) on delete cascade,
  name        text not null,
  age         integer check (age between 3 and 18),
  year_group  text,
  level       text not null default 'Beginner'
                check (level in ('Beginner', 'Developing', 'Secure')),
  created_at  timestamptz not null default now()
);

alter table children enable row level security;

-- Parents can only read/write their own children
create policy "parents_manage_own_children"
  on children
  for all
  using  (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- -------------------------------------------------------
-- EXERCISES
-- -------------------------------------------------------
create table if not exists exercises (
  id          uuid primary key default gen_random_uuid(),
  child_id    uuid not null references children (id) on delete cascade,
  type        text not null
                check (type in (
                  'expand-sentence',
                  'because-sentences',
                  'story-builder',
                  'picture-description',
                  'fix-sentence'
                )),
  prompt      text not null,
  response    jsonb not null default '{}',
  completed   boolean not null default false,
  created_at  timestamptz not null default now()
);

alter table exercises enable row level security;

-- Parents can read/write exercises that belong to their children
create policy "parents_manage_child_exercises"
  on exercises
  for all
  using (
    exists (
      select 1 from children
      where children.id = exercises.child_id
        and children.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from children
      where children.id = exercises.child_id
        and children.user_id = auth.uid()
    )
  );

-- -------------------------------------------------------
-- STREAKS
-- -------------------------------------------------------
create table if not exists streaks (
  id                   uuid primary key default gen_random_uuid(),
  child_id             uuid not null unique references children (id) on delete cascade,
  current_streak       integer not null default 0,
  total_exercises      integer not null default 0,
  last_completed_date  date,
  created_at           timestamptz not null default now()
);

alter table streaks enable row level security;

-- Parents can read/write streaks for their children
create policy "parents_manage_child_streaks"
  on streaks
  for all
  using (
    exists (
      select 1 from children
      where children.id = streaks.child_id
        and children.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from children
      where children.id = streaks.child_id
        and children.user_id = auth.uid()
    )
  );

-- -------------------------------------------------------
-- HELPFUL INDEX
-- -------------------------------------------------------
create index if not exists exercises_child_id_created_at
  on exercises (child_id, created_at desc);
