# Supabase Setup

## 1. Create a project

Go to [app.supabase.com](https://app.supabase.com) and create a new project.

## 2. Run the migration

Open the **SQL Editor** in your Supabase project and paste the contents of
`migrations/001_initial_schema.sql`, then click **Run**.

This creates:
- `children` table with RLS
- `exercises` table with RLS
- `streaks` table with RLS

## 3. Configure environment variables

Copy `.env.local.example` to `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Find these values in your Supabase project under **Settings → API**.

## 4. Enable email auth

In Supabase: **Authentication → Providers → Email** — ensure it is enabled.

For development, disable email confirmation: **Authentication → Settings →
Confirm email** → turn off.

## Data security

All tables use Row Level Security (RLS). Parents can only access data belonging
to their own children. Children's writing is never exposed to other users.
