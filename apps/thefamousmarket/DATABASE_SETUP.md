# Database Setup & Migration Guide

The platform has been upgraded to use **PostgreSQL (Supabase)** as the primary database, unifying both "The Famous Market" and "NiagaBot" into a single data source.

## 1. Supabase Project Setup

1. Create a new project on [Supabase.com](https://supabase.com).
2. Go to **Project Settings** -> **Database**.
3. Copy the connection strings.

## 2. Environment Variables

Update `apps/thefamousmarket/.env` with your Supabase credentials:

```env
# Connect to Supabase Transaction Pooler (Port 6543)
DATABASE_URL="postgres://postgres.xxxx:password@aws-0-region.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Connect to Supabase Session Pooler / Direct (Port 5432)
DIRECT_URL="postgres://postgres.xxxx:password@aws-0-region.supabase.com:5432/postgres"
```

## 3. Apply the Schema (Tables)

Run this command to create the tables in Supabase based on our Prisma schema:

```bash
cd apps/thefamousmarket
npx prisma db push
```

## 4. Create NiagaBot Functions (CRITICAL)

Prisma only manages tables. NiagaBot relies on specific **stored procedures** (RPC functions) to manage the job queue. You must add these manually.

1. Go to Supabase Dashboard -> **SQL Editor**.
2. Copy and Paste the content from `apps/niagabot/supabase-schema.sql`.
    * **Note**: You can skip the table creation parts if `prisma db push` already created them, BUT it is safer to just run the **Functions** section of that file.
    * Specifically, look for the section `-- HELPER FUNCTIONS` (around line 176) and run everything below it.

## 5. Verify NiagaBot Connection

Update `apps/niagabot/.env` (or `apps/niagabot/worker/.env`) to matches your Supabase credentials:

```env
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_KEY="your-service-role-key" 
# Use SERVICE ROLE key for the worker, strictly server-side
```

## 6. (Optional) Migrate Data

If you have critical data in `dev.db` (SQLite):

1. We recommend starting fresh for stability.
2. If data is needed, use a tool like `pgloader` or export/import via CSV/JSON.
