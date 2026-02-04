# 🤖 NiagaBot AI Research Report

> **NiagaBot** = AI Assistant **powered by NIAGAHUB**

**Comprehensive documentation untuk NiagaBot AI Assistant**

---

## 📋 Executive Summary

**NiagaBot** (powered by NIAGAHUB) = **Personal AI Assistant** yang sangat powerful dengan ciri-ciri:

- **Always-on Gateway** - WebSocket control plane pada port 18789
- **Multi-channel messaging** - WhatsApp, Telegram, Discord, Slack, iMessage, Signal, MS Teams
- **AI Model agnostic** - Anthropic, OpenAI, Google, Venice, dan banyak lagi
- **Skills system** - Bundled + workspace skills
- **Browser automation** - CDP-based Chrome/Brave control
- **Cron scheduler** - Background scheduled tasks
- **Memory system** - Markdown files + vector search
- **Voice Wake** - Wake word detection (hands-free)
- **Talk Mode** - Real-time voice conversation
- **Canvas** - Agent-editable HTML workspace
- **Multi-Agent** - Multiple personas on single gateway
- **Sub-Agents** - Background task spawning

---

## 🚀 Getting Started

### Prerequisites

```
- Node.js >= 22
- pnpm (package manager)
- Anthropic/OpenAI/Google API key
```

### Installation

```bash
# Install CLI globally
pnpm add -g niagabot

# Run onboarding wizard + install daemon
niagabot onboard --install-daemon

# Start gateway
niagabot gateway
```

### First-time Setup

1. `niagabot onboard` - Wizard untuk setup config
2. Configure model provider (Anthropic recommended)
3. Setup channels (WhatsApp/Telegram)
4. Gateway auto-starts sebagai service

---

## 🌐 Gateway Architecture

### What It Is

- **Always-on process** yang owns the Baileys/Telegram connection
- **WebSocket control plane** pada port 18789
- Runs sampai stopped; exits non-zero on fatal errors so supervisor restarts

### How to Run

```bash
# Local (development)
niagabot gateway

# Production (daemon)
niagabot onboard --install-daemon
```

### Gateway Port Family

| Port | Service |
|------|---------|
| 18789 | Gateway WebSocket |
| 18791 | Browser Control |
| 18792 | Browser Relay |

### Key Config (`~/.niagabot/niagabot.json`)

```jsonc
{
  "gateway": {
    "port": 18789,
    "host": "127.0.0.1"
  }
}
```

---

## 📱 Channels

### WhatsApp (Web Channel)

**Quick Setup:**

```bash
niagabot configure --section whatsapp
# Scan QR code yang terpapar
```

**Architecture:**

- Uses **Baileys** library (WhatsApp Web protocol)
- Gateway owns the connection
- Persistent auth stored in `~/.niagabot/whatsapp/`

**Two Modes:**

1. **Personal account** - Your existing WhatsApp number
2. **Dedicated number** - New SIM for bot-only use

### Telegram (Bot API)

**Quick Setup:**

```bash
# Get bot token from @BotFather
niagabot configure --section telegram
# Paste bot token
```

**Features:**

- Long-polling atau webhook mode
- Inline keyboard support
- Media handling (images, audio, video)
- Group chat filtering

**Config:**

```jsonc
{
  "telegram": {
    "botToken": "123456:ABC-DEF...",
    "allowedUsers": ["123456789"],  // Telegram user IDs
    "allowGroups": false
  }
}
```

### Other Channels

- **Discord** - Bot token, slash commands
- **Slack** - App manifest, socket mode
- **iMessage** - macOS only, AppleScript bridge
- **Signal** - Signal-cli integration
- **MS Teams** - Plugin-based (`@niagabot/msteams`)

---

## 🔧 Tools

### Tool Groups (Shorthands)

