-- ============================================
-- NiagaBot Multi-App Multi-Tenant Schema
-- ============================================
-- Run this in Supabase SQL Editor
-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
-- ============================================
-- 1. APPS TABLE
-- ============================================
-- Each app (TheFamousMarket, App2, etc.)
CREATE TABLE IF NOT EXISTS apps (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    api_key TEXT UNIQUE NOT NULL DEFAULT ('app_' || encode(gen_random_bytes(24), 'hex')),
    settings JSONB DEFAULT '{}',
    webhook_url TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);
-- Index for API key lookup
CREATE INDEX IF NOT EXISTS idx_apps_api_key ON apps(api_key);
-- ============================================
-- 2. TENANTS TABLE
-- ============================================
-- Customers/users of each app
CREATE TABLE IF NOT EXISTS tenants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    app_id UUID REFERENCES apps(id) ON DELETE CASCADE,
    external_id TEXT,
    -- ID from the app's own user system
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    plan TEXT DEFAULT 'free',
    -- free | pro | enterprise
    settings JSONB DEFAULT '{}',
    metadata JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(app_id, external_id)
);
-- Indexes
CREATE INDEX IF NOT EXISTS idx_tenants_app_id ON tenants(app_id);
CREATE INDEX IF NOT EXISTS idx_tenants_phone ON tenants(phone);
-- ============================================
-- 3. JOBS TABLE
-- ============================================
-- Task queue for workers
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    app_id UUID REFERENCES apps(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES tenants(id) ON DELETE
    SET NULL,
        -- Job definition
        channel TEXT NOT NULL,
        -- 'whatsapp' | 'telegram' | 'web'
        action TEXT NOT NULL,
        -- 'research' | 'analyze' | 'chat' | 'scrape' etc.
        payload JSONB NOT NULL DEFAULT '{}',
        -- Status tracking
        status TEXT DEFAULT 'pending',
        -- pending | processing | done | failed | cancelled
        priority INTEGER DEFAULT 0,
        -- Higher = more priority
        -- Results
        result JSONB,
        error TEXT,
        -- Retry handling
        attempts INTEGER DEFAULT 0,
        max_attempts INTEGER DEFAULT 3,
        last_error TEXT,
        -- Timestamps
        created_at TIMESTAMPTZ DEFAULT now(),
        started_at TIMESTAMPTZ,
        completed_at TIMESTAMPTZ,
        updated_at TIMESTAMPTZ DEFAULT now()
);
-- Indexes for queue operations
CREATE INDEX IF NOT EXISTS idx_jobs_status ON jobs(status);
CREATE INDEX IF NOT EXISTS idx_jobs_app_status ON jobs(app_id, status);
CREATE INDEX IF NOT EXISTS idx_jobs_pending ON jobs(status, priority DESC, created_at ASC)
WHERE status = 'pending';
-- ============================================
-- 4. CONVERSATIONS TABLE
-- ============================================
-- Chat history per channel
CREATE TABLE IF NOT EXISTS conversations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    app_id UUID REFERENCES apps(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES tenants(id) ON DELETE
    SET NULL,
        channel TEXT NOT NULL,
        channel_user_id TEXT NOT NULL,
        -- WhatsApp number or Telegram user ID
        -- Conversation state
        is_active BOOLEAN DEFAULT true,
        context JSONB DEFAULT '{}',
        -- Conversation context/memory
        created_at TIMESTAMPTZ DEFAULT now(),
        updated_at TIMESTAMPTZ DEFAULT now(),
        UNIQUE(app_id, channel, channel_user_id)
);
CREATE INDEX IF NOT EXISTS idx_conversations_lookup ON conversations(app_id, channel, channel_user_id);
-- ============================================
-- 5. MESSAGES TABLE
-- ============================================
-- Individual messages in conversations
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL,
    -- 'user' | 'assistant' | 'system'
    content TEXT NOT NULL,
    metadata JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON messages(conversation_id, created_at);
