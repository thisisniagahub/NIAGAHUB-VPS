# 🧠 NiagaBot Multi-App Architecture Research

## Problem Statement

**User Situation:**

- **TheFamousMarket** - F&B Affiliate Research Platform (deployed on Vercel)
- **1-2 additional apps** - akan guna NiagaBot juga
- **NiagaBot** = OpenClaw gateway (WhatsApp Baileys + Telegram)
- **Auth**: OAuth Google-Antigravity (bukan API keys)
- **Target**: 1k users across all apps

---

## 🔬 Competing Hypotheses

### Hypothesis A: Single Shared Gateway

```
┌─────────────────────────────────────────────────────────────┐
│                    1 NiagaBot Gateway                        │
│              (WhatsApp + Telegram semua)                     │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐       │
│   │ App 1   │  │ App 2   │  │ App 3   │  │ App 4   │       │
│   │TheFamous│  │ Future  │  │ Future  │  │ Future  │       │
│   └─────────┘  └─────────┘  └─────────┘  └─────────┘       │
└─────────────────────────────────────────────────────────────┘
```

| Pros | Cons |
|------|------|
| ✅ Paling murah (1 VPS) | ❌ Single point of failure |
| ✅ Mudah maintain | ❌ WhatsApp issue = semua down |
| ✅ Shared memory/context | ❌ Resource contention |
| ✅ 1 codebase | ❌ Harder to isolate tenants |

**Confidence: 60%** - Bagus untuk MVP, tapi risky untuk production.

---

### Hypothesis B: Separate Gateway per Channel

```
┌─────────────────────────────────────────────────────────────┐
│   Gateway Profile A          │   Gateway Profile B          │
│   (WhatsApp Baileys)         │   (Telegram)                 │
│   Port: 18789                │   Port: 19001                │
│   ┌───────────────────────┐  │   ┌───────────────────────┐ │
│   │ All Apps → WhatsApp   │  │   │ All Apps → Telegram   │ │
│   └───────────────────────┘  │   └───────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

| Pros | Cons |
|------|------|
| ✅ WA crash ≠ TG down | ❌ Slightly more complex |
| ✅ Better fault isolation | ❌ 2 processes to manage |
| ✅ Can scale independently | ❌ More memory usage |
| ✅ OpenClaw supports this | ✅ Actually recommended! |

**Confidence: 85%** - Ini yang ChatGPT recommend dan align dengan OpenClaw docs.

---

### Hypothesis C: Separate Gateway per App

```
┌────────────────┐  ┌────────────────┐  ┌────────────────┐
│ Gateway App 1  │  │ Gateway App 2  │  │ Gateway App 3  │
│ TheFamousMarket│  │   Future App   │  │   Future App   │
│ Port: 18789    │  │   Port: 19001  │  │   Port: 19201  │
└────────────────┘  └────────────────┘  └────────────────┘
```

| Pros | Cons |
|------|------|
| ✅ Maximum isolation | ❌ Paling mahal (3x resources) |
| ✅ Per-app SLA | ❌ 3x maintenance |
| ✅ Different configs | ❌ Overkill untuk 1k users |
| ✅ Can charge premium | ❌ WhatsApp 1 session per gateway |

**Confidence: 40%** - Overkill untuk sekarang, consider bila ada "premium" app.

---

## 🏆 Recommended Architecture (Hypothesis B+)

### Hybrid: Channel-Split + Multi-Tenant Routing

```
                        ┌─────────────────────────────────────┐
                        │           VERCEL                     │
                        │  ┌─────────┐ ┌─────────┐ ┌─────────┐│
                        │  │TheFamous│ │  App 2  │ │  App 3  ││
                        │  │ Market  │ │Dashboard│ │Dashboard││
                        │  └────┬────┘ └────┬────┘ └────┬────┘│
                        └───────┼───────────┼───────────┼─────┘
                                │           │           │
                                ▼           ▼           ▼
                        ┌─────────────────────────────────────┐
                        │          SUPABASE                    │
                        │  ┌─────────────────────────────────┐│
                        │  │ Tables: apps, tenants, jobs,    ││
                        │  │ oauth_tokens, usage_metrics     ││
                        │  │ RLS: tenant isolation enforced  ││
                        │  └─────────────────────────────────┘│
                        └──────────────────┬──────────────────┘
                                           │
                    ┌──────────────────────┴──────────────────────┐
                    ▼                                              ▼
