# 🧠 NIAGAHUB PROJECT MEMORY

> **For AI Agents**: READ THIS FIRST before any work!  
> **Last Updated**: 2026-02-03  
> **Owner**: Megat Shazree (@thisisniagahub)

---

## 🎯 PROJECT OVERVIEW

**NIAGAHUB CONSORTIUM** = A powerful ecosystem of 10-15 AI-powered Malaysian startup applications, interconnected via a shared core and managed by **NiagaBot App Factory**.

### Core Architecture (Monorepo)

| Layer | Path | Purpose |
|-------|------|---------|
| **Apps** | `apps/` | 10-15 Consumer & Enterprise Apps (CRM, Ads, Market, etc) |
| **Shared Core** | `packages/` | Unified UI, Database, AI Engine, and Auth packages |
| **Intelligence** | `company/` | Strategic documentation, SOPs, and Brandkit |
| **Factory** | `mcp/` | Custom MCP Server for autonomous app generation |

### Active Components

| Component | Status | Location |
|-----------|--------|----------|
| **NiagaBot (VPS)** | [/] Reconfiguring (Docker) | `/opt/niagabot/` |
| **TheFamousMarket** | ✅ Live | `apps/thefamousmarket/` |
| **Shared UI** | [NEW] Initializing | `packages/ui/` |
| **Shared Database** | [NEW] Initializing | `packages/database/` |

---

## 🤖 NIAGABOT CONFIGURATION

**Local**: WSL `~/.clawdbot/clawdbot.json`  
**VPS**: `/root/.openclaw/openclaw.json`  
**Backup**: `G:\NIAGAHUB-VPS\clawdbot-backup\`

> **NOTE**: OpenClaw = Clawdbot (sama software, nama folder berbeza)

### Current Settings

```json
{
  "gateway": { "port": 18789, "bind": "loopback" },
  "model": "google-antigravity/claude-opus-4-5-thinking",
  "channels": {
    "whatsapp": { "enabled": true, "dmPolicy": "allowlist" },
    "telegram": { "enabled": true, "botToken": "8467782656:..." }
  }
}
```

### OAuth Accounts (21 total)

- <niagahubmy@gmail.com>
- <thisisniagabot@gmail.com>
- <thisisniagahub@gmail.com>
- <megatshazree@gmail.com>
- (+ 17 more backup accounts)

### WhatsApp Bot

- **Bot Number**: `+601121112919` (linked to VPS)
- **Allowlist**: `+601168444656`, `+601169416694` (Megat's numbers)

---

## 📋 VPS IMPLEMENTATION STATUS

**Task File**: `G:\NIAGAHUB-VPS\TASK.md`

| Phase | Description | Status |
|-------|-------------|--------|
| 1-8 | VPS & Initial Apps | ✅ Foundations Ready |
| 9 | **Consortium & Factory** | [/] In Progress |

### Consortium Vision

1. **Shared Core Strategy**: Extract all complexity into `@packages/`.
2. **App Factory**: Use NiagaBot + MCP to generate new apps in minutes.
3. **10-15 Apps**: Market, CRM, Ads, Audit, Link, etc.

### Decision Made

- **VPS Provider**: Hostinger VPS KVM 2 ($8.99/mo)
- **VPS IP**: `76.13.176.142` (SSH port 22)
- **VPS Deployment**: Docker Compose + Redis
- **WhatsApp Strategy**: Baileys (personal use with anti-ban)
- **Location**: Malaysia - Kuala Lumpur DC

---

## 📁 KEY FILES TO READ

Before any work, read these files in order:

1. `G:\NIAGAHUB-VPS\TASK.md` - Master task list
2. `G:\NIAGAHUB-VPS\CONSORTIUM_MASTER_SOP.md` - Consortium Bible (READ THIS!)
3. `G:\NIAGAHUB-VPS\DOCS_ALIGNMENT_REPORT.md` - Latest audit report
4. `G:\NIAGAHUB-VPS\docs\NIAGABOT-VPS-DEPLOYMENT.md` - Deployment guide

---

## ⚠️ IMPORTANT RULES

1. **NEVER modify clawdbot config** without explicit user approval
2. **ALWAYS copy from existing data** - don't "improve" without permission
3. **Plan first, execute second** - follow TASK.md phases
4. **Use skills** - Read relevant skills before complex tasks
5. **Test everything** - Verify before notifying completion

---

## 🔧 COMMON COMMANDS

```bash
# Check NiagaBot status
wsl bash -c 'cd ~ && npx clawdbot gateway status'

# View gateway logs
wsl cat ~/.clawdbot/gateway.log

# Restart gateway
wsl bash -c 'cd ~ && npx clawdbot gateway restart'

# Refresh OAuth
wsl bash -c 'cd ~ && npx clawdbot doctor'
```

---

## 📞 USER PREFERENCES (MEGAT)

- **Language**: Malay + English mixed OK
- **Communication**: Direct, concise, no fluff
- **Workflow**: Autonomous execution, ask only when blocked
- **Quality**: 10/10 standards, enterprise-grade
- **Budget**: Prefers free/open-source with enterprise capabilities

---

## 🔗 RELATED PROJECTS

| Project | Repo | Status |
|---------|------|--------|
| TheFamousMarket | `thisisniagahub/thefamousmarket-app` | ✅ Live on Vercel |
| NiagaOS | TBD | 🔄 In progress |
| QuranPulse | TBD | 📋 Planned |

---

*This memory file persists across sessions. Update when project state changes.*
