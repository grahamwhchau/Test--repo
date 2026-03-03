# Writing Practice App

A simple web-based MVP writing practice app for children aged 6–9 (UK).

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (auth + database)
- **Deployment**: Vercel-ready

## Getting Started

### 1. Set up Supabase

Follow the instructions in [`supabase/README.md`](./supabase/README.md) to:
1. Create a Supabase project
2. Run the database migration
3. Enable email authentication

### 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your Supabase project URL and anon key.

### 3. Install dependencies

```bash
npm install
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Running Tests

```bash
npm test
```

Tests cover:
- Streak calculation logic (`__tests__/streak.test.ts`)
- Exercise data integrity (`__tests__/exercises.test.ts`)

## App Structure

```
src/
├── app/
│   ├── (auth)/              # Login & register pages
│   ├── dashboard/           # Parent dashboard & child history
│   ├── exercise/[childId]/  # Exercise selection & individual exercises
│   └── actions/             # Server actions (auth, children, exercises)
├── components/
│   ├── exercises/           # 5 exercise type components + wrapper
│   ├── dashboard/           # Streak card, exercise history table
│   └── ui/                  # Reusable UI (Button, WritingBox, PageHeader)
├── lib/
│   ├── supabase/            # Supabase client (browser, server, middleware)
│   ├── exercises/           # Hardcoded exercise content
│   └── streak.ts            # Pure streak calculation logic
└── types/                   # TypeScript types
```

## UX Flow

```
Parent logs in → Select child → Choose exercise → Complete exercise → Success screen → Dashboard
```

## Exercise Types

1. **Expand the Sentence** — Expand a short sentence with adjectives, adverbs, where, and why
2. **Because Sentences** — Complete a sentence starter with "because…"
3. **5-Sentence Story Builder** — Write a structured 5-part story
4. **Picture Description** — Describe an image (3 things seen, 2 happening, 1 question)
5. **Fix the Sentence** — Identify and correct errors in a sentence

## Database Schema

See [`supabase/migrations/001_initial_schema.sql`](./supabase/migrations/001_initial_schema.sql).

Tables: `children`, `exercises`, `streaks` — all with Row Level Security.

## Deployment (Vercel)

1. Push to GitHub
2. Import in [Vercel](https://vercel.com)
3. Add environment variables: `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy
