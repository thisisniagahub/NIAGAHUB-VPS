# 🏗️ VPS Architecture - System Design

> **Complete architecture documentation for NiagaBot VPS deployment**

---

## 📊 System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              INTERNET                                        │
│                                                                              │
│    Users: WhatsApp | Telegram | Discord | Web                               │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CLOUDFLARE (Optional)                                │
│                                                                              │
│    DDoS Protection | CDN | SSL Termination | WAF                            │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              UFW FIREWALL                                    │
│                                                                              │
│    ✅ Allow: 22 (SSH), 80 (HTTP), 443 (HTTPS)                               │
│    ❌ Block: 18789 (Gateway - Internal Only!)                               │
└────────────────────────────────────┬────────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           VPS (Ubuntu 22.04)                                 │
│                      Hostinger VPS 2 | Singapore DC                         │
│                      8GB RAM | 4 vCPU | 100GB NVMe                          │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                         NGINX REVERSE PROXY                          │   │
│  │                         Port 80 → 443 (redirect)                    │   │
│  │                                                                      │   │
│  │   Location /api/      → proxy_pass http://127.0.0.1:18789           │   │
│  │   Location /          → proxy_pass http://127.0.0.1:3000            │   │
│  │   Location /webhook   → proxy_pass http://127.0.0.1:18789           │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                     │                                        │
│          ┌──────────────────────────┼──────────────────────────┐            │
│          │                          │                          │            │
│          ▼                          ▼                          ▼            │
│  ┌───────────────┐        ┌───────────────┐        ┌───────────────┐       │
│  │ NIAGABOT      │        │ THEFAMOUSMARKET│        │ REDIS         │       │
│  │ (DOCKER)      │        │ (DOCKER)      │        │ (DOCKER)      │       │
│  │               │        │               │        │               │       │
│  │ 127.0.0.1:    │        │ 127.0.0.1:    │        │ 127.0.0.1:    │       │
│  │     18789     │        │     3000      │        │     6379      │       │
│  └───────┬───────┘        └───────────────┘        └───────────────┘       │
│          │                                                                   │
│          │                                                                   │
│  ┌───────┴─────────────────────────────────────────────────────────────┐   │
│  │                        DOCKER NETWORK                              │   │
│  │                                                                      │   │
│  │   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐              │   │
│  │   │  WHATSAPP   │   │  TELEGRAM   │   │   DISCORD   │              │   │
│  │   │  (Baileys)  │   │  (grammY)   │   │  (Future)   │              │   │
│  │   │             │   │             │   │             │              │   │
│  │   │ +60xxxxxxxx │   │ @NiagaBot   │   │    ---      │              │   │
│  │   └─────────────┘   └─────────────┘   └─────────────┘              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                     │                                        │
│                                     ▼                                        │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                           AI MODEL LAYER                             │   │
│  │                                                                      │   │
│  │   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐              │   │
│  │   │   GEMINI    │   │   CLAUDE    │   │   GPT-4     │              │   │
│  │   │  (Primary)  │   │  (Backup)   │   │  (Optional) │              │   │
│  │   │             │   │             │   │             │              │   │
│  │   │ via OAuth   │   │ via OAuth   │   │ API Key     │              │   │
│  │   └─────────────┘   └─────────────┘   └─────────────┘              │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                            STORAGE                                   │   │
│  │                                                                      │   │
│  │   ~/.clawdbot/                                                      │   │
│  │   ├── clawdbot.json           # Configuration                       │   │
│  │   ├── credentials/                                                  │   │
│  │   │   ├── whatsapp/           # Session files                       │   │
│  │   │   └── telegram/           # Bot tokens                          │   │
│  │   ├── workspace/                                                    │   │
│  │   │   ├── MEMORY.md           # Long-term memory                    │   │
│  │   │   ├── memory/             # Daily logs                          │   │
│  │   │   └── skills/             # Custom skills                       │   │
│  │   └── agents/<id>/            # Per-session data                    │   │
│  │                                                                      │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔌 Port Architecture

