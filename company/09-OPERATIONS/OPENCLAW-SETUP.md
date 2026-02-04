# 🦞 OPENCLAW / NIAGABOT SETUP GUIDE

**Complete Installation dari A sampai Z**

---

## 📋 PREREQUISITES

```
REQUIREMENTS:
├── Node.js 18+ (LTS)
├── npm atau pnpm
├── WhatsApp account (phone number)
├── Computer always-on (atau VPS)
└── 10 minit masa
```

---

## 🚀 INSTALLATION

### Step 1: Install OpenClaw CLI

```bash
# Option A: npm (recommended)
npm install -g openclaw@latest

# Option B: pnpm
pnpm add -g openclaw@latest

# Verify installation
openclaw --version
```

### Step 2: Run Onboarding Wizard

```bash
# Interactive setup - answer the prompts
openclaw onboard

# Or with auto-install daemon (recommended)
openclaw onboard --install-daemon
```

Wizard akan setup:

- ✅ Configuration file (~/.openclaw/openclaw.json)
- ✅ Gateway token
- ✅ Service installation (auto-start)

### Step 3: Login to WhatsApp

```bash
# Show QR code for WhatsApp Web pairing
openclaw channels login
```

1. Open WhatsApp di phone
2. Go to Settings → Linked Devices
3. Scan QR code yang keluar
4. Done! WhatsApp connected.

### Step 4: Start Gateway

```bash
# Manual start (if not using daemon)
openclaw gateway

# Or check if daemon running
openclaw doctor
```

### Step 5: Open Dashboard

```
URL: http://127.0.0.1:18789
```

---

## ⚙️ CONFIGURATION

### Location

```
Windows: C:\Users\<username>\.openclaw\openclaw.json
Mac/Linux: ~/.openclaw/openclaw.json
```

### Basic Configuration

```json
{
  "providers": {
    "google-antigravity": {
      "type": "google-antigravity",
      "model": "gemini-2.5-flash"
    }
  },
  "defaultProvider": "google-antigravity",
  "channels": {
    "whatsapp": {
      "enabled": true,
      "allowFrom": ["*"],
      "groups": {
        "*": {
          "requireMention": true
        }
      }
    }
  }
}
```

### Provider Options

```json
{
  "providers": {
    "ollama": {
      "type": "ollama",
      "baseUrl": "http://localhost:11434",
      "model": "llama3.1:70b"
    },
    "anthropic": {
      "type": "anthropic",
      "model": "claude-sonnet-4-20250514"
    },
    "openai": {
      "type": "openai",
      "model": "gpt-4o"
    }
  }
}
```

### Whitelist Numbers

```json
{
  "channels": {
    "whatsapp": {
      "allowFrom": [
        "+60111234567",
        "+60129876543"
      ]
    }
  }
}
```

---

## 🔧 USEFUL COMMANDS

### Health Check

```bash
# Check system status
openclaw doctor

# Expected output:
# ✓ Gateway: running
# ✓ WhatsApp: connected
# ✓ Provider: google-antigravity
```

### Send Test Message

```bash
openclaw message send --target +60111234567 --message "Hello from OpenClaw!"
```

### View Logs

```bash
# Follow gateway logs
openclaw logs --follow
```

### Restart Gateway

```bash
# Stop
openclaw gateway stop

# Start
openclaw gateway start

# Or restart
openclaw gateway restart
```

---

## 📱 WHATSAPP FEATURES

### Direct Messages

- Auto-responds to any DM (if whitelisted)
- Sessions persist per sender

### Group Messages

- Requires @mention by default
- Can toggle with `/activation always|mention`

### Media Support

- ✅ Send/receive images
- ✅ Send/receive documents
- ✅ Voice notes (with transcription)

---

## 🔐 SECURITY

### Gateway Token

```bash
# Generate new token
openclaw gateway --generate-token

# Use token
openclaw gateway --token YOUR_TOKEN
```

### Remote Access (Tailscale)

```bash
# Bind to tailnet
openclaw gateway --bind tailnet --token YOUR_TOKEN
```

### Loopback Only (Default)

```
Gateway only listens on 127.0.0.1
Safe from external access
```

---

## 🛠️ TROUBLESHOOTING

### WhatsApp Disconnected

```bash
# Re-login
openclaw channels login

# Check status
openclaw doctor
```

### Gateway Not Starting

```bash
# Check port conflict
netstat -an | grep 18789

# Kill existing process
taskkill /F /IM node.exe  # Windows
pkill -f openclaw         # Mac/Linux

# Restart
openclaw gateway
```

### Rate Limits

```bash
# Add more OAuth accounts
openclaw doctor

# Follow prompts to add accounts
```

### Config Errors

```bash
# Validate config
openclaw config validate

# Reset to defaults
openclaw config reset
```

---

## 📊 PORTS REFERENCE

| Port | Service | Purpose |
|------|---------|---------|
| 18789 | Gateway WS | Main WebSocket |
| 18793 | Canvas Host | WebView hosting |
| 11434 | Ollama | Local AI (if used) |

---

## 🔗 RESOURCES

- Docs: <https://docs.openclaw.ai>
- GitHub: <https://github.com/openclaw/openclaw>
- Help: <https://docs.openclaw.ai/help>
- Configuration: <https://docs.openclaw.ai/gateway/configuration>

---

**SIAP! WHATSAPP BOT DAH BOLEH GUNA 🚀**
