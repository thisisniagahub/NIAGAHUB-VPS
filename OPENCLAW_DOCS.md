# 🦞 OPENCLAW VPS DOCUMENTATION

> **Version**: 1.0.0 | **Updated**: 2026-02-04  
> **Official Docs**: <https://docs.openclaw.ai/>  
> **Status**: CRITICAL FOR NIAGABOT VPS

---

## 📖 WHAT IS OPENCLAW?

OpenClaw adalah messaging gateway yang menghubungkan AI agents dengan pelbagai platform messaging.

```
WhatsApp / Telegram / Discord / iMessage
                │
                ▼
    ┌───────────────────────────┐
    │         Gateway           │
    │   ws://127.0.0.1:18789    │
    │    (loopback-only)        │
    └───────────┬───────────────┘
                │
    ├─ CLI (openclaw …)
    ├─ Chat UI (Dashboard)
    ├─ macOS/iOS/Android apps
    └─ AI Agents via RPC
```

---

## 🚀 QUICK START

```bash
# Install
npm install -g openclaw@latest

# Setup wizard
openclaw onboard --install-daemon

# Pair WhatsApp
openclaw channels login

# Start gateway
openclaw gateway --port 18789

# Health check
openclaw doctor
```

---

## ✨ FEATURES

### Messaging Channels

| Channel | Technology | Support |
|---------|------------|---------|
| 📱 **WhatsApp** | Baileys (WhatsApp Web) | DMs + Groups |
| ✈️ **Telegram** | grammY | DMs + Groups |
| 🎮 **Discord** | discord.js | DMs + Guilds |
| 🧩 **Mattermost** | Plugin | Bot token |
| 💬 **iMessage** | imsg CLI | macOS only |

### AI Features

| Feature | Description |
|---------|-------------|
| 🤖 Agent bridge | Pi (RPC mode) with tool streaming |
| ⏱️ Streaming | Block streaming + Telegram draft |
| 🧠 Multi-agent | Route to isolated agents per user |
| 🔐 OAuth | Anthropic (Claude) + OpenAI (ChatGPT) |
| 💬 Sessions | Direct chats → shared main session |
| 👥 Groups | Mention-based activation |
| 📎 Media | Images, audio, documents |
| 🎤 Voice | Optional transcription |

---

## ⚙️ CONFIGURATION

**File**: `~/.openclaw/openclaw.json`

### Basic Config

```json
{
  "channels": {
    "whatsapp": {
      "allowFrom": ["+601169416694"],
      "groups": {
        "*": { "requireMention": true }
      }
    }
  },
  "messages": {
    "groupChat": {
      "mentionPatterns": ["@openclaw"]
    }
  }
}
```

### Gateway Ports

| Port | Service |
|------|---------|
| 18789 | WebSocket (main) |
| 18793 | Canvas host (HTTP) |

---

## 📚 DOCUMENTATION LINKS

### Getting Started

- [Getting Started](https://docs.openclaw.ai/start/getting-started)
- [Wizard (onboard)](https://docs.openclaw.ai/start/wizard)
- [Pairing](https://docs.openclaw.ai/start/pairing)
- [Help & Troubleshooting](https://docs.openclaw.ai/help)

### Configuration

- [Configuration](https://docs.openclaw.ai/gateway/configuration)
- [Configuration Examples](https://docs.openclaw.ai/gateway/configuration-examples)
- [Multi-agent Routing](https://docs.openclaw.ai/concepts/multi-agent)
- [Security](https://docs.openclaw.ai/gateway/security)

### Channels

- [Telegram](https://docs.openclaw.ai/channels/telegram)
- [Discord](https://docs.openclaw.ai/channels/discord)
- [Mattermost](https://docs.openclaw.ai/channels/mattermost)
- [iMessage](https://docs.openclaw.ai/channels/imessage)
- [Groups](https://docs.openclaw.ai/concepts/groups)

### Tools & Skills

- [Slash Commands](https://docs.openclaw.ai/tools/slash-commands)
- [Skills](https://docs.openclaw.ai/tools/skills)
- [Skills Config](https://docs.openclaw.ai/tools/skills-config)

### Automation

- [Cron Jobs](https://docs.openclaw.ai/automation/cron-jobs)
- [Webhooks](https://docs.openclaw.ai/automation/webhook)
- [Gmail Hooks](https://docs.openclaw.ai/automation/gmail-pubsub)

### Platforms

- [macOS App](https://docs.openclaw.ai/platforms/macos)
- [iOS App](https://docs.openclaw.ai/platforms/ios)
- [Android App](https://docs.openclaw.ai/platforms/android)
- [Windows (WSL2)](https://docs.openclaw.ai/platforms/windows)
- [Linux](https://docs.openclaw.ai/platforms/linux)

### Media

- [Images](https://docs.openclaw.ai/nodes/images)
- [Audio](https://docs.openclaw.ai/nodes/audio)
- [Streaming](https://docs.openclaw.ai/concepts/streaming)

### Advanced

- [Multiple Gateways](https://docs.openclaw.ai/gateway/multiple-gateways)
- [Remote Access](https://docs.openclaw.ai/gateway/remote)
- [Discovery](https://docs.openclaw.ai/gateway/discovery)
- [RPC Adapters](https://docs.openclaw.ai/reference/rpc)
- [Workspace Templates](https://docs.openclaw.ai/reference/templates/AGENTS)

---

## 🔧 COMMON COMMANDS

```bash
# Gateway
openclaw gateway                     # Start gateway
openclaw gateway --port 18789       # Custom port
openclaw gateway --bind tailnet     # Tailnet access

# Channels
openclaw channels login             # Pair WhatsApp
openclaw channels status            # Check status

# Messages
openclaw message send --target +601xx --message "Hello"

# Diagnostics
openclaw doctor                     # Health check
```

---

## 🌐 NETWORK MODEL

- **One Gateway per host** (recommended)
- **Loopback-first**: `ws://127.0.0.1:18789`
- **Nodes**: Connect via LAN/tailnet/SSH
- **Canvas host**: HTTP on port 18793
- **Remote**: SSH tunnel or tailnet/VPN

---

## 🔗 RELATED DOCS

- [COMPANY_INDEX.md](file:///G:/NIAGAHUB-VPS/COMPANY_INDEX.md) - Business docs
- [LABS_INDEX.md](file:///G:/NIAGAHUB-VPS/LABS_INDEX.md) - Labs apps
- [company/09-OPERATIONS/OPENCLAW-SETUP.md](file:///G:/NIAGAHUB-VPS/company/09-OPERATIONS/OPENCLAW-SETUP.md) - Local setup guide

---

**END OF OPENCLAW DOCS**
