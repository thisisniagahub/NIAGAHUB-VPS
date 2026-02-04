# NiagaBot Multi-App Deployment Plan

## Goal

Deploy NiagaBot gateway untuk 3-4 SaaS apps dengan:

- ✅ OAuth Google-Antigravity (TIADA direct API keys)
- ✅ WhatsApp Baileys + Telegram channels
- ✅ Multi-tenant isolation via Supabase
- ✅ ~$20/month budget

---

## Prerequisites

| Item | Status | Action |
|------|--------|--------|
| Hostinger VPS 8GB | ❓ | Beli/setup VPS |
| Supabase project | ❓ | Create free project |
| Telegram Bot Token | ❓ | Create via @BotFather |
| WhatsApp number | ❓ | Dedicated number |
| NiagaBot OAuth | ✅ | Already configured |

---

## Phase 1: Infrastructure (Today)

### Step 1.1: Supabase Schema

```bash
# Copy supabase-schema.sql ke Supabase SQL Editor
# Run the schema
```

**Files:** `niagabot-multiapp/supabase-schema.sql`

### Step 1.2: Test Locally (WSL)

```bash
cd /mnt/c/Users/megat/.gemini/antigravity/scratch/niagabot-multiapp
docker-compose up -d redis
cd worker && npm install && npm start
```

---

## Phase 2: Deploy to VPS

### Step 2.1: VPS Setup

```bash
# SSH ke VPS
ssh root@your-vps-ip

# Install Docker
curl -fsSL https://get.docker.com | sh

# Clone repo
git clone <repo> /opt/niagabot
cd /opt/niagabot
```

### Step 2.2: Configure Environment

```bash
cp .env.example .env
nano .env  # Fill in:
# - SUPABASE_URL
# - SUPABASE_KEY  
# - TELEGRAM_BOT_TOKEN
```

### Step 2.3: Start Services

```bash
docker-compose up -d
./scripts/health-check.sh
```

---

## Phase 3: Channel Setup

### Step 3.1: WhatsApp QR

```bash
docker logs niagabot-whatsapp
# Scan QR code dengan phone
```

### Step 3.2: Telegram Webhook

```bash
# Test bot responds
# Send /start to your bot
```

---

## Phase 4: App Integration

### Step 4.1: TheFamousMarket

Update `src/lib/ai-agent.ts` to call NiagaBot Gateway:

```typescript
const response = await fetch('http://niagabot-vps:18789/api/process', {
  method: 'POST',
  body: JSON.stringify({ action: 'research', payload: {...} })
});
```

### Step 4.2: Additional Apps

Same pattern - all through NiagaBot Gateway.

---

## Verification Checklist

- [ ] Redis running
- [ ] WhatsApp gateway healthy
- [ ] Telegram gateway healthy
- [ ] Worker processing jobs
- [ ] Supabase tables created
- [ ] TheFamousMarket can call gateway
- [ ] WhatsApp responds to message
- [ ] Telegram bot responds

---

## Rollback

If fails:

```bash
docker-compose down
# Fix issue
docker-compose up -d
```

---

## Files Ready

| File | Purpose |
|------|---------|
| `docker-compose.yml` | ✅ Orchestration |
| `supabase-schema.sql` | ✅ Database |
| `worker/index.js` | ✅ Job processor |
| `config/*.json` | ✅ Gateway configs |
| `.env.example` | ✅ Config template |

**Location:** `C:\Users\megat\.gemini\antigravity\scratch\niagabot-multiapp`

---

## Questions Before Proceed

1. VPS ready? (Hostinger/other)
2. Supabase project created?
3. Test locally first or straight to VPS?