| Port | Service | Binding | Access | Description |
|------|---------|---------|--------|-------------|
| `22` | SSH | `0.0.0.0` | 🌐 Public | Secure shell access |
| `80` | HTTP | `0.0.0.0` | 🌐 Public | Redirect to HTTPS |
| `443` | HTTPS | `0.0.0.0` | 🌐 Public | SSL termination (Nginx) |
| `18789` | Gateway WS | Docker | 🔒 Internal | NiagaBot WebSocket |
| `18791` | Browser CDP | Docker | 🔒 Internal | Chrome DevTools |
| `18792` | Browser Relay | Docker | 🔒 Internal | Browser relay |
| `18793` | Canvas | Docker | 🔒 Internal | HTML workspace |
| `3000` | Next.js | Docker | 🔒 Internal | Web app (TheFamousMarket) |
| `6379` | Redis | Docker | 🔒 Internal | Session cache & Job Queue |

---

## 📦 Component Details

### 1. NiagaBot Gateway (Core)

```
┌─────────────────────────────────────────────────────────────────┐
│                      NIAGABOT GATEWAY                            │
│                                                                  │
│  ┌─────────────┐   ┌─────────────┐   ┌─────────────┐           │
│  │   Router    │──▶│   Handler   │──▶│    Agent    │           │
│  │             │   │             │   │             │           │
│  │ Route msgs  │   │ Parse cmd   │   │ Execute AI  │           │
│  │ by channel  │   │ Check auth  │   │ Run skills  │           │
│  └─────────────┘   └─────────────┘   └─────────────┘           │
│         │                                     │                  │
│         └─────────────────┬───────────────────┘                  │
│                           │                                      │
│                           ▼                                      │
│                    ┌─────────────┐                               │
│                    │   Memory    │                               │
│                    │   System    │                               │
│                    │             │                               │
│                    │ Long-term   │                               │
│                    │ Short-term  │                               │
│                    │ Skills      │                               │
│                    └─────────────┘                               │
└─────────────────────────────────────────────────────────────────┘
```

**Key Features:**

- WebSocket server on port 18789
- Multi-channel message routing
- OAuth token management
- Multi-model AI support
- Persistent memory system
- Extensible skills framework

---

### 2. Channel Adapters

```
┌─────────────────────────────────────────────────────────────────┐
│                      CHANNEL ADAPTERS                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  WHATSAPP (Baileys):                                            │
│  ├── Protocol: WhatsApp Web (unofficial)                        │
│  ├── Session: QR code pairing                                   │
│  ├── Storage: ~/.clawdbot/credentials/whatsapp/                 │
│  ├── Risk: Medium (unofficial API)                              │
│  └── Features: Media, voice, groups                             │
│                                                                  │
│  TELEGRAM (grammY):                                             │
│  ├── Protocol: Telegram Bot API (official)                      │
│  ├── Session: Bot token from @BotFather                         │
│  ├── Storage: ~/.clawdbot/credentials/telegram/                 │
│  ├── Risk: Low (official API)                                   │
│  └── Features: Markdown, inline, commands                       │
│                                                                  │
│  DISCORD (Future):                                               │
│  ├── Protocol: Discord.js                                       │
│  ├── Session: Bot token from Developer Portal                   │
│  └── Status: Not yet implemented                                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

### 3. AI Model Layer

```
┌─────────────────────────────────────────────────────────────────┐
│                       AI MODEL LAYER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  PRIMARY: Google Gemini 3 Pro Thinking                          │
│  ├── Provider: google-antigravity (OAuth)                       │
│  ├── Model: gemini-3-pro-thinking                               │
│  ├── Cost: FREE (OAuth quota)                                   │
│  └── Features: 128K context, code, vision                       │
│                                                                  │
│  BACKUP: Claude 4 Opus                                          │
│  ├── Provider: anthropic-claude (OAuth)                         │
│  ├── Model: claude-4-opus                                       │
│  ├── Cost: FREE (OAuth quota)                                   │
│  └── Features: Best reasoning, safe                             │
│                                                                  │
│  OPTIONAL: OpenAI GPT-4o                                        │
│  ├── Provider: openai (API Key)                                 │
│  ├── Model: gpt-4o                                              │
│  ├── Cost: Pay-per-use                                          │
│  └── Features: Multimodal, plugins                              │
│                                                                  │
│  FALLBACK STRATEGY:                                             │
│  ┌─────┐    ┌─────┐    ┌─────┐                                 │
│  │Gemini│─X─▶│Claude│─X─▶│GPT-4│                                │
│  │     │    │     │    │     │                                 │
│  │ Try │    │ Try │    │Last │                                 │
│  │first│    │second│   │resort│                                │
│  └─────┘    └─────┘    └─────┘                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow

