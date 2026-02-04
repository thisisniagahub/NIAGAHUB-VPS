# ✈️ TELEGRAM BOT SETUP

**Complete Telegram Integration Guide**

---

## 🎯 WHY TELEGRAM?

```
TELEGRAM ADVANTAGES:
├── 🌐 No phone number needed (username works)
├── 📁 Better file sharing (up to 2GB)
├── 👥 Larger groups (200,000 members)
├── 🤖 Better bot API
├── 💻 Desktop-friendly
└── 🔒 Secret chats (end-to-end encryption)
```

---

## 📋 PREREQUISITES

```
REQUIREMENTS:
├── Telegram account
├── OpenClaw installed
├── BotFather token
└── 5 minit setup time
```

---

## 🚀 SETUP STEPS

### Step 1: Create Bot with BotFather

```
1. Open Telegram
2. Search: @BotFather
3. Send: /newbot
4. Follow prompts:
   - Bot name: "NiagaHub Assistant"
   - Username: "niagahub_bot" (must end with 'bot')
5. Copy the API token
```

**Example Token:**

```
7123456789:AAHdqTcvCH1vGWJxfSeofSAs0K5PALDsaw
```

### Step 2: Configure OpenClaw

```json
// ~/.openclaw/openclaw.json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "token": "YOUR_BOT_TOKEN_HERE",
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

### Step 3: Restart Gateway

```bash
openclaw gateway restart

# Verify
openclaw doctor
```

### Step 4: Test Bot

```
1. Search your bot username in Telegram
2. Click START
3. Send a message
4. Bot should respond!
```

---

## ⚙️ CONFIGURATION OPTIONS

### Basic Setup

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "token": "BOT_TOKEN"
    }
  }
}
```

### Whitelist Users

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "token": "BOT_TOKEN",
      "allowFrom": [
        "123456789",
        "987654321"
      ]
    }
  }
}
```

### Group Settings

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "token": "BOT_TOKEN",
      "groups": {
        "*": {
          "requireMention": true,
          "mentionPatterns": ["@niagahub_bot", "@bot"]
        }
      }
    }
  }
}
```

---

## 📱 BOT FEATURES

### Direct Messages

- Auto-respond to any DM
- Persistent sessions per user
- Full AI capabilities

### Group Chats

- Add bot to group as admin
- Mention @bot to activate
- Can toggle always-on mode

### Media Support

- ✅ Images
- ✅ Documents (PDF, DOC, etc.)
- ✅ Videos
- ✅ Voice messages
- ✅ Stickers (receive)

### Bot Commands

```
/start - Welcome message
/help - Show available commands
/quote - Request quotation
/contact - Contact information
/hours - Operating hours
```

---

## 🤖 BOTFATHER COMMANDS

### Set Bot Commands

```
1. Open @BotFather
2. Send: /setcommands
3. Select your bot
4. Send command list:

start - Mulakan perbualan
help - Senarai bantuan
quote - Minta sebut harga
contact - Hubungi kami
services - Senarai servis
```

### Set Bot Description

```
1. Send: /setdescription
2. Select your bot
3. Send description:

"NiagaHub Assistant - AI-powered business helper. Ask about our services, request quotes, or get support 24/7."
```

### Set Bot Photo

```
1. Send: /setuserpic
2. Select your bot
3. Send logo image
```

---

## 📋 MESSAGE TEMPLATES

### Welcome Message (/start)

```
🚀 Welcome to NiagaHub!

Saya assistant AI untuk [COMPANY]. 24/7 ready to help.

APA SAYA BOLEH BANTU?

📋 /services - Lihat servis kami
💰 /quote - Minta sebut harga
📞 /contact - Info hubungi
❓ /help - Bantuan lain

Atau terus type soalan anda! 💬
```

### Help Message (/help)

```
📚 PANDUAN NIAGAHUB BOT

COMMANDS:
├── /services - Senarai servis
├── /quote - Minta quote
├── /contact - Hubungi kami
├── /hours - Waktu operasi
└── /human - Talk to staff

TIPS:
💡 Boleh send gambar untuk reference
💡 Voice note OK, saya boleh faham
💡 Type dalam BM atau English

Ada soalan lain? Just ask! 🤝
```

### Services Message (/services)

```
🛠️ SERVIS KAMI

1️⃣ WEB DEVELOPMENT
   └── Website, E-commerce, Web Apps

2️⃣ MOBILE APPS
   └── iOS, Android, Cross-platform

3️⃣ AI SOLUTIONS
   └── Chatbots, Automation, Analytics

4️⃣ DIGITAL MARKETING
   └── SEO, Social Media, Ads

💰 Nak tahu harga? Reply dengan nombor servis atau type /quote.
```

---

## 🔗 GROUP INTEGRATION

### Adding Bot to Group

```
1. Open group settings
2. Add member → search bot username
3. Make bot admin (for full features)
4. Bot now active in group
```

### Mention Settings

```json
{
  "channels": {
    "telegram": {
      "groups": {
        "GROUP_CHAT_ID": {
          "requireMention": false  // Always respond
        },
        "*": {
          "requireMention": true   // Default: mention only
        }
      }
    }
  }
}
```

### Getting Group Chat ID

```
1. Add @userinfobot to group
2. It will show group ID
3. Copy the ID (negative number)
4. Add to config
```

---

## 📊 ANALYTICS

### Track Bot Usage

```
METRICS:
├── Total users: /stats
├── Active today: /activeusers
├── Messages sent: /messagecount
├── Popular commands: /topcommands
└── Response time: /responsetime
```

### Telegram Analytics Bots

- @TGStatBot
- @BotAnalyticsBot
- @Chatbase (advanced)

---

## 🛠️ TROUBLESHOOTING

### Bot Not Responding

```bash
# Check gateway status
openclaw doctor

# Check Telegram token
openclaw config validate

# Restart gateway
openclaw gateway restart
```

### Webhook Issues

```bash
# OpenClaw uses long-polling by default
# No webhook setup needed

# If webhook conflict:
curl "https://api.telegram.org/bot<TOKEN>/deleteWebhook"
```

### Rate Limits

```
TELEGRAM LIMITS:
├── 30 messages/second (to same chat)
├── 20 messages/minute (1-on-1)
└── 20 messages/minute (groups)

If limited, wait and retry.
```

---

## 🔐 SECURITY

### Token Safety

- ❌ Never share token publicly
- ❌ Never commit to git
- ✅ Store in config file
- ✅ Use environment variables for production

### Revoke Token (if compromised)

```
1. Open @BotFather
2. Send: /revoke
3. Select bot
4. New token generated
5. Update config
```

---

**TELEGRAM BOT SIAP! 🚀**