┌───────────────────────────────────┐    ┌───────────────────────────────────┐
│      HOSTINGER VPS (8GB/4vCPU)    │    │      SCALING (Future Optional)    │
│  ┌─────────────────────────────┐  │    │  ┌─────────────────────────────┐  │
│  │   NiagaBot Gateway A        │  │    │  │   Worker VPS (4GB/2vCPU)    │  │
│  │   (WhatsApp Baileys)        │  │    │  │   Extra workers bila perlu  │  │
│  │   Port: 18789               │  │    │  └─────────────────────────────┘  │
│  └─────────────────────────────┘  │    └───────────────────────────────────┘
│  ┌─────────────────────────────┐  │
│  │   NiagaBot Gateway B        │  │
│  │   (Telegram Bot)            │  │
│  │   Port: 19001               │  │
│  └─────────────────────────────┘  │
│  ┌─────────────────────────────┐  │
│  │   Workers + Redis           │  │
│  │   (Job Processing)          │  │
│  └─────────────────────────────┘  │
└───────────────────────────────────┘
```

---

## 📊 Cost Analysis

### Option 1: Minimal (MVP)

| Component | Cost/month |
|-----------|------------|
| Hostinger VPS 4GB | ~$10 |
| Supabase Free | $0 |
| Vercel Free | $0 |
| **Total** | **~$10/month** |

### Option 2: Production Ready (Recommended)

| Component | Cost/month |
|-----------|------------|
| Hostinger VPS 8GB | ~$20 |
| Supabase Pro (optional) | $25 |
| Vercel Pro (optional) | $20 |
| **Total** | **$20-65/month** |

### Option 3: Scaled (1k+ active users)

| Component | Cost/month |
|-----------|------------|
| Main VPS 8GB | ~$20 |
| Worker VPS 4GB | ~$10 |
| Supabase Pro | $25 |
| Vercel Pro | $20 |
| **Total** | **~$75/month** |

---

## 🔌 Integration Pattern Decision

### Pattern A: WebSocket to NiagaBot ❌

```javascript
// TheFamousMarket connects directly to NiagaBot Gateway
const ws = new WebSocket('ws://niagabot:18789');
```

- ❌ Requires gateway always running
- ❌ Complex error handling
- ❌ Tight coupling

### Pattern B: ALL Through NiagaBot OAuth ✅ (REQUIRED)

```javascript
// ALL AI calls go through NiagaBot Gateway
// Gateway handles OAuth Google-Antigravity
const result = await fetch('http://niagabot:18789/api/process', {
  method: 'POST',
  body: JSON.stringify({ action: 'chat', payload: { message } })
});
```

- ✅ NO API keys needed
- ✅ OAuth billing through Google account
- ✅ Centralized control
- ✅ Persistent memory across channels

**Flow:**

```
TheFamousMarket Web → NiagaBot Gateway → OAuth Google-Antigravity
WhatsApp/Telegram  → NiagaBot Gateway → OAuth Google-Antigravity
                           ↓
                      Supabase (shared data)
```

**Why ALL Through Gateway?**

- Single auth point (OAuth)
- No API key management
- Unified billing
- Cross-channel memory

---

## 🗂️ Multi-Tenant Data Model

```sql
-- Supabase Schema for Multi-App Multi-Tenant

