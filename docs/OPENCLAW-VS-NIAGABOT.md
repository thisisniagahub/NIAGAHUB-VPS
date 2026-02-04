# OpenClaw vs NiagaBot - Comprehensive Comparison 🔄

> **Purpose**: Technical comparison between OpenClaw (upstream) dan NiagaBot (fork/rebrand)  
> **Last Updated**: 2026-02-02

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Relationship Overview](#relationship-overview)
3. [Branding Differences](#branding-differences)
4. [Technical Parity Analysis](#technical-parity-analysis)
5. [Configuration Mapping](#configuration-mapping)
6. [Feature Comparison Matrix](#feature-comparison-matrix)
7. [Integration Points](#integration-points)
8. [Migration Guide](#migration-guide)
9. [Use Case Recommendations](#use-case-recommendations)
10. [Future Roadmap](#future-roadmap)

---

## Executive Summary

### Key Takeaway

> **NiagaBot IS OpenClaw** with Malaysian branding and potential NIAGAHUB-specific integrations.

```
┌─────────────────────────────────────────────────────────────────────┐
│                    RELATIONSHIP DIAGRAM                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│                      ┌─────────────────┐                            │
│                      │    OPENCLAW     │                            │
│                      │  (Upstream AI   │                            │
│                      │   Gateway)      │                            │
│                      └────────┬────────┘                            │
│                               │                                      │
│                          Fork/Rebrand                                │
│                               │                                      │
│                               ▼                                      │
│                      ┌─────────────────┐                            │
│                      │   NIAGABOT      │                            │
│                      │  (Malaysian     │                            │
│                      │   Branding)     │                            │
│                      └────────┬────────┘                            │
│                               │                                      │
│                       Integration                                    │
│                               │                                      │
│                               ▼                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                     NIAGAHUB ECOSYSTEM                         │  │
│  │                                                                │  │
│  │  TheFamousMarket ◄──── NiagaBot Gateway ────► Affiliate Hub   │  │
│  │                                                                │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### TL;DR Comparison

| Aspect | OpenClaw | NiagaBot |
|--------|----------|----------|
| **CLI** | `openclaw` | `clawdbot` |
| **Config Dir** | `~/.openclaw/` | `~/.clawdbot/` |
| **Config File** | `openclaw.json` | `clawdbot.json` |
| **Documentation** | docs.openclaw.ai | This repository |
| **Core Engine** | ✓ Original | ✓ Same |
| **Branding** | Generic/English | NIAGA/Malaysian |
| **npm Package** | `openclaw` | `clawdbot` |
| **Target Market** | Global | Malaysia/NIAGAHUB |

---

## Relationship Overview

### Code Lineage

```
OpenClaw Source
      │
      │ npm i -g clawdbot
      │
      ▼
NiagaBot Binary
      │
      │ (Same codebase, different package name)
      │
      ▼
User's Machine
```

### Why Rebrand?

| Reason | Explanation |
|--------|-------------|
| **Brand Alignment** | "NiagaBot" fits NIAGAHUB ecosystem |
| **Malaysian Market** | Localized support, Bahasa Melayu docs |
| **Customization** | Future NIAGA-specific features |
| **Distribution** | Single npm package for NIAGAHUB tools |

---

## Branding Differences

### CLI Commands

| Action | OpenClaw | NiagaBot |
|--------|----------|----------|
| Install | `npm i -g openclaw` | `npm i -g clawdbot` |
| Onboard | `openclaw onboard` | `clawdbot onboard` |
| Start gateway | `openclaw gateway` | `clawdbot gateway` |
| Check health | `openclaw doctor` | `clawdbot doctor` |
| Edit config | `openclaw config edit` | `clawdbot config edit` |

### File System Paths

```
OpenClaw                          NiagaBot
========                          ========
~/.openclaw/                      ~/.clawdbot/
├── openclaw.json                 ├── clawdbot.json
├── credentials/                  ├── credentials/
│   ├── whatsapp/                 │   ├── whatsapp/
│   ├── telegram/                 │   ├── telegram/
│   └── google/                   │   └── google/
├── workspace/                    ├── workspace/
│   ├── MEMORY.md                 │   ├── MEMORY.md
│   ├── memory/                   │   ├── memory/
│   └── skills/                   │   └── skills/
└── logs/                         └── logs/
```

### Systemd Service

```
OpenClaw                          NiagaBot
========                          ========
openclaw.service                  clawdbot.service
/etc/systemd/system/openclaw.service
                                  /etc/systemd/system/clawdbot.service

# Commands
systemctl status openclaw         systemctl status clawdbot
journalctl -u openclaw -f         journalctl -u clawdbot -f
```

---

## Technical Parity Analysis

### 100% Feature Parity

As of 2026-02-02, NiagaBot maintains **complete feature parity** with OpenClaw:

```
┌─────────────────────────────────────────────────────────────────────┐
│                      FEATURE PARITY CHART                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Feature                        OpenClaw    NiagaBot    Parity      │
│  ─────────────────────────────────────────────────────────────────  │
│                                                                      │
│  MESSAGING                                                           │
│  ├── WhatsApp                      ✓           ✓         100%       │
│  ├── Telegram                      ✓           ✓         100%       │
│  ├── Discord                       ✓           ✓         100%       │
│  ├── Slack                         ✓           ✓         100%       │
│  ├── iMessage                      ✓           ✓         100%       │
│  ├── Signal                        ✓           ✓         100%       │
│  └── MS Teams                      ✓           ✓         100%       │
│                                                                      │
│  AI PROVIDERS                                                        │
│  ├── Google Antigravity            ✓           ✓         100%       │
│  ├── Anthropic                     ✓           ✓         100%       │
│  ├── OpenAI                        ✓           ✓         100%       │
│  ├── Venice AI                     ✓           ✓         100%       │
│  ├── DeepSeek                      ✓           ✓         100%       │
│  └── xAI                           ✓           ✓         100%       │
│                                                                      │
│  CAPABILITIES                                                        │
│  ├── Skills System                 ✓           ✓         100%       │
│  ├── Tool System                   ✓           ✓         100%       │
│  ├── Memory System                 ✓           ✓         100%       │
│  ├── Browser Automation            ✓           ✓         100%       │
│  ├── Multi-Agent                   ✓           ✓         100%       │
│  └── Cron Scheduling               ✓           ✓         100%       │
│                                                                      │
│  SECURITY                                                            │
│  ├── OAuth                         ✓           ✓         100%       │
│  ├── DM Policies                   ✓           ✓         100%       │
│  ├── Sandbox Mode                  ✓           ✓         100%       │
│  └── Tool Deny List                ✓           ✓         100%       │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Upstream Sync

NiagaBot should periodically sync with OpenClaw:

```bash
# Check OpenClaw updates
npm view openclaw version

# Update NiagaBot
npm update -g clawdbot
```

---

## Configuration Mapping

### Complete Config Equivalence

Every OpenClaw config option works identically in NiagaBot:

```jsonc
// ~/.clawdbot/clawdbot.json
// (Identical structure to ~/.openclaw/openclaw.json)

{
  "gateway": {
    "port": 18789,
    "host": "127.0.0.1"
  },
  "agents": {
    "list": [
      {
        "id": "niaga",
        "name": "NiagaBot",
        "workspace": "~/.clawdbot/workspace"
      }
    ]
  },
  "channels": {
    "whatsapp": {
      "enabled": true,
      "dmPolicy": "pairing"
    },
    "telegram": {
      "enabled": true,
      "botToken": "123456:ABC..."
    }
  },
  "providers": {
    "google-antigravity": {
      "enabled": true
    }
  },
  "model": {
    "default": "gemini-3-pro-thinking"
  }
}
```

### Environment Variables

```bash
# OpenClaw
OPENCLAW_CONFIG_PATH=...

# NiagaBot (equivalent)
CLAWDBOT_CONFIG_PATH=...
```

---

## Feature Comparison Matrix

### Messaging Platforms

| Platform | Protocol | OpenClaw | NiagaBot | Notes |
|----------|----------|----------|----------|-------|
| WhatsApp | Baileys | ✓ | ✓ | Same QR login |
| WhatsApp Business | Cloud API | ✓ | ✓ | Same API key |
| Telegram | grammY | ✓ | ✓ | Same bot token |
| Discord | discord.js | ✓ | ✓ | Same setup |
| Slack | Bolt | ✓ | ✓ | Same OAuth |
| iMessage | AppleScript | ✓ | ✓ | macOS only |
| Signal | signal-cli | ✓ | ✓ | Same CLI |
| MS Teams | Graph API | ✓ | ✓ | Azure AD |

### AI Models

| Provider | Models | OpenClaw | NiagaBot |
|----------|--------|----------|----------|
| Anthropic | claude-sonnet-4, claude-opus-4 | ✓ | ✓ |
| OpenAI | gpt-4o, o1, o1-pro | ✓ | ✓ |
| Google | gemini-2.5-*, gemini-3-* | ✓ | ✓ |
| Venice | claude-3.5, llama-3.1 | ✓ | ✓ |
| DeepSeek | deepseek-v3, deepseek-r1 | ✓ | ✓ |
| xAI | grok-2, grok-3 | ✓ | ✓ |
| Together | Open source models | ✓ | ✓ |
| Ollama | Local models | ✓ | ✓ |

### Built-in Tools

| Tool Group | Tools | OpenClaw | NiagaBot |
|------------|-------|----------|----------|
| `group:fs` | read, write, list, create, delete | ✓ | ✓ |
| `group:web` | fetch, post, search | ✓ | ✓ |
| `group:memory` | remember, recall, forget | ✓ | ✓ |
| `group:messaging` | send, schedule, reply | ✓ | ✓ |
| `browser` | navigate, click, type, screenshot | ✓ | ✓ |
| `exec` | shell command (dangerous) | ✓ | ✓ |

---

## Integration Points

### NIAGAHUB Ecosystem Integration

NiagaBot has **planned** integrations specific to NIAGAHUB:

```
┌─────────────────────────────────────────────────────────────────────┐
│                 NIAGAHUB INTEGRATION ARCHITECTURE                    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌───────────────────┐                                              │
│  │  NiagaBot Gateway │                                              │
│  │   (Port 18789)    │                                              │
│  └─────────┬─────────┘                                              │
│            │                                                         │
│            ├──── HTTP/WebSocket ────┐                               │
│            │                        │                                │
│            ▼                        ▼                                │
│  ┌───────────────────┐    ┌───────────────────┐                    │
│  │ TheFamousMarket   │    │   Affiliate Hub   │                    │
│  │                   │    │                   │                    │
│  │  • Research API   │    │  • Program API    │                    │
│  │  • Content Gen    │    │  • Commission     │                    │
│  │  • Analytics      │    │  • Tracking       │                    │
│  └───────────────────┘    └───────────────────┘                    │
│                                                                      │
│  Future Integrations:                                               │
│  ━━━━━━━━━━━━━━━━━━━━                                               │
│  • NIAGA CRM (customer data)                                        │
│  • NIAGA Analytics (business metrics)                               │
│  • NIAGA Payments (transaction alerts)                              │
│  • NIAGA Inventory (stock updates)                                  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### TheFamousMarket Integration

```javascript
// Example: Calling NiagaBot from TheFamousMarket

const NIAGABOT_GATEWAY = 'ws://localhost:18789';

// Send research request to bot
async function requestResearch(topic) {
  const ws = new WebSocket(NIAGABOT_GATEWAY);
  
  ws.on('open', () => {
    ws.send(JSON.stringify({
      type: 'message',
      channel: 'internal',
      content: `Research topic: ${topic}`,
      agentId: 'research-agent'
    }));
  });
  
  ws.on('message', (data) => {
    const response = JSON.parse(data);
    // Process research results
    console.log(response);
  });
}
```

### Custom Skills for NIAGAHUB

```markdown
# ~/.clawdbot/workspace/skills/niagahub/SKILL.md

---
name: niagahub-integration
description: NIAGAHUB ecosystem integration skill
version: 1.0.0
author: NIAGA Team
---

# NIAGAHUB Integration Skill

## When to Use
Use when user asks about:
- TheFamousMarket features
- Affiliate programs
- NIAGA ecosystem

## Instructions
1. Connect to TheFamousMarket API
2. Fetch relevant data
3. Summarize for user

## API Endpoints
- Research: POST /api/research
- Affiliates: GET /api/affiliates
- Analytics: GET /api/analytics
```

---

## Migration Guide

### OpenClaw → NiagaBot

If someone is already using OpenClaw and wants to switch to NiagaBot:

```bash
# 1. Backup existing config
cp -r ~/.openclaw ~/.openclaw.backup

# 2. Install NiagaBot
pnpm remove -g openclaw
pnpm add -g clawdbot

# 3. Copy config
mkdir -p ~/.clawdbot
cp ~/.openclaw/openclaw.json ~/.clawdbot/clawdbot.json

# 4. Copy credentials
cp -r ~/.openclaw/credentials ~/.clawdbot/

# 5. Copy workspace
cp -r ~/.openclaw/workspace ~/.clawdbot/

# 6. Update systemd service (if using)
sudo systemctl stop openclaw
sudo systemctl disable openclaw

# 7. Re-run onboard (updates paths)
clawdbot onboard --install-daemon

# 8. Start NiagaBot
systemctl start clawdbot
```

### NiagaBot → OpenClaw

Reverse process:

```bash
# 1. Backup
cp -r ~/.clawdbot ~/.clawdbot.backup

# 2. Install OpenClaw
pnpm remove -g clawdbot
pnpm add -g openclaw

# 3. Copy config
mkdir -p ~/.openclaw
cp ~/.clawdbot/clawdbot.json ~/.openclaw/openclaw.json

# 4. Copy rest
cp -r ~/.clawdbot/credentials ~/.openclaw/
cp -r ~/.clawdbot/workspace ~/.openclaw/

# 5. Onboard
openclaw onboard --install-daemon
```

---

## Use Case Recommendations

### When to Use OpenClaw

| Scenario | Recommendation |
|----------|----------------|
| Global users | ✓ OpenClaw |
| Generic AI assistant | ✓ OpenClaw |
| Contributing to upstream | ✓ OpenClaw |
| Following official docs | ✓ OpenClaw |

### When to Use NiagaBot

| Scenario | Recommendation |
|----------|----------------|
| NIAGAHUB ecosystem | ✓ NiagaBot |
| Malaysian market | ✓ NiagaBot |
| TheFamousMarket integration | ✓ NiagaBot |
| Bahasa Melayu support | ✓ NiagaBot |
| NIAGA-specific skills | ✓ NiagaBot |

---

## Future Roadmap

### NiagaBot Planned Features

| Phase | Feature | Status | ETA |
|-------|---------|--------|-----|
| 1 | Basic OpenClaw parity | ✅ Done | - |
| 2 | NIAGAHUB branding | ✅ Done | - |
| 3 | TheFamousMarket integration | 📋 Planned | Q1 2026 |
| 4 | NIAGA CRM hooks | 📋 Planned | Q2 2026 |
| 5 | Bahasa Melayu skills | 📋 Planned | Q2 2026 |
| 6 | Malaysian AI voice | 📋 Planned | Q3 2026 |

### Upstream Tracking

NiagaBot should maintain sync with OpenClaw:

```
OpenClaw Version    NiagaBot Version    Sync Status
================    ================    ===========
v1.0.0              v1.0.0              ✓ Synced
v1.1.0              v1.1.0              ✓ Synced
v1.2.0              v1.2.0              ✓ Synced
(current)           (current)           ✓ Synced
```

### Divergence Strategy

If NiagaBot adds NIAGA-specific features:

```
┌─────────────────────────────────────────────────────────────────────┐
│                    CODEBASE STRATEGY                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Option A: Configuration-based (Recommended)                        │
│  ─────────────────────────────────────────────                      │
│  Keep same codebase, enable NIAGA features via config:              │
│                                                                      │
│  {                                                                   │
│    "niaga": {                                                       │
│      "enabled": true,                                               │
│      "theFamousMarket": {                                           │
│        "endpoint": "http://localhost:3000/api"                      │
│      }                                                              │
│    }                                                                │
│  }                                                                   │
│                                                                      │
│  ─────────────────────────────────────────────────────────────────  │
│                                                                      │
│  Option B: Plugin System                                            │
│  ─────────────────────────                                          │
│  Create @niagahub/clawdbot-plugin package:                          │
│                                                                      │
│  npm i -g clawdbot @niagahub/clawdbot-plugin                        │
│                                                                      │
│  Plugin provides NIAGA-specific tools and skills.                   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Summary

### Key Points

1. **NiagaBot = OpenClaw rebrand** - Same engine, different branding
2. **100% feature parity** - All OpenClaw features work in NiagaBot
3. **Configuration equivalent** - Just different file paths
4. **NIAGAHUB integration** - Future value-add for Malaysian ecosystem
5. **Easy migration** - Simple file copy between the two

### Quick Reference Card

```
╔════════════════════════════════════════════════════════════════════╗
║                    QUICK REFERENCE                                  ║
╠════════════════════════════════════════════════════════════════════╣
║                                                                     ║
║  Install:      pnpm add -g clawdbot                                ║
║  Config:       ~/.clawdbot/clawdbot.json                           ║
║  Start:        clawdbot gateway                                    ║
║  Status:       systemctl status clawdbot                           ║
║  Logs:         journalctl -u clawdbot -f                           ║
║  Health:       clawdbot doctor                                     ║
║                                                                     ║
║  OpenClaw Docs: docs.openclaw.ai                                   ║
║  NiagaBot Docs: NIAGAHUB-VPS/docs/                                 ║
║                                                                     ║
╚════════════════════════════════════════════════════════════════════╝
```

---

*OpenClaw vs NiagaBot Comparison*  
*NIAGAHUB Documentation*  
*Last Updated: 2026-02-02*