```
group:runtime  → exec, bash, process
group:fs       → read, write, edit, apply_patch
group:sessions → sessions_list, sessions_history, sessions_send, sessions_spawn
group:memory   → memory_search, memory_get
group:web      → web_search, web_fetch
group:ui       → browser, canvas
group:automation → cron, gateway
group:messaging  → message
group:nodes      → nodes
group:niagabot   → all built-in tools
```

### Key Tools

#### `exec` - Run shell commands

```jsonc
{
  "command": "ls -la",        // required
  "yieldMs": 10000,           // auto-background after timeout
  "background": false,        // immediate background
  "timeout": 1800,            // kill after N seconds
  "elevated": false,          // run on host (sandbox bypass)
  "host": "sandbox | gateway | node"
}
```

#### `web_search` - Brave Search API

```jsonc
{
  "query": "latest AI news",  // required
  "count": 5                  // max 10
}
```

> Requires `BRAVE_API_KEY` environment variable

#### `web_fetch` - Fetch URL content

```jsonc
{
  "url": "https://example.com",  // required
  "extractMode": "markdown",     // or "text"
  "maxChars": 10000
}
```

#### `process` - Manage background processes

- `list` - List running processes
- `poll` - Get new output and exit status
- `log` - Get output lines (offset/limit)
- `write` - Send input to process
- `kill` - Terminate process

---

## 🧠 Memory System

### Memory Files (Markdown)

```
~/.niagabot/workspace/
├── MEMORY.md              # Curated long-term memory
└── memory/
    ├── 2026-01-01.md      # Daily log (append-only)
    ├── 2026-01-02.md
    └── ...
```

### When to Write Memory

| Type | Destination |
|------|-------------|
| Decisions, preferences, facts | `MEMORY.md` |
| Day-to-day notes, context | `memory/YYYY-MM-DD.md` |
| User says "remember this" | Write immediately! |

### Vector Memory Search

- **Hybrid search** - BM25 + vector embeddings
- **Gemini embeddings** - native support
- **SQLite-vec** - local acceleration
- **Tools:** `memory_search`, `memory_get`

### Automatic Memory Flush

- Triggers before context window compaction
- Saves durable memories to daily log
- Silent by default (NO_REPLY)

---

## 🖥️ Browser Automation

### What You Get

- Separate browser profile named `niagabot` (orange accent)
- Deterministic tab control (list/open/focus/close)
- Agent actions (click/type/drag/select)
- Snapshots, screenshots, PDFs

### Quick Start

```bash
# Check status
niagabot browser --browser-profile niagabot status

# Start browser
niagabot browser --browser-profile niagabot start

# Open URL
niagabot browser --browser-profile niagabot open https://example.com

# Take snapshot
niagabot browser --browser-profile niagabot snapshot
```

### Profiles

| Profile | Description |
|---------|-------------|
| `niagabot` | Managed, isolated browser (no extension) |
| `chrome` | Extension relay to system browser |
| `work` | Custom profile (configurable) |
| `remote` | Remote CDP endpoint |

### Config Example

```jsonc
{
  "browser": {
    "enabled": true,
    "defaultProfile": "niagabot",
    "color": "#FF4500",
    "headless": false,
    "profiles": {
      "niagabot": { "cdpPort": 18800, "color": "#FF4500" },
      "work": { "cdpPort": 18801, "color": "#0066CC" },
      "remote": { "cdpUrl": "http://10.0.0.42:9222" }
    }
  }
}
```

---

## ⏰ Cron Jobs (Scheduler)

### Overview

- Runs inside Gateway (not inside model)
- Jobs persist under `~/.niagabot/cron/`
- Two execution styles: **Main session** atau **Isolated**

### Quick Examples

```bash
# One-shot reminder
niagabot cron add \
  --name "Reminder" \
  --at "2026-02-01T16:00:00Z" \
  --session main \
  --system-event "Check the cron docs draft" \
  --wake now \
  --delete-after-run

# Recurring morning brief
niagabot cron add \
  --name "Morning brief" \
  --cron "0 7 * * *" \
  --tz "America/Los_Angeles" \
  --session isolated \
  --message "Summarize overnight updates." \
  --deliver \
  --channel slack \
  --to "channel:C1234567890"
```

