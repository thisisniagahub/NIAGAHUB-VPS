# 🛫 VPS Deployment Steps - Start to Finish

> **Deploy NiagaBot to VPS in under 30 minutes**

---

## 📋 Prerequisites Checklist

```
BEFORE YOU START:
□ VPS purchased (8GB RAM recommended)
□ Ubuntu 22.04 LTS installed
□ Root access or sudo user
□ SSH client (Windows Terminal / PuTTY)
□ NiagaBot working locally in WSL
```

---

## 🎯 Phase 1: Initial VPS Setup (10 mins)

### Step 1.1: SSH into VPS

```bash
# From Windows Terminal
ssh root@YOUR_VPS_IP

# First login will ask to verify fingerprint
# Type 'yes' to continue
```

### Step 1.2: Update System

```bash
apt update && apt upgrade -y
```

### Step 1.3: Create Application User

```bash
# Create user
adduser --disabled-password --gecos "" niaga

# Add to sudo group
usermod -aG sudo niaga

# Switch to new user
su - niaga
```

---

## 🔐 Phase 2: Security Hardening (5 mins)

### Step 2.1: Configure UFW Firewall

```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp comment 'SSH'
sudo ufw allow 80/tcp comment 'HTTP'
sudo ufw allow 443/tcp comment 'HTTPS'
sudo ufw enable
```

### Step 2.2: Setup SSH Key (Optional but Recommended)

```bash
# On VPS, create .ssh folder
mkdir -p ~/.ssh
chmod 700 ~/.ssh

# On your local machine, copy public key
# From Windows PowerShell:
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh niaga@YOUR_VPS_IP "cat >> ~/.ssh/authorized_keys"
```

---

## 📦 Phase 3: Install Runtime (5 mins)

### Step 3.1: Install Node.js 20 LTS

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# Load nvm
source ~/.bashrc

# Install Node.js
nvm install 20
nvm use 20
nvm alias default 20

# Verify
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

### Step 3.2: Install pnpm (Recommended)

```bash
npm install -g pnpm
pnpm --version
```

---

## 🦞 Phase 4: Install NiagaBot (5 mins)

### Step 4.1: Install ClawdBot CLI

```bash
npm install -g clawdbot@latest

# Verify
clawdbot --version
```

### Step 4.2: Initialize NiagaBot

```bash
# Initialize
clawdbot init

# Follow prompts:
# - Name: "Mega" (or your preference)
# - Model: gemini-2.5-pro
# - Provider: Google (Antigravity OAuth)
```

### Step 4.3: Run Doctor

```bash
clawdbot doctor

# This will:
# - Check system requirements
# - Setup OAuth tokens
# - Verify configuration
```

---

## 📱 Phase 5: Configure Channels (5 mins)

### Step 5.1: Login to WhatsApp

```bash
clawdbot channels login

# Select "WhatsApp"
# Scan QR code with your phone
# Phone → Settings → Linked Devices → Link a Device
```

### Step 5.2: Configure Telegram (Optional)

```bash
# Edit config
nano ~/.clawdbot/clawdbot.json

# Add Telegram section:
{
  "channels": {
    "telegram": {
      "enabled": true,
      "botToken": "YOUR_BOT_TOKEN_FROM_BOTFATHER",
      "allowFrom": ["YOUR_TELEGRAM_USER_ID"]
    }
  }
}
```

---

## 🚀 Phase 6: Start Gateway (2 mins)

### Step 6.1: Start Gateway

```bash
clawdbot gateway start
```

### Step 6.2: Verify Running

```bash
curl http://localhost:18789/health

# Expected output:
# {"status":"ok","uptime":"..."}
```

---

## ⚙️ Phase 7: Setup Systemd Service (3 mins)

### Step 7.1: Create Service File

```bash
mkdir -p ~/.config/systemd/user

cat > ~/.config/systemd/user/clawdbot-gateway.service << 'EOF'
[Unit]
Description=ClawdBot Gateway
After=network.target

[Service]
Type=simple
ExecStart=/home/niaga/.nvm/versions/node/v20.18.3/bin/node /home/niaga/.nvm/versions/node/v20.18.3/bin/npx clawdbot gateway
Restart=always
RestartSec=10
Environment=NODE_ENV=production

[Install]
WantedBy=default.target
EOF
```

> [!NOTE]
> Adjust Node.js path based on your installed version: `which node`

### Step 7.2: Enable Service

```bash
# Enable lingering (keeps services running after logout)
loginctl enable-linger niaga

# Reload systemd
systemctl --user daemon-reload

# Enable auto-start
systemctl --user enable clawdbot-gateway

# Start service
systemctl --user start clawdbot-gateway

# Check status
systemctl --user status clawdbot-gateway
```

---

## 🌐 Phase 8: Setup Nginx (Optional - For HTTPS)

### Step 8.1: Install Nginx

```bash
sudo apt install nginx certbot python3-certbot-nginx -y
```

### Step 8.2: Create Site Config

```bash
sudo nano /etc/nginx/sites-available/niagabot.conf
```

```nginx
server {
    listen 80;
    server_name niagahub.com www.niagahub.com;

    location /api/ {
        proxy_pass http://127.0.0.1:18789;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location / {
        return 200 'NiagaBot Gateway';
        add_header Content-Type text/plain;
    }
}
```

### Step 8.3: Enable Site

```bash
sudo ln -s /etc/nginx/sites-available/niagabot.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### Step 8.4: Get SSL Certificate

```bash
sudo certbot --nginx -d niagahub.com
```

---

## ✅ Deployment Complete

```
┌─────────────────────────────────────────────────────────────────┐
│                  DEPLOYMENT STATUS                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ✅ VPS Setup                        Complete                    │
│  ✅ Security Hardening               UFW + SSH Keys              │
│  ✅ Node.js Runtime                  v20 LTS                     │
│  ✅ NiagaBot Installed               clawdbot@latest             │
│  ✅ OAuth Configured                 Gemini + Claude             │
│  ✅ WhatsApp Connected               Active                       │
│  ✅ Telegram Connected               Active (optional)           │
│  ✅ Gateway Running                  localhost:18789             │
│  ✅ Systemd Service                  Auto-restart enabled        │
│  ✅ Nginx + SSL                      HTTPS enabled (optional)    │
│                                                                  │
│  STATUS: 🟢 PRODUCTION READY                                    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🧪 Post-Deployment Verification

```bash
# 1. Test gateway health
curl http://localhost:18789/health

# 2. Check service status
systemctl --user status clawdbot-gateway

# 3. View logs
journalctl --user -u clawdbot-gateway -f

# 4. Send test message via WhatsApp
# Message your bot with "hi" - should get response

# 5. Check memory usage
free -h

# 6. Check disk usage
df -h /
```

---

## 🔁 Updating NiagaBot

```bash
# Stop service
systemctl --user stop clawdbot-gateway

# Update CLI
npm install -g clawdbot@latest

# Start service
systemctl --user start clawdbot-gateway
```

---

**Congratulations! Your NiagaBot is now running in production. 🎉**
