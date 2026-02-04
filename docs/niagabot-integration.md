# NiagaBot Integration Guide

> **NiagaBot** = AI Assistant **powered by NIAGAHUB**  
> **Research Date**: 2026-02-02

---

## 🎯 What is NiagaBot?

**NiagaBot** is a **Personal AI Assistant** powered by NIAGAHUB that:

- Runs locally on your machine
- Connects to multiple messaging channels
- Uses powerful AI models (Claude, GPT, Gemini, etc.)
- Provides agentic capabilities with tools

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     NIAGABOT SYSTEM                         │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                 GATEWAY (Daemon)                      │  │
│  │           WebSocket Server: 127.0.0.1:18789          │  │
│  │                                                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │  │
│  │  │  WhatsApp   │  │  Telegram   │  │   Discord   │  │  │
│  │  │  (Baileys)  │  │  (grammY)   │  │             │  │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │  │
│  │                                                       │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  │  │
│  │  │    Slack    │  │   Signal    │  │  iMessage   │  │  │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                              │
│                              ▼                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    AI MODELS                          │  │
│  │  Anthropic │ OpenAI │ Venice │ Ollama │ OpenRouter   │  │
│  └──────────────────────────────────────────────────────┘  │
│                              │                              │
│                              ▼                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                 CLIENTS (Connect via WS)              │  │
│  │  macOS App │ CLI │ Web Admin │ iOS │ Android         │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Prerequisites

| Requirement | Details |
|-------------|---------|
| **Node.js** | >= 22 |
| **pnpm** | Recommended for building from source |
| **WSL2** | Required for Windows (with systemd enabled) |

---

## 🚀 Installation (Windows WSL2)

```bash
# 1. Install WSL2 + Ubuntu
wsl --install -d Ubuntu-24.04

# 2. Enable systemd
sudo tee /etc/wsl.conf >/dev/null <<'EOF'
[boot]
systemd=true
EOF
wsl --shutdown

# 3. Clone and build niagabot
git clone https://github.com/niagabot/niagabot.git
cd niagabot
pnpm install
pnpm ui:build
pnpm build

# 4. Run onboarding wizard
niagabot onboard --install-daemon
```

---

## 🔌 Gateway WebSocket Protocol

### Connection

- **URL**: `ws://127.0.0.1:18789`
- **Frame Type**: JSON text frames
- **First Frame**: Must be `connect` request

### Request/Response Format

```typescript
// Request
{ type: "req", id: string, method: string, params: object }

// Response
{ type: "res", id: string, ok: boolean, payload | error }

// Event
{ type: "event", event: string, payload: object, seq?: number }
```

### Available Methods

| Method | Description |
|--------|-------------|
| `health` | Full health snapshot |
| `status` | Short summary |
| `send` | Send message via active channel |
| `agent` | Run an agent turn (streams events) |
| `node.list` | List paired + connected nodes |
| `node.invoke` | Invoke command on a node |

### Events

| Event | Description |
|-------|-------------|
| `agent` | Streamed tool/output from agent run |
| `presence` | Presence updates |
| `tick` | Keepalive |
| `shutdown` | Gateway exiting |

---

## 📱 Channels

### WhatsApp (Web Channel)

```json
{
  "channels": {
    "whatsapp": {
      "dmPolicy": "allowlist",
      "allowFrom": ["+601169416694"]
    }
  }
}
```

**Setup**:

1. Use a separate phone number (recommended)
2. Configure in `~/.niagabot/niagabot.json`
3. Run `niagabot channels login` to scan QR
4. Start gateway