### Message Processing Flow

```
USER MESSAGE
     │
     ▼
┌─────────────┐
│   Channel   │  WhatsApp / Telegram / Discord
│   Adapter   │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Router    │  Identify channel, extract metadata
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Auth      │  Check if user is authorized
│   Check     │
└──────┬──────┘
       │ ✓ Authorized
       ▼
┌─────────────┐
│  Handler    │  Parse command, load context
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Agent     │  Execute AI with skills + memory
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Memory    │  Store conversation in memory
│   System    │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Response  │  Format + send back to user
│   Channel   │
└─────────────┘
```

---

## 📊 Memory Usage Analysis

```
┌─────────────────────────────────────────────────────────────────┐
│                    MEMORY USAGE BREAKDOWN                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  Node.js Runtime        ████████░░░░░░░░░░░░░░░░░░░░░░  500MB   │
│  NiagaBot Gateway       ██████████████░░░░░░░░░░░░░░░░  1.2GB   │
│  WhatsApp (Baileys)     ████████░░░░░░░░░░░░░░░░░░░░░░  400MB   │
│  Telegram (grammY)      ███░░░░░░░░░░░░░░░░░░░░░░░░░░░  100MB   │
│  Redis Cache            ████░░░░░░░░░░░░░░░░░░░░░░░░░░  150MB   │
│  System + Buffer        ████████████████░░░░░░░░░░░░░░  1.5GB   │
│  ────────────────────────────────────────────────────────────   │
│  TOTAL                  ██████████████████████████████  ~4GB    │
│                                                                  │
│  WITH BROWSER AUTOMATION:                                        │
│  Chrome/Brave           ████████████████████░░░░░░░░░░  2GB+    │
│  ────────────────────────────────────────────────────────────   │
│  TOTAL WITH BROWSER     ██████████████████████████████████ ~6GB │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔐 Security Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  LAYER 1: Network (UFW Firewall)                                │
│  ├── Default deny incoming                                      │
│  ├── Whitelist only SSH, HTTP, HTTPS                           │
│  └── Block all internal ports from public                       │
│                                                                  │
│  LAYER 2: Transport (Nginx + SSL)                               │
│  ├── Let's Encrypt SSL certificates                            │
│  ├── HTTPS redirect enforced                                    │
│  └── Security headers (HSTS, X-Frame-Options)                   │
│                                                                  │
│  LAYER 3: Application (NiagaBot)                                │
│  ├── OAuth authentication (Google Antigravity)                  │
│  ├── DM policy (allowlist/pairing mode)                         │
│  ├── Rate limiting per user                                     │
│  └── Command authorization                                      │
│                                                                  │
│  LAYER 4: System (Linux)                                        │
│  ├── Non-root user (niaga)                                      │
│  ├── SSH key authentication only                                │
│  ├── Fail2ban for brute force protection                        │
│  └── Regular security updates                                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📈 Scaling Considerations

| Users | RAM | CPU | Strategy |
|-------|-----|-----|----------|
| 1-100 | 4GB | 2 vCPU | Single instance |
| 100-500 | 8GB | 4 vCPU | Single instance + Redis |
| 500-1000 | 16GB | 8 vCPU | Multi-account WhatsApp |
| 1000+ | 32GB+ | 16 vCPU | Cluster mode + LB |

---

## 🔗 Related Documentation

- [Security Hardening →](./VPS-SECURITY.md)
- [Monitoring Setup →](./VPS-MONITORING.md)
- [Troubleshooting →](./VPS-TROUBLESHOOTING.md)
- [Quick Reference →](./VPS-QUICK-REFERENCE.md)

---

**Architecture designed for reliability, security, and scale.**