### Concepts

| Setting | Options |
|---------|---------|
| Schedule | `--at` (one-shot), `--every`, `--cron` |
| Session | `main` (heartbeat), `isolated` (dedicated turn) |
| Payload | `systemEvent`, `agentTurn` |

---

## 🧩 Skills

### Locations & Precedence

1. **Per-agent skills** - `agents.list[].skills`
2. **Workspace skills** - `<workspace>/.niagabot/skills/`
3. **Global skills** - `~/.niagabot/skills/`
4. **Bundled skills** - `<niagabot>/skills/`

### Skill Structure

```
skills/
└── my-skill/
    ├── SKILL.md           # Instructions (required)
    ├── scripts/           # Helper scripts
    ├── examples/          # Reference implementations
    └── resources/         # Additional files
```

### NiagaHub Skills (Install + Sync)

```bash
# Install skill from ClawHub
niagabot skills install <skill-name>

# Sync all skills
niagabot skills sync
```

### Security Notes

- Skills can contain executable code
- Audit before installing third-party skills
- Workspace skills override bundled

---

## 🪝 Hooks

### What Are Hooks?

- Run inside Gateway when agent events fire
- Lifecycle events: `/new`, `/reset`, `/stop`
- Different from Webhooks (external HTTP)

### Use Cases

- Save memory snapshot when session resets
- Audit trail of commands
- Trigger follow-up automation
- Write files to agent workspace

### Getting Started

```jsonc
{
  "hooks": {
    "onNew": "echo 'New session started'",
    "onReset": "echo 'Session reset'",
    "onStop": "echo 'Session stopped'"
  }
}
```

---

## 🔌 Plugins (Extensions)

### Available Official Plugins

| Plugin | Package |
|--------|---------|
| Voice Call | `@niagabot/voice-call` |
| Zalo Personal | `@niagabot/zalouser` |
| Matrix | `@niagabot/matrix` |
| Nostr | `@niagabot/nostr` |
| Zalo | `@niagabot/zalo` |
| MS Teams | `@niagabot/msteams` |

### Provider Auth Plugins (Bundled)

- `google-antigravity-auth` - Google Antigravity OAuth
- `google-gemini-cli-auth` - Gemini CLI OAuth
- `qwen-portal-auth` - Qwen OAuth
- `github-copilot` - VS Code Copilot Proxy

### Quick Start

```bash
# List plugins
niagabot plugins list

# Install plugin
niagabot plugins install @niagabot/voice-call

# Enable plugin
niagabot plugins enable voice-call
```

### Plugin Capabilities

- Gateway RPC methods
- Gateway HTTP handlers
- Agent tools
- CLI commands
- Background services
- Config validation
- Skills (via manifest)
- Auto-reply commands

---

## 🖧 Nodes (Remote Hosts)

### What Are Nodes?

- Remote machines yang can execute commands for agent
- macOS companion app atau headless node host

### Pairing

```bash
# List devices waiting for approval
niagabot devices list

# Approve device
niagabot devices approve <requestId>

# Check node status
niagabot nodes status

# Describe specific node
niagabot nodes describe --node <idOrNameOrIp>
```

### Remote Execution

```jsonc
{
  "tool": "exec",
  "host": "node",
  "node": "my-macbook"
}
```

---

## 🤖 Model Providers

### Supported Providers

- **Anthropic** (recommended) - Claude Sonnet 4, Opus 4
- **OpenAI** - GPT-4o, o1
- **Google** - Gemini 2.5 Pro, Flash
- **Venice** - Privacy-focused AI (highlighted)
- **DeepSeek** - DeepSeek-V3
- **xAI** - Grok
- **Qwen** - Qwen-Max

### Quick Start