-- Apps (TheFamousMarket, App2, App3)
CREATE TABLE apps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  api_key TEXT UNIQUE NOT NULL,
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Tenants (Customers of each app)
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  app_id UUID REFERENCES apps(id),
  name TEXT NOT NULL,
  plan TEXT DEFAULT 'free',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Jobs (Tasks for NiagaBot to process)
CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  app_id UUID REFERENCES apps(id),
  tenant_id UUID REFERENCES tenants(id),
  channel TEXT NOT NULL, -- 'whatsapp' | 'telegram' | 'web'
  action TEXT NOT NULL,
  payload JSONB NOT NULL,
  status TEXT DEFAULT 'pending', -- pending|processing|done|failed
  result JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- OAuth Connections (Google-Antigravity tokens)
CREATE TABLE oauth_connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID REFERENCES tenants(id),
  provider TEXT NOT NULL, -- 'google'
  access_token TEXT, -- encrypted
  refresh_token TEXT, -- encrypted
  expires_at TIMESTAMPTZ,
  scopes TEXT[],
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS Policies
ALTER TABLE tenants ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE oauth_connections ENABLE ROW LEVEL SECURITY;

-- Tenant can only see their own data
CREATE POLICY tenant_isolation ON tenants
  FOR ALL USING (id = auth.jwt() ->> 'tenant_id');
```

---

## ⚡ WhatsApp Baileys Specific Considerations

### Risks

1. **Session expiry** - QR needs re-scan
2. **Rate limiting** - Too many messages = flagged
3. **Account ban** - Spam patterns = banned
4. **Reconnect loops** - Network issues

### Mitigations

```yaml
# Rate limiting config
whatsapp:
  rate_limit:
    per_user: 30/minute
    per_tenant: 100/minute
    global: 500/minute
  
  # Anti-spam
  jitter_delay: 500-1500ms # Random delay between messages
  max_burst: 5 # Max messages in quick succession
  
  # Reconnect handling
  max_retries: 3
  retry_delay: 5000ms
  notify_on_disconnect: true
```

---

## 🎯 Final Recommendations

### For TheFamousMarket (Now)

1. ✅ Keep Direct Gemini API for web AI features
2. ✅ Add NiagaBot for WhatsApp/Telegram chat interface
3. ✅ Use Supabase as shared data layer

### For 3-4 Apps (Architecture)

1. ✅ **Hypothesis B+**: Channel-split gateways
2. ✅ 1 VPS with 2 gateway profiles (WA + TG)
3. ✅ Multi-tenant via Supabase RLS
4. ✅ Async job queue pattern

### For Scaling (When Needed)

1. Add worker VPS first (cheapest scaling)
2. Consider separate gateway when app is "premium"
3. Move DB to dedicated instance at 10k+ users

---

## 📅 Implementation Roadmap

### Phase 1: MVP (Week 1)

- [ ] Setup Hostinger VPS (8GB)
- [ ] Deploy NiagaBot with 2 profiles (WA + TG)
- [ ] Create Supabase multi-tenant schema
- [ ] Connect TheFamousMarket to shared data layer

### Phase 2: Integration (Week 2)

- [ ] WhatsApp chat interface for research
- [ ] Telegram bot for quick queries
- [ ] Jobs queue for background processing

### Phase 3: Additional Apps (Week 3-4)

- [ ] App 2 dashboard + integration
- [ ] App 3 dashboard + integration
- [ ] Unified monitoring dashboard

---

## ✅ Decision Summary

| Question | Answer |
|----------|--------|
| Share gateway or separate? | **Share gateway, split by channel** |
| VPS or PaaS? | **VPS (Hostinger)** |
| Integration pattern? | **Hybrid (Direct + NiagaBot)** |
| Multi-tenant how? | **Supabase RLS + app_id routing** |
| Start spec? | **8GB RAM, 4 vCPU** |
| Estimated cost? | **$20-65/month** |

---

*Research completed: 2026-02-02*
*Confidence: 85%*
