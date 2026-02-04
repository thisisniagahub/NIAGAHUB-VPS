# OpenClaw Comprehensive Analysis 🦞

> **Source**: <https://docs.openclaw.ai/>  
> **Analyzed**: 2026-02-02  
> **Purpose**: Deep-dive untuk NiagaBot (rebrand dari OpenClaw/Clawd)

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Core Features](#core-features)
4. [Configuration System](#configuration-system)
5. [Skills System](#skills-system)
6. [Multi-Agent Routing](#multi-agent-routing)
7. [Security Model](#security-model)
8. [Channel Integrations](#channel-integrations)
9. [Tool System](#tool-system)
10. [Memory System](#memory-system)
11. [Browser Automation](#browser-automation)
12. [CLI Reference](#cli-reference)
13. [Deployment Patterns](#deployment-patterns)
14. [Best Practices](#best-practices)

---

## Overview

### What is OpenClaw?

**OpenClaw** = AI Assistant Gateway yang connects messaging platforms ke AI models:

```
┌─────────────────────────────────────────────────────────────────────┐
│                      OPENCLAW GATEWAY                                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─────────────────────┐              ┌─────────────────────┐       │
│  │   MESSAGING LAYER   │              │     AI LAYER        │       │
│  │                     │              │                     │       │
│  │  • WhatsApp         │              │  • Anthropic Claude │       │
│  │  • Telegram         │              │  • OpenAI GPT-4     │       │
│  │  • Discord          │    Gateway   │  • Google Gemini    │       │
│  │  • Slack            │ ◄──────────▶ │  • Venice AI        │       │
│  │  • iMessage         │              │  • DeepSeek         │       │
│  │  • Signal           │              │  • xAI Grok         │       │
│  │  • MS Teams         │              │  • Local LLMs       │       │
│  │                     │              │                     │       │
│  └─────────────────────┘              └─────────────────────┘       │
│                                                                      │
│  ┌───────────────────────────────────────────────────────────┐      │
│  │                    CAPABILITY LAYER                        │      │
│  │                                                            │      │
│  │  Skills  │  Tools  │  Memory  │  Browser  │  Cron        │      │
│  │                                                            │      │
│  └───────────────────────────────────────────────────────────┘      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Value Proposition

| Benefit | Description |
|---------|-------------|
| **Always-on** | 24/7 gateway - send message anytime, it responds |
| **Multi-channel** | One AI, many platforms |
| **OAuth-first** | No API keys needed (Google Antigravity) |
| **Extensible** | Skills, tools, MCP servers |
| **Local-first** | Data stays on your machine/VPS |
| **Multi-agent** | Multiple personas, intelligent routing |

### Comparison with Alternatives

| Feature | OpenClaw | ChatGPT App | Claude iOS |
|---------|----------|-------------|------------|
| WhatsApp native | ✅ | ❌ | ❌ |
| Telegram native | ✅ | ❌ | ❌ |
| Multi-model | ✅ | ❌ | ❌ |
| Self-hosted | ✅ | ❌ | ❌ |
| Skills/Plugins | ✅ | ✅ (limited) | ❌ |
| Browser control | ✅ | ❌ | ❌ |
| File system | ✅ | ✅ | ❌ |
| Price | Free | $20/mo | $20/mo |

---

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         OPENCLAW SYSTEM                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                      GATEWAY LAYER                             │  │
│  │                  (WebSocket Server)                            │  │
│  │                                                                │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐          │  │
│  │  │ Control │  │ Message │  │  Agent  │  │ Health  │          │  │
│  │  │ Plane   │  │ Router  │  │ Manager │  │ Monitor │          │  │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘          │  │
│  │                                                                │  │
│  │  Port: 18789 (default, loopback only)                         │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                       │
│                              ▼                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                     CHANNEL ADAPTERS                           │  │
│  │                                                                │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐          │  │
│  │  │ Baileys │  │  grammY │  │discord.js│  │  Slack  │          │  │
│  │  │WhatsApp │  │Telegram │  │ Discord │  │  SDK    │          │  │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘          │  │
│  │                                                                │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐                       │  │
│  │  │iMessage │  │ Signal  │  │MS Teams │                       │  │
│  │  │ (macOS) │  │  CLI    │  │  SDK    │                       │  │
│  │  └─────────┘  └─────────┘  └─────────┘                       │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                       │
│                              ▼                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                      AGENT CORE                                │  │
│  │                                                                │  │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐          │  │
│  │  │ System  │  │Conversa-│  │  Tool   │  │Response │          │  │
│  │  │ Prompt  │  │  tion   │  │Executor │  │ Stream  │          │  │
│  │  │  Gen    │  │ Memory  │  │         │  │         │          │  │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘          │  │
│  │                                                                │  │
│  │  Skills  │  MEMORY.md  │  Workspace Files                     │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                       │
│                              ▼                                       │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    PROVIDER LAYER                              │  │
│  │                                                                │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐           │  │
│  │  │   OAuth     │  │   API Key   │  │   Local     │           │  │
│  │  │ Antigravity │  │  Providers  │  │   Ollama    │           │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘           │  │
│  │                                                                │  │
│  │  Models: claude-*, gemini-*, gpt-*, deepseek-*, etc.          │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Process Lifecycle

```
                    ┌──────────────────┐
                    │   CLI Command    │
                    │  (openclaw ...)  │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │  Load Config     │
                    │ ~/.openclaw/json │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │  Start Gateway   │
                    │   (Port 18789)   │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
    ┌────────────────┐ ┌──────────┐ ┌──────────────┐
    │ Init Channels  │ │ Init     │ │ Init Tools   │
    │ WA, TG, etc    │ │ Agents   │ │ & Skills     │
    └────────────────┘ └──────────┘ └──────────────┘
              │              │              │
              └──────────────┼──────────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │  Message Loop    │
                    │   (Forever)      │
                    └──────────────────┘
```

---

## Core Features

### 1. Messaging Integration

| Platform | Protocol | Library | Auth Method |
|----------|----------|---------|-------------|
| WhatsApp | WebSocket | Baileys | QR Code scan |
| Telegram | MTProto | grammY | Bot token |
| Discord | WebSocket | discord.js | Bot token |
| Slack | Events API | @slack/bolt | OAuth |
| iMessage | AppleScript | imsg-cli | macOS only |
| Signal | signal-cli | signal-cli | Phone link |
| MS Teams | Graph API | @microsoft/teams-js | Azure AD |

### 2. AI Provider Support

**OAuth Providers (No API key needed):**

- Google Antigravity (Claude, Gemini, GPT via unified auth)

**API Key Providers:**

| Provider | Models | Pricing |
|----------|--------|---------|
| Anthropic | claude-sonnet-4, claude-opus-4 | Pay per token |
| OpenAI | gpt-4o, o1, o1-pro | Pay per token |
| Google | gemini-2.5-pro, gemini-2.5-flash | Free tier available |
| Venice | claude-3.5, llama-3.1 | Privacy-focused |
| DeepSeek | deepseek-v3, deepseek-r1 | Very cheap |
| xAI | grok-2, grok-3 | Pay per token |
| Together | Open source models | Cheap hosting |

### 3. Tool System

Built-in tools:

| Tool Group | Tools | Purpose |
|------------|-------|---------|
| `group:fs` | read, write, list | File system ops |
| `group:web` | fetch, search | Web requests |
| `group:memory` | remember, recall | Long-term memory |
| `group:messaging` | send, schedule | Send messages |
| `browser` | navigate, click, type | Browser automation |
| `exec` | shell | Shell command exec ⚠️ |

### 4. Skills System

Skills extend agent capabilities:

```
~/.openclaw/workspace/skills/
├── my-skill/
│   ├── SKILL.md          # Required: Instructions + metadata
│   ├── scripts/          # Optional: Helper scripts
│   ├── examples/         # Optional: Usage examples
│   └── resources/        # Optional: Assets
```

**Skill Types:**

- **Bundled**: Built into OpenClaw
- **Local**: In `~/.openclaw/skills/`
- **Workspace**: In agent's workspace

### 5. Memory System

```
Workspace/
├── MEMORY.md             # Long-term memory (agent-managed)
├── memory/
│   ├── 2026-01-01.md     # Daily conversation log
│   ├── 2026-01-02.md
│   └── ...
└── CONVENTIONS.md        # User preferences (user-managed)
```

### 6. Browser Automation

CDP-based browser control:

```
Ports:
├── 18791  # Browser CDP port
├── 18792  # Browser relay port
└── 18793  # Canvas HTML workspace
```

---

## Configuration System

### Config File Location

| OS | Path |
|----|------|
| macOS | `~/.openclaw/openclaw.json` |
| Linux | `~/.openclaw/openclaw.json` |
| Windows WSL | `~/.openclaw/openclaw.json` |

### Full Configuration Schema

```jsonc
{
  // ═══════════════════════════════════════════════════════════════
  // GATEWAY
  // ═══════════════════════════════════════════════════════════════
  "gateway": {
    "port": 18789,                    // WebSocket port
    "host": "127.0.0.1",              // Bind address (loopback = secure)
    "token": null,                    // Optional auth token
    "logLevel": "info"                // debug | info | warn | error
  },

  // ═══════════════════════════════════════════════════════════════
  // AGENTS
  // ═══════════════════════════════════════════════════════════════
  "agents": {
    "defaults": {
      "workspace": "~/.openclaw/workspace",
      "sandbox": true,                // Run tools in sandbox
      "maxTurns": 100,                // Max conversation turns
      "maxTokens": 100000,            // Max context tokens
      "systemPrompt": null            // Custom system prompt
    },
    "list": [
      {
        "id": "default",              // Unique agent ID
        "name": "Assistant",          // Display name
        "workspace": "~/.openclaw/workspace"
      }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CHANNELS
  // ═══════════════════════════════════════════════════════════════
  "channels": {
    // WhatsApp Configuration
    "whatsapp": {
      "enabled": true,
      "accountId": "personal",
      "dmPolicy": "pairing",          // pairing | allowlist | open | disabled
      "allowFrom": ["+60123456789"],  // Allowed numbers (E.164 format)
      "groups": {
        "*": {                        // All groups
          "enabled": true,
          "requireMention": true      // Require @mention
        },
        "120363xxx@g.us": {           // Specific group
          "enabled": true,
          "requireMention": false
        }
      },
      "media": {
        "autoDownload": true,
        "maxSize": "10MB"
      }
    },

    // Telegram Configuration
    "telegram": {
      "enabled": true,
      "botToken": "123456:ABC-xyz...",
      "allowFrom": ["123456789"],     // Telegram user IDs
      "allowGroups": false
    },

    // Discord Configuration
    "discord": {
      "enabled": false,
      "botToken": "MTIz...",
      "clientId": "123456789",
      "guildIds": ["123456789"],
      "channelIds": ["123456789"]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PROVIDERS
  // ═══════════════════════════════════════════════════════════════
  "providers": {
    "google-antigravity": {
      "enabled": true,
      "account": "user@gmail.com"
    },
    "anthropic": {
      "enabled": false,
      "apiKey": "sk-ant-..."
    },
    "openai": {
      "enabled": false,
      "apiKey": "sk-..."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MODEL
  // ═══════════════════════════════════════════════════════════════
  "model": {
    "default": "gemini-3-pro-thinking",
    "streaming": true,
    "temperature": 0.7,
    "maxOutputTokens": 8192
  },

  // ═══════════════════════════════════════════════════════════════
  // TOOLS
  // ═══════════════════════════════════════════════════════════════
  "tools": {
    "allow": ["group:fs", "group:web", "group:memory", "browser"],
    "deny": ["exec"],
    "elevated": false                 // Sandbox bypass (dangerous!)
  },

  // ═══════════════════════════════════════════════════════════════
  // MEMORY
  // ═══════════════════════════════════════════════════════════════
  "memory": {
    "enabled": true,
    "path": "~/.openclaw/workspace/memory",
    "search": {
      "enabled": true,
      "embeddings": "gemini",
      "vectorDb": "sqlite-vec"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // BROWSER
  // ═══════════════════════════════════════════════════════════════
  "browser": {
    "enabled": true,
    "defaultProfile": "openclaw",
    "headless": true,
    "profiles": {
      "openclaw": {
        "cdpPort": 18800
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // CRON
  // ═══════════════════════════════════════════════════════════════
  "cron": {
    "enabled": true,
    "timezone": "Asia/Kuala_Lumpur"
  }
}
```

### 58 Configuration Sections

The OpenClaw docs list 58 distinct configuration sections:

```
1.  gateway.port              30. channels.slack.*
2.  gateway.host              31. channels.teams.*
3.  gateway.token             32. channels.signal.*
4.  gateway.logLevel          33. providers.google-antigravity.*
5.  agents.defaults.*         34. providers.anthropic.*
6.  agents.list[]             35. providers.openai.*
7.  agents.*.id               36. providers.google.*
8.  agents.*.name             37. providers.venice.*
9.  agents.*.workspace        38. providers.deepseek.*
10. agents.*.systemPrompt     39. providers.xai.*
11. agents.*.sandbox          40. providers.together.*
12. agents.*.maxTurns         41. providers.ollama.*
13. agents.*.maxTokens        42. model.default
14. channels.whatsapp.*       43. model.streaming
15. channels.whatsapp.enabled 44. model.temperature
16. channels.whatsapp.dmPolicy45. model.maxOutputTokens
17. channels.whatsapp.allowFrom46. tools.allow[]
18. channels.whatsapp.groups.*47. tools.deny[]
19. channels.whatsapp.media.* 48. tools.elevated
20. channels.telegram.*       49. memory.enabled
21. channels.telegram.botToken50. memory.path
22. channels.telegram.allowFrom51. memory.search.*
23. channels.telegram.allowGroups52. browser.enabled
24. channels.discord.*        53. browser.headless
25. channels.discord.botToken 54. browser.defaultProfile
26. channels.discord.clientId 55. browser.profiles.*
27. channels.discord.guildIds 56. cron.enabled
28. channels.discord.channelIds57. cron.timezone
29. channels.imessage.*       58. voice.*
```

---

## Skills System

### Skill Structure

```yaml
# SKILL.md frontmatter
---
name: my-custom-skill
description: What this skill does
version: 1.0.0
author: Your Name
tags: [automation, productivity]
---

# My Custom Skill

## When to Use
Use this skill when...

## Instructions
1. First step
2. Second step

## Examples
```code examples```
```

### Skill Locations

| Location | Priority | Use Case |
|----------|----------|----------|
| Bundled | 1 (lowest) | Default skills |
| `~/.openclaw/skills/` | 2 | Personal skills |
| `<workspace>/skills/` | 3 (highest) | Project-specific |

### Security Considerations

> [!CAUTION]
> **Skills run with agent permissions!**
>
> - Review skill code before enabling
> - Skills can execute tools (including file ops)
> - Workspace skills override local skills
> - Treat downloaded skills as untrusted code

---

## Multi-Agent Routing

### Routing Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                     MESSAGE ROUTING                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Incoming Message                                                    │
│       │                                                              │
│       ▼                                                              │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                    ROUTER                                    │   │
│  │                                                              │   │
│  │  1. Check explicit bindings                                 │   │
│  │     └─▶ Match channel + account + sender?                   │   │
│  │                                                              │   │
│  │  2. Check channel defaults                                  │   │
│  │     └─▶ Match channel default agent?                        │   │
│  │                                                              │   │
│  │  3. Use global default                                      │   │
│  │     └─▶ Route to default agent                              │   │
│  │                                                              │   │
│  └─────────────────────────────────────────────────────────────┘   │
│       │                                                              │
│       ▼                                                              │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                    AGENTS                                    │   │
│  │                                                              │   │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐                     │   │
│  │  │ Work    │  │Personal │  │ Project │                     │   │
│  │  │ Agent   │  │ Agent   │  │ Agent   │                     │   │
│  │  └─────────┘  └─────────┘  └─────────┘                     │   │
│  │                                                              │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Binding Configuration

```jsonc
{
  "agents": {
    "list": [
      { "id": "work", "name": "Work Assistant" },
      { "id": "personal", "name": "Personal Bot" }
    ]
  },
  "routing": {
    "bindings": [
      {
        "channel": "telegram",
        "agentId": "work",
        "accountId": "work-tg",
        "senderPattern": "*"
      },
      {
        "channel": "whatsapp",
        "agentId": "personal",
        "accountId": "personal",
        "senderPattern": "+60*"
      }
    ]
  }
}
```

---

## Security Model

### Threat Model

```
┌─────────────────────────────────────────────────────────────────────┐
│                      SECURITY LAYERS                                 │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Layer 1: Network                                                    │
│  ├── Gateway binds to 127.0.0.1 (loopback only)                    │
│  ├── Port 18789 NOT exposed to internet                            │
│  └── External access requires explicit config                       │
│                                                                      │
│  Layer 2: Channel                                                    │
│  ├── WhatsApp: DM pairing mode (default)                           │
│  ├── Telegram: User ID allowlist                                   │
│  └── Discord: Guild + Channel restrictions                          │
│                                                                      │
│  Layer 3: Agent                                                      │
│  ├── Sandbox mode (default: true)                                  │
│  ├── Tool allowlist/denylist                                       │
│  └── Max tokens limit                                               │
│                                                                      │
│  Layer 4: Tool                                                       │
│  ├── exec tool disabled by default                                 │
│  ├── File ops limited to workspace                                 │
│  └── Browser sandboxed via CDP                                     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### DM Security Policies

| Policy | Behavior | Use Case |
|--------|----------|----------|
| `pairing` | New senders need approval | Default, most secure |
| `allowlist` | Only whitelisted senders | Strict control |
| `open` | Anyone can message | Public bots |
| `disabled` | DMs blocked | Groups only |

### Security Audit Command

```bash
openclaw security audit

# Output:
# 🔐 Security Audit Report
# ========================
#
# ✓ DM policy: pairing (secure)
# ✓ Gateway binding: 127.0.0.1 (loopback only)
# ✓ WhatsApp allowlist: 1 number
# ✓ Telegram allowlist: 1 user
# ⚠ Browser enabled: consider disabling if not needed
# ✓ Sandbox: enabled
# ✓ exec tool: denied
#
# Score: 9/10 (Excellent)
```

### Hardening Checklist

- [ ] Gateway bound to 127.0.0.1
- [ ] UFW firewall enabled
- [ ] DM policy set to "pairing" or "allowlist"
- [ ] exec tool denied
- [ ] sandbox mode enabled
- [ ] elevated mode disabled
- [ ] SSH key authentication
- [ ] Config file permissions (chmod 600)

---

## Channel Integrations

### WhatsApp Deep Dive

**Protocol**: Baileys (WhatsApp Web multi-device)

```
Session Flow:
1. openclaw channels login
2. QR code displayed in terminal
3. Scan with WhatsApp mobile
4. Session saved to ~/.openclaw/credentials/whatsapp/
5. Gateway reconnects on restart
```

**Known Limitations:**

- Session expires after 14 days of inactivity
- Risk of ban if automated/spam behavior detected
- Group admin permissions may be needed for mentions

### Telegram Deep Dive

**Protocol**: MTProto via grammY

```
Setup Flow:
1. Create bot with @BotFather
2. Get bot token (format: 123456:ABC-xyz...)
3. Get your user ID from @userinfobot
4. Add to config: telegram.botToken + telegram.allowFrom
```

**Features:**

- Inline keyboards
- Rich message formatting
- File/media support
- Webhook or polling mode

---

## Tool System

### Tool Groups

```
group:fs
├── read_file        # Read file contents
├── write_file       # Write to file
├── list_directory   # List directory contents
├── create_directory # Create directory
└── delete_file      # Delete file

group:web
├── fetch            # HTTP GET request
├── post             # HTTP POST request
└── search           # Web search (via API)

group:memory
├── remember         # Store in MEMORY.md
├── recall           # Search MEMORY.md
└── forget           # Remove from memory

group:messaging
├── send             # Send message
├── schedule         # Schedule message
└── reply            # Reply to specific message

browser
├── navigate         # Go to URL
├── click            # Click element
├── type             # Type text
├── screenshot       # Take screenshot
└── evaluate         # Run JS
```

### Tool Configuration

```jsonc
{
  "tools": {
    // Whitelist approach
    "allow": [
      "group:fs",
      "group:web",
      "group:memory"
    ],

    // Blacklist dangerous tools
    "deny": [
      "exec",              // Shell execution
      "delete_file",       // Prevent deletions
      "browser"            // Disable browser
    ],

    // DANGEROUS: Bypass sandbox
    // Only enable if you understand the risks
    "elevated": false
  }
}
```

---

## Memory System

### Memory Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                      MEMORY SYSTEM                                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    MEMORY.md                                   │  │
│  │                 (Long-term memory)                             │  │
│  │                                                                │  │
│  │  # User Preferences                                           │  │
│  │  - Prefers concise responses                                  │  │
│  │  - Uses Malaysian English (lah, kan)                          │  │
│  │                                                                │  │
│  │  # Learned Facts                                              │  │
│  │  - User works in F&B content creation                         │  │
│  │  - Main project: TheFamousMarket                              │  │
│  │                                                                │  │
│  │  # Important Dates                                            │  │
│  │  - Birthday: March 15                                         │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    Daily Logs                                  │  │
│  │                  (Conversation history)                        │  │
│  │                                                                │  │
│  │  memory/                                                       │  │
│  │  ├── 2026-01-30.md                                            │  │
│  │  ├── 2026-01-31.md                                            │  │
│  │  ├── 2026-02-01.md                                            │  │
│  │  └── 2026-02-02.md                                            │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                    RAG Search                                  │  │
│  │                 (Semantic retrieval)                           │  │
│  │                                                                │  │
│  │  Embeddings: Gemini embedding model                           │  │
│  │  Vector DB: sqlite-vec                                         │  │
│  │  Index: Updated on each memory write                          │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Browser Automation

### Browser Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                    BROWSER ARCHITECTURE                              │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌───────────────────┐                                              │
│  │    Agent Core     │                                              │
│  │   (Tool Request)  │                                              │
│  └─────────┬─────────┘                                              │
│            │                                                         │
│            ▼                                                         │
│  ┌───────────────────┐       ┌───────────────────┐                 │
│  │   Browser Relay   │ ───── │   Canvas Server   │                 │
│  │   (Port 18792)    │       │   (Port 18793)    │                 │
│  └─────────┬─────────┘       └───────────────────┘                 │
│            │                                                         │
│            ▼                                                         │
│  ┌───────────────────┐                                              │
│  │   CDP Client      │                                              │
│  │   (Port 18800)    │                                              │
│  └─────────┬─────────┘                                              │
│            │                                                         │
│            ▼                                                         │
│  ┌───────────────────┐                                              │
│  │   Chrome/Brave    │                                              │
│  │   (Headless)      │                                              │
│  └───────────────────┘                                              │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Browser Config

```jsonc
{
  "browser": {
    "enabled": true,
    "defaultProfile": "openclaw",
    "headless": true,               // No GUI (VPS mode)
    "color": "#FF4500",             // Profile theme
    "profiles": {
      "openclaw": {
        "cdpPort": 18800
      },
      "work": {
        "cdpPort": 18801
      }
    }
  }
}
```

---

## CLI Reference

### Essential Commands

```bash
# Installation
pnpm add -g openclaw

# Onboarding
openclaw onboard                    # Setup wizard
openclaw onboard --install-daemon   # With systemd service

# Gateway
openclaw gateway                    # Start gateway (foreground)
openclaw gateway --daemon           # Start as daemon

# Doctor
openclaw doctor                     # Health check + OAuth refresh

# Status
openclaw status                     # Show status

# Channels
openclaw channels login             # Login to channels
openclaw channels logout            # Logout all channels
openclaw channels list              # List connected channels

# Agents
openclaw agents list                # List agents
openclaw agents create <id>         # Create new agent
openclaw agents switch <id>         # Switch default agent

# Security
openclaw security audit             # Run security audit
openclaw security pair <number>     # Approve sender

# Config
openclaw config edit                # Edit config in $EDITOR
openclaw config path                # Show config path
openclaw config validate            # Validate config

# Memory
openclaw memory clear               # Clear memory
openclaw memory search <query>      # Search memory

# Model
openclaw model list                 # List available models
openclaw model switch <model>       # Switch model

# Systemd (Linux)
systemctl status openclaw           # Check service
systemctl start openclaw            # Start service
systemctl stop openclaw             # Stop service
systemctl restart openclaw          # Restart service
journalctl -u openclaw -f           # Follow logs
```

---

## Deployment Patterns

### Local Development

```bash
# Run in foreground with debug logs
openclaw gateway --log-level debug
```

### VPS Production

```bash
# Install with daemon
openclaw onboard --install-daemon

# Enable auto-start
systemctl enable openclaw

# Start service
systemctl start openclaw
```

### Docker (Alternative)

```dockerfile
FROM node:22-slim
RUN npm i -g pnpm openclaw
COPY clawdbot.json /root/.openclaw/openclaw.json
EXPOSE 18789
CMD ["openclaw", "gateway"]
```

---

## Best Practices

### Security

1. **Always use pairing mode** for DMs
2. **Never expose port 18789** to internet
3. **Disable exec tool** unless absolutely needed
4. **Run security audit** regularly
5. **Use separate accounts** for different purposes

### Performance

1. **Limit maxTokens** to reduce memory usage
2. **Disable unused channels** to save resources
3. **Use headless browser** on VPS
4. **Enable streaming** for faster perceived response

### Reliability

1. **Use systemd daemon** for auto-restart
2. **Setup monitoring** (UptimeRobot, etc.)
3. **Schedule backups** of config and credentials
4. **Test OAuth refresh** regularly with `openclaw doctor`

---

## NiagaBot Mapping

| OpenClaw | NiagaBot | Notes |
|----------|----------|-------|
| `openclaw` | `clawdbot` | CLI command |
| `~/.openclaw/` | `~/.clawdbot/` | Config directory |
| `openclaw.json` | `clawdbot.json` | Config file |
| OpenClaw Gateway | NiagaBot Gateway | Same engine |
| OpenClaw docs | This document | Reference |

---

*OpenClaw Comprehensive Analysis*  
*For NiagaBot Implementation*  
*Last Updated: 2026-02-02*