```bash
niagabot configure --section provider
# Select provider and enter API key
```

### Config Example

```jsonc
{
  "providers": {
    "anthropic": {
      "apiKey": "sk-ant-..."
    },
    "openai": {
      "apiKey": "sk-..."
    },
    "google": {
      "apiKey": "AIza..."
    }
  },
  "model": {
    "default": "claude-sonnet-4-20250514"
  }
}
```

### Transcription Providers

- OpenAI Whisper
- Google Speech-to-Text
- Local (whisper.cpp)

---

## 🔐 Security Considerations

### Tool Permissions

```jsonc
{
  "tools": {
    "allow": ["group:fs", "browser"],
    "deny": ["exec"]
  }
}
```

### Sandbox

- Agent runs in isolated sandbox by default
- `elevated: true` bypasses sandbox (requires explicit config)
- `host=gateway` runs on gateway host
- `host=node` runs on remote node

### Best Practices

1. Limit tool access dengan allowlist
2. Review third-party skills before installing
3. Use separate WhatsApp number for bots
4. Enable Telegram `allowedUsers` filter
5. Audit exec approvals regularly

---

## 🎙️ Voice Wake

### Overview

Wake word detection untuk hands-free activation.

### Architecture

- **Gateway-Managed** - Global list of wake word triggers
- **Per-Device Control** - Each node can toggle detection
- **Persistence** - `~/.niagabot/settings/voicewake.json`

### Configuration

```jsonc
{
  "voicewake": {
    "enabled": true,
    "triggers": ["niagabot", "computer", "jarvis"],
    "sensitivity": 0.5
  }
}
```

### Commands

```bash
# Enable on node
niagabot voicewake enable

# Set wake word
niagabot voicewake set-trigger "niagabot"
```

---

## 🗣️ Talk Mode

### Overview

Continuous voice conversation dengan real-time streaming.

### Flow

```
Listen → Think → Speak → Listen...
```

### Features

- **Streaming Speech** - ElevenLabs for low-latency audio
- **Visual Overlay** (macOS) - Shows state (Listening/Thinking/Speaking)
- **Interruptible** - Stops speaking if user starts talking
- **Multi-language** - Supports transcription in multiple languages

### Configuration

```jsonc
{
  "talkMode": {
    "enabled": true,
    "transcription": "whisper",
    "tts": "elevenlabs",
    "voice": "rachel",
    "interrupt": true
  }
}
```

---

## 🎨 Canvas (Agent-Editable HTML)

### Overview

Visual workspace untuk dynamic content generated by agent.

### Architecture

- **WKWebView-based** (macOS) - Renders HTML/CSS/JS
- **Custom Scheme** - `openclaw-canvas://<session>/<path>`
- **Port 18793** - Dedicated canvas server

### A2UI Commands (Agent-to-UI)

Agents can send granular JSON commands to update UI:

```jsonc
{
  "a2ui": {
    "action": "replace",
    "selector": "#content",
    "html": "<div>New content</div>"
  }
}
```

### Use Cases

- Data visualizations
- Interactive dashboards  
- Form builders
- Real-time charts

---

## 🔀 Multi-Agent Routing

### Overview

Multiple distinct agents on single Gateway.

### Features

- **Isolation** - Each agent has own workspace, state, auth profiles
- **Routing Rules** - Patterns determine which agent handles messages
- **Scaling** - One Gateway hosts several specialized personas

### Configuration

```jsonc
{
  "agents": {
    "list": [
      {
        "id": "default",
        "name": "NiagaBot",
        "workspace": "~/.niagabot/workspace"
      },
      {
        "id": "market-analyst",
        "name": "Market Bot",
        "workspace": "~/.niagabot/workspaces/market",
        "routing": {
          "channels": ["telegram:market_group"]
        }
      }
    ]
  }
}
```

### Routing Patterns

