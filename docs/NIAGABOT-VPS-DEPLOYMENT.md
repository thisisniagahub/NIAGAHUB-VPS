# NiagaBot VPS Deployment Guide 🚀

> **Complete, Comprehensive Guide untuk Deploy NiagaBot ke Production VPS**  
> Version: 2.0 | Last Updated: 2026-02-02

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [VPS Requirements](#vps-requirements)
4. [Provider Comparison](#provider-comparison)
5. [Step-by-Step Deployment](#step-by-step-deployment)
6. [Configuration Deep Dive](#configuration-deep-dive)
7. [Security Hardening](#security-hardening)
8. [Monitoring & Maintenance](#monitoring--maintenance)
9. [Troubleshooting Guide](#troubleshooting-guide)
10. [Cost Analysis](#cost-analysis)
11. [FAQ](#faq)

---

## Overview

### What is NiagaBot?

NiagaBot adalah AI Assistant Gateway yang connects messaging platforms ke AI models:

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER DEVICES                                  │
│   📱 WhatsApp  │  📱 Telegram  │  💬 Discord  │  💬 iMessage        │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     NIAGABOT GATEWAY                                 │
│                                                                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐│
│  │   Baileys   │  │   grammY    │  │ discord.js  │  │   imsg CLI  ││
│  │  WhatsApp   │  │  Telegram   │  │   Discord   │  │   iMessage  ││
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘│
│         │                │                │                │        │
│         └────────────────┴────────────────┴────────────────┘        │
│                                   │                                  │
│                          ┌───────┴───────┐                          │
│                          │  Message Bus   │                          │
│                          └───────┬───────┘                          │
│                                  │                                   │
│  ┌──────────────────────────────┴──────────────────────────────────┐│
│  │                       AGENT CORE                                 ││
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐            ││
│  │  │ Skills  │  │ Memory  │  │  Tools  │  │  Cron   │            ││
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘            ││
│  └──────────────────────────────────────────────────────────────────┘│
│                                  │                                   │
│                          ┌───────┴───────┐                          │
│                          │  AI Provider   │                          │
│                          └───────┬───────┘                          │
└──────────────────────────────────┼──────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         AI MODELS                                    │
│   🧠 Gemini  │  🧠 Claude  │  🧠 GPT-4  │  🧠 DeepSeek  │  🧠 Qwen │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Features

| Feature | Description |
|---------|-------------|
| **Always-on Gateway** | 24/7 WebSocket server pada port 18789 |
| **Multi-channel** | WhatsApp, Telegram, Discord, Slack, iMessage, Signal |
| **AI Model Agnostic** | Anthropic, OpenAI, Google, Venice, DeepSeek, xAI |
| **OAuth Auth** | No API keys needed (Google Antigravity) |
| **Skills System** | Extensible SKILL.md files |
| **Memory** | Persistent MEMORY.md + daily logs |
| **Browser Automation** | CDP-based Chrome control |
| **Cron Jobs** | Scheduled background tasks |
| **Multi-Agent** | Multiple personas on single gateway |

---

## Architecture

### Network Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                           INTERNET                                   │
└────────────────────────────┬────────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │    FIREWALL     │
                    │   (UFW/iptables)│
                    │                 │
                    │ ALLOWED:        │
                    │ - SSH (22)      │
                    │ - HTTPS (443)   │
                    │                 │
                    │ BLOCKED:        │
                    │ - 18789 (local) │
                    └────────┬────────┘
                             │
┌────────────────────────────┴────────────────────────────────────────┐
│                         VPS SERVER                                   │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    DOCKER NETWORK                             │  │
│  │                                                               │  │
│  │  ┌─────────────────┐     ┌─────────────────┐                 │  │
│  │  │    NiagaBot     │────▶│     Redis       │                 │  │
│  │  │   (Gateway)     │     │   (Sessions)    │                 │  │
│  │  │   Port 18789    │     │   Port 6379     │                 │  │
│  │  └────────┬────────┘     └─────────────────┘                 │  │
│  │           │                                                   │  │
│  │  ┌────────┴────────┐                                         │  │
│  │  │    Nginx        │                                         │  │
│  │  │  (Reverse Proxy)│                                         │  │
│  │  │   Port 80/443   │                                         │  │
│  │  └─────────────────┘                                         │  │
│  │                                                               │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │                    STORAGE                                    │  │
│  │                                                               │  │
│  │  ~/.clawdbot/                                                │  │
│  │  ├── clawdbot.json          # Main config                    │  │
│  │  ├── credentials/           # Auth tokens                    │  │
│  │  │   ├── whatsapp/          # WhatsApp sessions              │  │
│  │  │   └── telegram/          # Telegram tokens                │  │
│  │  ├── workspace/             # Agent workspace                │  │
│  │  │   ├── MEMORY.md          # Long-term memory               │  │
│  │  │   ├── memory/            # Daily logs                     │  │
│  │  │   └── skills/            # Custom skills                  │  │
│  │  └── agents/<id>/           # Per-agent data                 │  │
│  │                                                               │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Port Architecture

| Port | Service | Binding | Description |
|------|---------|---------|-------------|
| 22 | SSH | 0.0.0.0 | Secure shell access |
| 80 | HTTP | 0.0.0.0 | Nginx (redirect to HTTPS) |
| 443 | HTTPS | 0.0.0.0 | Nginx (SSL termination) |
| 18789 | Gateway WS | 127.0.0.1 | NiagaBot gateway (loopback only) |
| 18791 | Browser CDP | 127.0.0.1 | Browser control port |
| 18792 | Browser Relay | 127.0.0.1 | Browser relay port |
| 18793 | Canvas | 127.0.0.1 | Canvas HTML workspace |
| 6379 | Redis | 127.0.0.1 | Session storage |

---

## VPS Requirements

### Minimum Requirements

| Component | Minimum | Recommended | Enterprise |
|-----------|---------|-------------|------------|
| **RAM** | 4GB | 8GB | 16GB |
| **CPU** | 2 vCPU | 4 vCPU | 8 vCPU |
| **Storage** | 50GB SSD | 100GB NVMe | 200GB NVMe |
| **Bandwidth** | 1TB/mo | 2TB/mo | Unlimited |
| **OS** | Ubuntu 22.04 | Ubuntu 22.04 | Ubuntu 22.04 |

### Resource Usage Analysis

```
┌─────────────────────────────────────────────────────────────────────┐
│                    MEMORY USAGE BREAKDOWN                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Node.js Runtime        ████████░░░░░░░░░░░░░░░░░░░░░░  500MB       │
│  NiagaBot Gateway       ██████████████░░░░░░░░░░░░░░░░  1.2GB       │
│  WhatsApp (Baileys)     ████████░░░░░░░░░░░░░░░░░░░░░░  400MB       │
│  Telegram (grammY)      ███░░░░░░░░░░░░░░░░░░░░░░░░░░░  100MB       │
│  Redis                  ████░░░░░░░░░░░░░░░░░░░░░░░░░░  150MB       │
│  System + Buffer        ████████████████░░░░░░░░░░░░░░  1.5GB       │
│  ──────────────────────────────────────────────────────────────── │
│  TOTAL                  ██████████████████████████████  ~4GB        │
│                                                                      │
│  WITH BROWSER AUTOMATION:                                            │
│  Chrome/Brave           ████████████████████░░░░░░░░░░  2GB+        │
│  ──────────────────────────────────────────────────────────────── │
│  TOTAL WITH BROWSER     █████████████████████████████████  ~6GB     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Scaling Guide

| Users | RAM | CPU | Channels |
|-------|-----|-----|----------|
| 1-100 | 4GB | 2 vCPU | WA + TG |
| 100-500 | 8GB | 4 vCPU | WA + TG + Discord |
| 500-1000 | 16GB | 8 vCPU | Multi-account |
| 1000+ | 32GB | 16 vCPU | Cluster mode |

---

## Provider Comparison

### Detailed Provider Analysis

| Provider | Plan | Price/mo | RAM | vCPU | Storage | Location | Pros | Cons |
|----------|------|----------|-----|------|---------|----------|------|------|
| **Hostinger** | VPS 2 | $8.99 | 8GB | 4 | 100GB NVMe | SG/EU/US | Fast SSD, Good support | No hourly billing |
| **Contabo** | VPS S | €5.99 | 8GB | 4 | 200GB SSD | EU/US | Cheap, Large storage | EU latency |
| **Vultr** | High Freq | $12/mo | 2GB | 2 | 64GB NVMe | SG | Hourly billing, Fast | Expensive |
| **Hetzner** | CX22 | €3.79 | 4GB | 2 | 40GB | EU | Very cheap | No Asia DC |
| **DigitalOcean** | Basic | $24/mo | 4GB | 2 | 80GB | SG | Good docs | Expensive |
| **Linode** | Shared 4GB | $24/mo | 4GB | 2 | 80GB | SG | Reliable | Expensive |
| **AWS Lightsail** | 4GB | $20/mo | 4GB | 2 | 80GB | SG | AWS ecosystem | Complex |

### Malaysia-Optimized Recommendations

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LATENCY FROM MALAYSIA                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  Singapore (SG)         ████░░░░░░░░░░░░░░░░░░░░░░░░  ~20ms         │
│  Tokyo (JP)             ████████░░░░░░░░░░░░░░░░░░░░  ~80ms         │
│  Sydney (AU)            ██████████░░░░░░░░░░░░░░░░░░  ~120ms        │
│  US West                ████████████████░░░░░░░░░░░░  ~180ms        │
│  US East                ██████████████████░░░░░░░░░░  ~220ms        │
│  Europe                 ████████████████████████░░░░  ~280ms        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘

🎯 RECOMMENDATION FOR MALAYSIA:
   1st: Hostinger VPS (Singapore DC) - $8.99/mo
   2nd: Vultr High Frequency (Singapore) - $12/mo
   3rd: DigitalOcean (Singapore) - $24/mo
```

---

## Step-by-Step Deployment

### Phase 1: VPS Provisioning

#### Step 1.1: Order VPS

```bash
# Option A: Hostinger
# 1. Go to hostinger.com/vps
# 2. Select VPS 2 (8GB RAM, 4 vCPU, 100GB NVMe)
# 3. Choose location: Singapore
# 4. Choose OS: Ubuntu 22.04 64bit
# 5. Set root password (SAVE THIS!)
# 6. Complete purchase

# Option B: Vultr
# 1. Go to vultr.com
# 2. Deploy New Server
# 3. Choose Cloud Compute (High Frequency)
# 4. Location: Singapore
# 5. OS: Ubuntu 22.04 LTS
# 6. Size: 2GB / 2vCPU ($12/mo) or higher
```

#### Step 1.2: Initial SSH Access

```bash
# From your local machine (Windows PowerShell or WSL)
ssh root@YOUR_VPS_IP

# If using SSH key (recommended):
ssh -i ~/.ssh/id_rsa root@YOUR_VPS_IP

# Expected output:
# Welcome to Ubuntu 22.04.x LTS
```

### Phase 2: System Setup

#### Step 2.1: Update System

```bash
# Update package lists
apt update

# Upgrade all packages
apt upgrade -y

# Install essential tools
apt install -y \
    curl \
    wget \
    git \
    htop \
    tree \
    unzip \
    build-essential \
    ca-certificates \
    gnupg \
    lsb-release

# Set timezone (for Malaysia)
timedatectl set-timezone Asia/Kuala_Lumpur

# Verify
date
# Expected: Sun Feb  2 19:44:09 +08 2026
```

#### Step 2.2: Install Node.js 22

```bash
# Add NodeSource repository
curl -fsSL https://deb.nodesource.com/setup_22.x | bash -

# Install Node.js
apt install -y nodejs

# Verify installation
node --version
# Expected: v22.x.x

npm --version
# Expected: 10.x.x
```

#### Step 2.3: Install pnpm

```bash
# Install pnpm globally
npm install -g pnpm

# Verify
pnpm --version
# Expected: 9.x.x

# Optional: Enable corepack (alternative method)
corepack enable
corepack prepare pnpm@latest --activate
```

#### Step 2.4: Create Service User

```bash
# Create dedicated user for NiagaBot (recommended for security)
useradd -m -s /bin/bash niagabot

# Set password
passwd niagabot

# Add to sudo group (optional)
usermod -aG sudo niagabot

# Switch to niagabot user
su - niagabot

# Verify
whoami
# Expected: niagabot

pwd
# Expected: /home/niagabot
```

### Phase 3: NiagaBot Installation

#### Step 3.1: Install Clawdbot CLI

```bash
# As niagabot user
su - niagabot

# Install globally via pnpm
pnpm add -g clawdbot

# Verify installation
clawdbot --version
# Expected: x.x.x

# Check available commands
clawdbot --help
```

#### Step 3.2: Run Onboarding Wizard

```bash
# Run onboarding with daemon installation
clawdbot onboard --install-daemon

# Wizard will ask:
# 1. Workspace location → Press Enter for default (~/.clawdbot/workspace)
# 2. AI Provider → Select "google-antigravity" (OAuth, no API key)
# 3. Model → Select "gemini-3-pro-thinking" or preferred model
# 4. Install daemon? → Yes

# Wizard output:
# ✓ Created ~/.clawdbot/
# ✓ Created ~/.clawdbot/clawdbot.json
# ✓ Created ~/.clawdbot/workspace/
# ✓ Installed systemd service
```

#### Step 3.3: Configure OAuth Authentication

```bash
# Run doctor to add OAuth account
clawdbot doctor

# Follow browser auth flow:
# 1. A URL will be displayed
# 2. Open URL in your browser
# 3. Login with Google account
# 4. Authorize NiagaBot
# 5. Copy the auth code back to terminal

# Expected output:
# ✓ OAuth account added successfully
# ✓ Account ID: your-email@gmail.com
```

### Phase 4: Channel Setup

#### Step 4.1: WhatsApp Configuration

```bash
# Login to WhatsApp
clawdbot channels login

# Output:
# Scan QR code with WhatsApp mobile app:
# ┌───────────────────┐
# │ ▄▄▄▄▄ ▄ ▄ ▄▄▄▄▄  │
# │ █   █ ▄▄█▄█   █  │
# │ █▄▄▄█ ▀█▄█▄▄▄█   │
# │ ▄▄▄▄▄ ▄▄█ ▄▄▄▄▄  │
# │ █   █ █▄▄█   █   │
# │ █▄▄▄█ █▄▄█▄▄▄█   │
# └───────────────────┘

# STEPS:
# 1. Open WhatsApp on phone
# 2. Go to Settings → Linked Devices
# 3. Tap "Link a Device"
# 4. Scan the QR code

# Expected output after scanning:
# ✓ WhatsApp connected successfully
# ✓ Session saved to ~/.clawdbot/credentials/whatsapp/
```

#### Step 4.2: Telegram Configuration

```bash
# First, create bot with BotFather:
# 1. Open Telegram
# 2. Search for @BotFather
# 3. Send /newbot
# 4. Follow prompts to create bot
# 5. Copy bot token (format: 123456:ABC-xyz...)

# Get your Telegram User ID:
# 1. Search for @userinfobot
# 2. Send /start
# 3. Copy your User ID

# Edit config
nano ~/.clawdbot/clawdbot.json
```

Add Telegram config:

```jsonc
{
  "channels": {
    "telegram": {
      "enabled": true,
      "botToken": "YOUR_BOT_TOKEN_HERE",
      "allowFrom": ["YOUR_TELEGRAM_USER_ID"]
    }
  }
}
```

#### Step 4.3: Configure DM Security

```bash
nano ~/.clawdbot/clawdbot.json
```

Add security settings:

```jsonc
{
  "channels": {
    "whatsapp": {
      "enabled": true,
      "dmPolicy": "pairing",            // Require approval for new contacts
      "allowFrom": ["+601169416694"],   // Your phone number
      "groups": {
        "*": { "requireMention": true } // Require @mention in groups
      }
    },
    "telegram": {
      "enabled": true,
      "botToken": "YOUR_BOT_TOKEN",
      "allowFrom": ["YOUR_USER_ID"]
    }
  }
}
```

### Phase 5: Start Gateway

#### Step 5.1: Manual Start (Testing)

```bash
# Start gateway manually for testing
clawdbot gateway

# Output:
# [INFO] Starting NiagaBot Gateway...
# [INFO] Listening on ws://127.0.0.1:18789
# [INFO] WhatsApp connected: +601169416694
# [INFO] Telegram bot: @YourBotName

# Test by sending message to your WhatsApp/Telegram
# Press Ctrl+C to stop
```

#### Step 5.2: Daemon Start (Production)

```bash
# Exit back to root user
exit

# Check systemd service status
systemctl status clawdbot

# Enable auto-start on boot
systemctl enable clawdbot

# Start the service
systemctl start clawdbot

# View real-time logs
journalctl -u clawdbot -f

# Expected output:
# ● clawdbot.service - NiagaBot AI Gateway
#      Loaded: loaded (/etc/systemd/system/clawdbot.service; enabled)
#      Active: active (running) since Sun 2026-02-02 19:44:00 +08
```

### Phase 6: Firewall Setup

#### Step 6.1: Configure UFW

```bash
# Install UFW (if not installed)
apt install ufw -y

# Default policies
ufw default deny incoming
ufw default allow outgoing

# Allow SSH (IMPORTANT - don't lock yourself out!)
ufw allow 22/tcp

# Allow HTTP/HTTPS (for webhooks, optional)
ufw allow 80/tcp
ufw allow 443/tcp

# DO NOT expose port 18789 to internet!
# Gateway should only be accessible locally

# Enable firewall
ufw enable

# Check status
ufw status verbose

# Expected output:
# Status: active
# 
# To                         Action      From
# --                         ------      ----
# 22/tcp                     ALLOW IN    Anywhere
# 80/tcp                     ALLOW IN    Anywhere
# 443/tcp                    ALLOW IN    Anywhere
```

---

## Configuration Deep Dive

### Full Configuration Reference

```jsonc
// ~/.clawdbot/clawdbot.json
{
  // ═══════════════════════════════════════════════════════════════
  // GATEWAY SETTINGS
  // ═══════════════════════════════════════════════════════════════
  "gateway": {
    "port": 18789,              // WebSocket port
    "host": "127.0.0.1",        // Bind to loopback (secure)
    "token": null,              // Optional: auth token for remote access
    "logLevel": "info"          // debug | info | warn | error
  },

  // ═══════════════════════════════════════════════════════════════
  // AGENT CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "agents": {
    "defaults": {
      "workspace": "~/.clawdbot/workspace",    // Default workspace
      "sandbox": true,                          // Run tools in sandbox
      "maxTurns": 100,                          // Max conversation turns
      "maxTokens": 100000                       // Max context tokens
    },
    "list": [
      // Single agent setup (default)
      {
        "id": "default",
        "name": "NiagaBot",
        "workspace": "~/.clawdbot/workspace"
      }
      // Multi-agent example:
      // {
      //   "id": "work",
      //   "name": "Work Assistant",
      //   "workspace": "~/.clawdbot/workspaces/work"
      // },
      // {
      //   "id": "personal",
      //   "name": "Personal Bot",
      //   "workspace": "~/.clawdbot/workspaces/personal"
      // }
    ]
  },

  // ═══════════════════════════════════════════════════════════════
  // CHANNEL CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "channels": {
    "whatsapp": {
      "enabled": true,
      "accountId": "personal",              // Account identifier
      "dmPolicy": "pairing",                // pairing | allowlist | open | disabled
      "allowFrom": ["+601169416694"],       // Allowed phone numbers
      "groups": {
        "*": {                              // All groups
          "enabled": true,
          "requireMention": true,           // Require @mention
          "mentionPatterns": ["@niagabot", "@bot"]
        },
        "120363xxx@g.us": {                 // Specific group override
          "enabled": true,
          "requireMention": false
        }
      },
      "media": {
        "autoDownload": true,
        "maxSize": "10MB"
      }
    },
    
    "telegram": {
      "enabled": true,
      "botToken": "123456:ABC-xyz...",
      "allowFrom": ["123456789"],           // Allowed user IDs
      "allowGroups": false,                 // Disable group chat
      "polling": {
        "interval": 1000                    // Polling interval (ms)
      }
    },
    
    "discord": {
      "enabled": false,
      "botToken": "MTIz...",
      "clientId": "123456789",
      "guildIds": ["123456789"],            // Server IDs
      "channelIds": ["123456789"]           // Channel IDs
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // AI PROVIDER CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "providers": {
    // OAuth Provider (Recommended - No API key needed)
    "google-antigravity": {
      "enabled": true,
      "account": "your-email@gmail.com"
    },
    
    // API Key Providers (Alternative)
    "anthropic": {
      "enabled": false,
      "apiKey": "sk-ant-..."
    },
    "openai": {
      "enabled": false,
      "apiKey": "sk-..."
    },
    "google": {
      "enabled": false,
      "apiKey": "AIza..."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MODEL CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "model": {
    "default": "gemini-3-pro-thinking",
    
    // Available models:
    // Google: gemini-3-pro-thinking, gemini-2.5-pro, gemini-2.5-flash
    // Anthropic: claude-sonnet-4-20250514, claude-opus-4-20250514
    // OpenAI: gpt-4o, o1, o1-pro
    // DeepSeek: deepseek-v3, deepseek-r1
    
    "streaming": true,              // Enable streaming responses
    "temperature": 0.7,             // Creativity (0.0 - 1.0)
    "maxOutputTokens": 8192         // Max response length
  },

  // ═══════════════════════════════════════════════════════════════
  // TOOLS CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "tools": {
    "allow": [
      "group:fs",           // File system tools
      "group:web",          // Web search/fetch
      "group:memory",       // Memory tools
      "group:messaging",    // Send messages
      "browser"             // Browser automation
    ],
    "deny": [
      "exec"                // Disable shell execution (optional)
    ],
    "elevated": false       // Sandbox bypass (dangerous!)
  },

  // ═══════════════════════════════════════════════════════════════
  // MEMORY CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "memory": {
    "enabled": true,
    "path": "~/.clawdbot/workspace/memory",
    "search": {
      "enabled": true,
      "embeddings": "gemini",
      "vectorDb": "sqlite-vec"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // BROWSER CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "browser": {
    "enabled": true,
    "defaultProfile": "clawdbot",
    "headless": true,               // Run without display
    "color": "#FF4500",             // Profile accent color
    "profiles": {
      "clawdbot": {
        "cdpPort": 18800
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // CRON CONFIGURATION
  // ═══════════════════════════════════════════════════════════════
  "cron": {
    "enabled": true,
    "timezone": "Asia/Kuala_Lumpur"
  },

  // ═══════════════════════════════════════════════════════════════
  // VOICE CONFIGURATION (macOS only)
  // ═══════════════════════════════════════════════════════════════
  "voice": {
    "wake": {
      "enabled": false,
      "triggers": ["niagabot", "computer"]
    },
    "talkMode": {
      "enabled": false,
      "tts": "elevenlabs"
    }
  }
}
```

---

## Security Hardening

### Security Checklist

```
┌─────────────────────────────────────────────────────────────────────┐
│                    SECURITY AUDIT CHECKLIST                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  [ ] DM Policy set to "pairing" or "allowlist"                      │
│  [ ] WhatsApp allowFrom contains only trusted numbers               │
│  [ ] Telegram allowFrom contains only trusted user IDs              │
│  [ ] Gateway bound to 127.0.0.1 (loopback)                          │
│  [ ] Port 18789 NOT exposed to internet                             │
│  [ ] UFW firewall enabled                                           │
│  [ ] SSH key authentication enabled                                 │
│  [ ] Root login disabled (optional)                                 │
│  [ ] Separate service user (niagabot)                               │
│  [ ] File permissions locked (chmod 600)                            │
│  [ ] Secrets not in version control                                 │
│  [ ] Regular security audit runs                                    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Run Security Audit

```bash
# Run built-in security audit
clawdbot security audit

# Expected output:
# 🔐 Security Audit Report
# ========================
# 
# ✓ DM policy: pairing (secure)
# ✓ Gateway binding: 127.0.0.1 (loopback only)
# ✓ WhatsApp allowlist: 1 number
# ✓ Telegram allowlist: 1 user
# ⚠ Browser enabled: consider disabling if not needed
# ✓ Sandbox: enabled
# 
# Score: 9/10 (Excellent)
```

### SSH Hardening

```bash
# Edit SSH config
nano /etc/ssh/sshd_config

# Recommended settings:
# PermitRootLogin no           # Disable root login
# PasswordAuthentication no    # Disable password auth
# PubkeyAuthentication yes     # Enable key auth
# MaxAuthTries 3               # Limit attempts
# ClientAliveInterval 300      # Timeout after 5 min

# Restart SSH
systemctl restart sshd

# IMPORTANT: Make sure you have SSH key access before doing this!
```

### File Permissions

```bash
# Lock down config files
chmod 600 ~/.clawdbot/clawdbot.json
chmod -R 600 ~/.clawdbot/credentials/

# Lock down workspace
chmod 700 ~/.clawdbot/workspace/

# Verify
ls -la ~/.clawdbot/
# -rw------- clawdbot.json
# drwx------ credentials/
# drwx------ workspace/
```

---

## Monitoring & Maintenance

### Health Monitoring

```bash
# Quick health check
clawdbot doctor

# Gateway status
clawdbot status

# HTTP health endpoint
curl http://localhost:18789/health

# Expected response:
# {"status":"healthy","uptime":12345,"channels":{"whatsapp":"connected","telegram":"connected"}}
```

### Log Management

```bash
# Real-time daemon logs
journalctl -u clawdbot -f

# Last 100 lines
journalctl -u clawdbot -n 100

# Logs from specific time
journalctl -u clawdbot --since "1 hour ago"

# Export logs to file
journalctl -u clawdbot > ~/clawdbot-logs.txt
```

### Resource Monitoring

```bash
# Interactive process monitor
htop

# Docker stats (if using Docker)
docker stats

# Disk usage
df -h

# Memory usage
free -h

# NiagaBot specific
ps aux | grep clawdbot
```

### Backup Strategy

```bash
# Backup config and credentials
tar -czvf ~/clawdbot-backup-$(date +%Y%m%d).tar.gz \
    ~/.clawdbot/clawdbot.json \
    ~/.clawdbot/credentials/ \
    ~/.clawdbot/workspace/MEMORY.md

# Restore from backup
tar -xzvf ~/clawdbot-backup-20260202.tar.gz -C /

# Automated daily backup (cron)
echo "0 3 * * * tar -czvf /backup/clawdbot-\$(date +\%Y\%m\%d).tar.gz ~/.clawdbot/" >> /etc/crontab
```

### Update Procedure

```bash
# Check current version
clawdbot --version

# Update to latest
pnpm update -g clawdbot

# Or via npm
npm update -g clawdbot

# Restart service
systemctl restart clawdbot

# Verify
clawdbot --version
systemctl status clawdbot
```

---

## Troubleshooting Guide

### Common Issues

| Issue | Symptom | Solution |
|-------|---------|----------|
| Gateway won't start | `Error: EADDRINUSE` | `lsof -i :18789` then `kill PID` |
| WhatsApp disconnected | `Session expired` | `clawdbot channels login` |
| OAuth expired | `401 Unauthorized` | `clawdbot doctor` to refresh |
| Out of memory | Service crashes | Upgrade VPS or reduce `maxTokens` |
| Telegram not responding | No messages | Check `botToken` and `allowFrom` |
| Permission denied | `EACCES` | Check file ownership with `chown` |

### Diagnostic Commands

```bash
# Check if gateway is running
systemctl status clawdbot
ps aux | grep clawdbot

# Check port binding
ss -tlnp | grep 18789
lsof -i :18789

# Check logs for errors
journalctl -u clawdbot -p err

# Test WebSocket connection
websocat ws://127.0.0.1:18789/

# Check network
curl http://localhost:18789/health

# Check disk space
df -h

# Check memory
free -h

# Check system load
uptime
```

### Recovery Procedures

#### Gateway Crashed

```bash
# Check status
systemctl status clawdbot

# View crash logs
journalctl -u clawdbot -n 50

# Restart service
systemctl restart clawdbot

# If still failing, check config
cat ~/.clawdbot/clawdbot.json | jq .
```

#### WhatsApp Session Lost

```bash
# Re-login to WhatsApp
clawdbot channels login

# If credentials corrupted:
rm -rf ~/.clawdbot/credentials/whatsapp/
clawdbot channels login
```

#### OAuth Token Expired

```bash
# Refresh OAuth
clawdbot doctor

# If fails, remove and re-add:
# Edit ~/.clawdbot/clawdbot.json
# Remove providers.google-antigravity.account
# Run clawdbot doctor again
```

---

## Cost Analysis

### Detailed Cost Breakdown

```
┌─────────────────────────────────────────────────────────────────────┐
│                    MONTHLY COST ANALYSIS                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  INFRASTRUCTURE:                                                     │
│  ├── VPS (Hostinger VPS 2)                    $8.99    (~RM40)     │
│  ├── Domain (optional)                        $1.00    (~RM4.50)   │
│  └── SSL Certificate                          $0.00    (Let's Encrypt)
│                                                                      │
│  AI MODELS:                                                          │
│  ├── Google Antigravity OAuth                 $0.00    (FREE)       │
│  ├── Gemini 3 Pro                             $0.00    (via OAuth)  │
│  └── Alternative: API Keys                              (pay per use)
│      ├── Anthropic Claude                     ~$20/month (light use) │
│      ├── OpenAI GPT-4o                        ~$30/month (light use) │
│      └── Google Gemini API                    ~$10/month (light use) │
│                                                                      │
│  OPTIONAL SERVICES:                                                  │
│  ├── Redis Cloud (if not self-hosted)         $0.00    (free tier)  │
│  ├── Monitoring (UptimeRobot)                 $0.00    (free tier)  │
│  └── Backup Storage (Google Drive)            $0.00    (15GB free)  │
│                                                                      │
│  ════════════════════════════════════════════════════════════════   │
│                                                                      │
│  MINIMUM TOTAL (OAuth):                       $8.99/mo (~RM40)      │
│  WITH DOMAIN:                                 $9.99/mo (~RM45)      │
│  WITH API KEYS:                               $30-60/mo (~RM130-270) │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Cost Comparison by Usage

| Usage Level | Users | Messages/day | Recommended | Monthly Cost |
|-------------|-------|--------------|-------------|--------------|
| Personal | 1-5 | 50 | VPS 2 + OAuth | ~RM40 |
| Small Team | 5-20 | 200 | VPS 2 + OAuth | ~RM40 |
| Business | 20-100 | 1000 | VPS 3 + API | ~RM150 |
| Enterprise | 100+ | 5000+ | Dedicated | ~RM500+ |

---

## FAQ

### General

**Q: Can I run NiagaBot on my local machine?**
A: Yes, but VPS is recommended for 24/7 availability. Local is good for testing.

**Q: Does NiagaBot work on Windows?**
A: Yes, via WSL2. Native Windows support is limited.

**Q: Can I use multiple AI models?**
A: Yes, you can configure multiple providers and switch between them.

### WhatsApp

**Q: Will my WhatsApp get banned?**
A: Risk exists if you spam or violate ToS. Use responsibly with rate limiting.

**Q: Can I use WhatsApp Business?**
A: The current implementation uses Baileys (WhatsApp Web protocol), which works with regular WhatsApp accounts.

**Q: What happens if I log out from my phone?**
A: The VPS session will be disconnected. You'll need to re-scan the QR code.

### Telegram

**Q: Do I need a separate phone number for Telegram bot?**
A: No, Telegram bots are created via @BotFather and don't need phone numbers.

**Q: Can the bot respond in groups?**
A: Yes, if `allowGroups: true` in config. Groups require @mention by default.

### Security

**Q: Is my data safe?**
A: Data stays on your VPS. Nothing is sent to external servers except AI model requests.

**Q: Can others access my bot?**
A: Only if you add them to the allowlist. Default is "pairing" mode requiring approval.

**Q: What if someone gets my config file?**
A: They could potentially access your channels. Use proper file permissions and never share config.

---

## Quick Reference Card

```
┌─────────────────────────────────────────────────────────────────────┐
│                    NIAGABOT QUICK REFERENCE                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  PATHS:                                                              │
│  Config:      ~/.clawdbot/clawdbot.json                             │
│  Credentials: ~/.clawdbot/credentials/                              │
│  Workspace:   ~/.clawdbot/workspace/                                │
│  Memory:      ~/.clawdbot/workspace/MEMORY.md                       │
│                                                                      │
│  COMMANDS:                                                           │
│  clawdbot gateway           Start gateway manually                  │
│  clawdbot onboard           Run setup wizard                        │
│  clawdbot doctor            Health check + OAuth                    │
│  clawdbot status            Show status                             │
│  clawdbot channels login    Login WhatsApp/Telegram                 │
│  clawdbot security audit    Run security check                      │
│                                                                      │
│  SYSTEMD:                                                            │
│  systemctl start clawdbot   Start service                           │
│  systemctl stop clawdbot    Stop service                            │
│  systemctl restart clawdbot Restart service                         │
│  systemctl status clawdbot  Check status                            │
│  journalctl -u clawdbot -f  View logs                               │
│                                                                      │
│  PORTS:                                                              │
│  18789 - Gateway WebSocket                                          │
│  18791 - Browser CDP                                                │
│  18793 - Canvas Server                                              │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

*NiagaBot VPS Deployment Guide v2.0 - NIAGAHUB*  
*Last Updated: 2026-02-02*