-- ============================================
-- 6. OAUTH_CONNECTIONS TABLE
-- ============================================
-- OAuth tokens (encrypted in production)
CREATE TABLE IF NOT EXISTS oauth_connections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tenant_id UUID REFERENCES tenants(id) ON DELETE CASCADE,
    provider TEXT NOT NULL,
    -- 'google' | 'microsoft' | 'github'
    access_token TEXT,
    -- Encrypt in production!
    refresh_token TEXT,
    -- Encrypt in production!
    expires_at TIMESTAMPTZ,
    scopes TEXT [],
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(tenant_id, provider)
);
-- ============================================
-- 7. USAGE_METRICS TABLE
-- ============================================
-- Track usage for billing
CREATE TABLE IF NOT EXISTS usage_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    app_id UUID REFERENCES apps(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES tenants(id) ON DELETE
    SET NULL,
        metric_type TEXT NOT NULL,
        -- 'api_call' | 'message' | 'tokens' | 'scrape'
        value INTEGER DEFAULT 1,
        metadata JSONB DEFAULT '{}',
        created_at TIMESTAMPTZ DEFAULT now()
);
-- Partitioned by month for performance (optional)
CREATE INDEX IF NOT EXISTS idx_usage_app_type_date ON usage_metrics(app_id, metric_type, created_at);
-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE oauth_connections ENABLE ROW LEVEL SECURITY;
ALTER TABLE usage_metrics ENABLE ROW LEVEL SECURITY;
-- Service role can do everything
CREATE POLICY "Service role full access on apps" ON apps FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access on tenants" ON tenants FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access on jobs" ON jobs FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access on conversations" ON conversations FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access on messages" ON messages FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access on oauth_connections" ON oauth_connections FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role full access on usage_metrics" ON usage_metrics FOR ALL USING (auth.role() = 'service_role');
-- ============================================
-- HELPER FUNCTIONS
-- ============================================
-- Function to claim next pending job
CREATE OR REPLACE FUNCTION claim_next_job(worker_id TEXT) RETURNS TABLE(
        job_id UUID,
        app_id UUID,
        action TEXT,
        payload JSONB
    ) LANGUAGE plpgsql AS $$
DECLARE claimed_job jobs %ROWTYPE;
BEGIN -- Atomically claim the next pending job
UPDATE jobs
SET status = 'processing',
    started_at = now(),
    attempts = attempts + 1,
    updated_at = now()
WHERE id = (
        SELECT id
        FROM jobs
        WHERE status = 'pending'
        ORDER BY priority DESC,
            created_at ASC
        LIMIT 1 FOR
        UPDATE SKIP LOCKED
    )
RETURNING * INTO claimed_job;
IF claimed_job.id IS NOT NULL THEN RETURN QUERY
SELECT claimed_job.id,
    claimed_job.app_id,
    claimed_job.action,
    claimed_job.payload;
END IF;
END;
$$;
-- Function to complete a job
CREATE OR REPLACE FUNCTION complete_job(
        job_id UUID,
        job_result JSONB DEFAULT NULL,
        job_error TEXT DEFAULT NULL
    ) RETURNS VOID LANGUAGE plpgsql AS $$ BEGIN
UPDATE jobs
SET status = CASE
        WHEN job_error IS NULL THEN 'done'
        ELSE 'failed'
    END,
    result = job_result,
    error = job_error,
    completed_at = now(),
    updated_at = now()
WHERE id = job_id;
END;
$$;
-- ============================================
-- INITIAL DATA
-- ============================================
-- Insert TheFamousMarket as first app
INSERT INTO apps (name, slug, api_key, settings)
VALUES (
        'TheFamousMarket',
        'thefamousmarket',
        'tfm_' || encode(gen_random_bytes(24), 'hex'),
        '{"channels": ["whatsapp", "telegram", "web"], "features": ["research", "analyze", "scrape"]}'::jsonb
    ) ON CONFLICT (slug) DO NOTHING;
-- ============================================
-- VIEWS
-- ============================================
-- Active jobs view
CREATE OR REPLACE VIEW active_jobs AS
SELECT j.*,
    a.name as app_name,
    t.name as tenant_name
FROM jobs j
    LEFT JOIN apps a ON j.app_id = a.id
    LEFT JOIN tenants t ON j.tenant_id = t.id
WHERE j.status IN ('pending', 'processing');
-- Usage summary per app
CREATE OR REPLACE VIEW usage_summary AS
SELECT app_id,
    metric_type,
    date_trunc('day', created_at) as date,
    SUM(value) as total
FROM usage_metrics
GROUP BY app_id,
    metric_type,
    date_trunc('day', created_at)
ORDER BY date DESC;