| Pattern | Description |
|---------|-------------|
| `channel:*` | Route by channel type |
| `sender:*` | Route by sender ID |
| `keyword:*` | Route by message content |

---

## 🤖 Sub-Agents

### Overview

Background sessions untuk long-running tasks.

### Primary Goals

- Parallelize research/slow tool work
- Non-blocking main interaction
- Dedicated session per task

### Session IDs

```
agent:<id>:subagent:<uuid>
```

### Slash Commands

```bash
/subagents             # List all sub-agents
/subagents list        # Same as above
/subagents stop <id>   # Stop specific sub-agent
/subagents stop all    # Stop all
/subagents log <id>#   # View logs (with limit)
/subagents info <id>   # Show metadata
/subagents send <id>   # Send message to sub-agent
```

### Tool Usage

```jsonc
{
  "tool": "subagent_spawn",
  "task": "Research competitor pricing",
  "announce": true,        // Report back when done
  "background": true
}
```

### Use Cases

- Deep research tasks
- Long-running scraping
- Background monitoring
- Parallel data processing

---

## 📊 Integration Architecture for NiagaHub / TheFamousMarket

### Recommended Setup

```
┌─────────────────────────────────────────────────────────────┐
│                     YOUR SYSTEM                              │
│                                                              │
│  ┌────────────────────┐          ┌────────────────────────┐ │
│  │   NiagaBot Gateway │◄────────►│ NiagaHub/TheFamousMarket│ │
│  │    (port 18789)    │  WS API  │     (Next.js Apps)     │ │
│  │                    │          │                        │ │
│  └─────────┬──────────┘          └────────────────────────┘ │
│            │                                                 │
│            ▼                                                 │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                        CHANNELS                          ││
│  │   WhatsApp • Telegram • Discord • Slack                  ││
│  └─────────────────────────────────────────────────────────┘│
│                                                              │
│  ┌─────────────────────────────────────────────────────────┐│
│  │                        FEATURES                          ││
│  │   AI Analysis • Browser Automation • Cron Jobs           ││
│  │   Memory Search • Skills • Plugins                       ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Integration Points

1. **WebSocket API** - Connect to Gateway on `ws://localhost:18789`
2. **Cron Jobs** - Schedule automated content analysis
3. **Skills** - Custom skills untuk market-specific tasks
4. **Channels** - Auto-post ke WhatsApp/Telegram
5. **Memory** - Store user preferences, decisions

---

## 📝 Next Steps

### Untuk NiagaHub / TheFamousMarket Integration

1. **Setup NiagaBot Gateway**

   ```bash
   cd niagabot
   pnpm install
   niagabot onboard --install-daemon
   # NiagaBot uses niagabot CLI under the hood
   ```

2. **Configure API Key**
   - Guna Anthropic atau Google Gemini
   - Set dalam `~/.niagabot/niagabot.json`

3. **Setup Channels**
   - WhatsApp untuk marketing
   - Telegram untuk notifications

4. **Create Custom Skills**
   - Market analysis skill
   - Content generation skill
   - Trading signals skill

5. **Connect NiagaHub Apps**
   - WebSocket client ke NiagaBot Gateway
   - API integration untuk AI analysis
   - TheFamousMarket, NiagaOS, etc.

---

## 📚 References

- [Getting Started](https://docs.niagabot.ai/start/getting-started)
- [Gateway](https://docs.niagabot.ai/gateway)
- [WhatsApp](https://docs.niagabot.ai/channels/whatsapp)
- [Telegram](https://docs.niagabot.ai/channels/telegram)
- [Tools](https://docs.niagabot.ai/tools)
- [Memory](https://docs.niagabot.ai/concepts/memory)
- [Browser](https://docs.niagabot.ai/browser)
- [Cron](https://docs.niagabot.ai/cron)
- [Plugins](https://docs.niagabot.ai/plugins)
- [Skills](https://docs.niagabot.ai/skills)
- [Providers](https://docs.niagabot.ai/providers)
