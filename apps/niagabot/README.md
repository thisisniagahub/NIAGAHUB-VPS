# NiagaBot Multi-App Deployment

Production-ready multi-app NiagaBot setup with WhatsApp & Telegram support.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                 HOSTINGER VPS (8GB/4vCPU)                    │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │ Gateway WA      │  │ Gateway TG      │  │ Redis Queue  │ │
│  │ (Baileys)       │  │ (Bot API)       │  │              │ │
│  │ Port: 18789     │  │ Port: 19001     │  │ Port: 6379   │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                    Workers (2-4)                         ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────┴─────────────────────────────┐
│                       SUPABASE                             │
│  apps | tenants | jobs | oauth_connections | usage        │
└───────────────────────────────────────────────────────────┘
                              ▲
                              │
┌─────────────────────────────┴─────────────────────────────┐
│                         VERCEL                             │
│  TheFamousMarket | App 2 | App 3 | Admin Dashboard        │
└───────────────────────────────────────────────────────────┘
```

## Quick Start

### 1. Clone and Setup

```bash
# On VPS
git clone <your-repo> niagabot-multiapp
cd niagabot-multiapp

# Copy and edit environment
cp .env.example .env
nano .env
```

### 2. Start Services

```bash
docker-compose up -d
```

### 3. Connect WhatsApp

```bash
# Get QR code
docker logs niagabot-whatsapp 2>&1 | grep -A 20 "QR"
```

### 4. Verify

```bash
./scripts/health-check.sh
```

## Files

| File | Purpose |
|------|---------|
| `docker-compose.yml` | Main orchestration |
| `supabase-schema.sql` | Multi-tenant database |
| `worker/` | Job processor template |
| `.env.example` | Environment template |
| `scripts/` | Utility scripts |

## Cost

- VPS 8GB: ~$20/month
- Supabase Free: $0
- Vercel Free: $0
- **Total: ~$20/month**

## Documentation

See [niagabot-multiapp-architecture.md](../brain/f6122de4-7283-461d-87e1-fdfb0efcc0d1/niagabot-multiapp-architecture.md) for full research.