### Telegram (Bot API)

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "botToken": "123:abc",
      "dmPolicy": "pairing"
    }
  }
}
```

**Setup**:

1. Create bot with @BotFather
2. Set token (env `TELEGRAM_BOT_TOKEN` or config)
3. Start gateway
4. Approve pairing on first DM

### Other Channels

- **Discord** - Bot token
- **Slack** - App token  
- **Signal** - Signal-CLI
- **iMessage** - macOS only
- **MS Teams** - App credentials
- **Google Chat** - Service account
- **Mattermost** - Plugin token
- **Line** - Bot credentials

---

## 🤖 Model Providers

| Provider | Model Examples | Auth Method |
|----------|---------------|-------------|
| **Anthropic** | claude-opus-4-5, claude-sonnet | API Key / Claude Code CLI |
| **OpenAI** | gpt-4o, o3-mini | API Key / Codex OAuth |
| **Venice** | llama-3.3-70b (default), claude-opus-45 | API Key |
| **OpenRouter** | Any model | API Key |
| **Ollama** | Local models | Local (no auth) |
| **Moonshot** | Kimi, Kimi Coding | API Key |
| **Amazon Bedrock** | Claude, Titan | AWS credentials |

### Set Default Model

```json
{
  "agents": {
    "defaults": {
      "model": {
        "primary": "anthropic/claude-opus-4-5"
      }
    }
  }
}
```

---

## 🛠️ Skills System

### Locations (Precedence Order)

1. **Bundled skills** - Shipped with install
2. **Managed skills** - `~/.niagabot/skills`
3. **Workspace skills** - `<workspace>/skills`

### Skill Format (SKILL.md)

```markdown
---
name: my-awesome-skill
description: Does something awesome
---

# Instructions

[Skill instructions here...]
```

### NiagaHub (Skill Marketplace)

```bash
# Install a skill
NiagaHub install <skill-slug>

# Update all skills
NiagaHub update --all
```

---

## 🌐 Web Tools

### Web Search (Brave)

```bash
niagabot configure --section web
```

Config:

```json
{
  "tools": {
    "web": {
      "search": {
        "apiKey": "your-brave-api-key"
      }
    }
  }
}
```

### Perplexity (via OpenRouter)

```json
{
  "tools": {
    "web": {
      "search": {
        "provider": "perplexity",
        "model": "perplexity/sonar"
      }
    }
  }
}
```

---

## 🔐 Security

- **DM Safety**: Pairing approvals for new contacts
- **Allowlist**: Whitelist specific phone numbers
- **Auth Token**: Gateway requires token for connections
- **Skills**: Treat third-party skills as untrusted code
- **Sandboxing**: Available for risky operations

---

## 📊 Integration with TheFamousMarket

### Option A: WebSocket Client (Recommended)

```typescript
// TheFamousMarket calls NiagaBot Gateway
const ws = new WebSocket('ws://127.0.0.1:18789');

ws.onopen = () => {
  // Connect handshake
  ws.send(JSON.stringify({
    type: 'req',
    id: 'conn-1',
    method: 'connect',
    params: {
      minProtocol: 3,
      maxProtocol: 3,
      client: {
        id: 'thefamousmarket',
        version: '1.0.0',
        platform: 'web',
        mode: 'operator'
      },
      role: 'operator',
      auth: { token: 'your-gateway-token' }
    }
  }));
};

// Run AI agent
function runAgent(prompt: string) {
  ws.send(JSON.stringify({
    type: 'req',
    id: 'agent-1',
    method: 'agent',
    params: { prompt }
  }));
}
```

### Option B: Canvas Host UI

NiagaBot has a Canvas Host at port **18793** for agent-editable HTML. Could embed widgets.

### Option C: Channel Integration

Use WhatsApp/Telegram as marketing automation:

- Auto-reply to customer inquiries
- Send content updates
- Broadcast affiliate links

---

## ✅ Key Takeaways

| Feature | Benefit for TheFamousMarket |
|---------|----------------------------|
| **Multi-channel** | WhatsApp + Telegram for marketing |
| **AI Models** | Use Claude/GPT for research analysis |
| **Skills** | Create custom "FamousMarket" skill |
| **WebSocket API** | Real-time integration |
| **Local-first** | Privacy + no API costs (Ollama) |

---

## 🚀 Next Steps

1. **Setup NiagaBot Gateway** in WSL2
2. **Configure WhatsApp/Telegram** channels
3. **Create WebSocket client** in TheFamousMarket
4. **Build custom skill** for F&B research
5. **Connect AI agent** to research page
