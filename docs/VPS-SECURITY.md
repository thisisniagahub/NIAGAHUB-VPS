# 🔐 VPS Security - Hardening Guide

> **Protect your NiagaBot VPS from attacks and unauthorized access**

---

## 🎯 Security Checklist

```
BEFORE DEPLOYMENT:
□ Create non-root user
□ SSH key authentication only
□ Disable root login
□ Configure UFW firewall
□ Install fail2ban

AFTER DEPLOYMENT:
□ Verify port exposure
□ Test OAuth authentication
□ Configure DM policies
□ Setup monitoring alerts
□ Schedule security updates
```

---

## 🔥 Phase 1: Firewall (UFW)

### Initial Setup

```bash
# Install UFW
sudo apt update && sudo apt install ufw -y

# Default policies (DENY ALL incoming, ALLOW ALL outgoing)
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Allow essential ports
sudo ufw allow 22/tcp comment 'SSH'
sudo ufw allow 80/tcp comment 'HTTP'
sudo ufw allow 443/tcp comment 'HTTPS'

# NEVER expose these ports!
# 18789 - NiagaBot Gateway (internal only)
# 6379  - Redis (internal only)
# 3000  - Next.js (internal only)

# Enable firewall
sudo ufw enable

# Verify status
sudo ufw status verbose
```

### Expected Output

```
Status: active
Logging: on (low)
Default: deny (incoming), allow (outgoing), disabled (routed)
New profiles: skip

To                         Action      From
--                         ------      ----
22/tcp                     ALLOW IN    Anywhere       # SSH
80/tcp                     ALLOW IN    Anywhere       # HTTP
443/tcp                    ALLOW IN    Anywhere       # HTTPS
```

---

## 🔑 Phase 2: SSH Hardening

### Generate SSH Key (Local Machine)

```bash
# On your local machine (Windows PowerShell)
ssh-keygen -t ed25519 -C "your_email@example.com"

# Copy public key to VPS
type $env:USERPROFILE\.ssh\id_ed25519.pub | ssh root@YOUR_VPS_IP "mkdir -p ~/.ssh && cat >> ~/.ssh/authorized_keys"
```

### Configure SSH Daemon

```bash
# Edit SSH config
sudo nano /etc/ssh/sshd_config

# Change these settings:
PermitRootLogin no              # Disable root login
PasswordAuthentication no       # Disable password auth
PubkeyAuthentication yes        # Enable key auth
MaxAuthTries 3                  # Limit login attempts
ClientAliveInterval 300         # 5 min timeout
ClientAliveCountMax 2           # Max 2 timeouts

# Restart SSH
sudo systemctl restart sshd
```

> [!CAUTION]
> **BEFORE disabling password auth**, make sure your SSH key works!
> Test in a new terminal: `ssh niaga@YOUR_VPS_IP`

---

## 🛡️ Phase 3: Fail2ban

### Installation

```bash
sudo apt install fail2ban -y

# Create local config
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local
sudo nano /etc/fail2ban/jail.local
```

### Configuration

```ini
[DEFAULT]
bantime = 1h
findtime = 10m
maxretry = 5

[sshd]
enabled = true
port = 22
filter = sshd
logpath = /var/log/auth.log
maxretry = 3
bantime = 24h
```

### Enable & Verify

```bash
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
sudo fail2ban-client status sshd
```

---

## 👤 Phase 4: User Security

### Create Application User

```bash
# Create user without password
sudo adduser --disabled-password --gecos "" niaga

# Add to sudo group (limited)
sudo usermod -aG sudo niaga

# Set home directory permissions
sudo chmod 750 /home/niaga
```

### Configure Sudo Access

```bash
# Edit sudoers
sudo visudo

# Add this line (allows niaga to restart services without password)
niaga ALL=(ALL) NOPASSWD: /bin/systemctl restart nginx, /bin/systemctl restart clawdbot
```

---

## 🌐 Phase 5: Nginx Security Headers

### SSL/TLS Configuration

```nginx
# /etc/nginx/sites-available/niagabot.conf

server {
    listen 443 ssl http2;
    server_name niagahub.com;

    # SSL certificates (Let's Encrypt)
    ssl_certificate /etc/letsencrypt/live/niagahub.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/niagahub.com/privkey.pem;

    # Modern TLS settings
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Proxy to NiagaBot Gateway
    location /api/ {
        proxy_pass http://127.0.0.1:18789;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

# HTTP to HTTPS redirect
server {
    listen 80;
    server_name niagahub.com;
    return 301 https://$server_name$request_uri;
}
```

---

## 🤖 Phase 6: NiagaBot Security

### DM Policy Configuration

```jsonc
// ~/.clawdbot/clawdbot.json

{
  "channels": {
    "whatsapp": {
      "enabled": true,
      "dmPolicy": "pairing",           // Require approval for new contacts
      "allowFrom": ["+60xxxxxxxxxx"],  // Your phone number
      "groups": {
        "*": { "requireMention": true }  // Require @mention in groups
      }
    },
    "telegram": {
      "enabled": true,
      "botToken": "YOUR_BOT_TOKEN",
      "allowFrom": ["YOUR_USER_ID"]    // Your Telegram user ID
    }
  }
}
```

### DM Policy Options

| Policy | Description | Use Case |
|--------|-------------|----------|
| `allowlist` | Only whitelisted numbers | Maximum security |
| `pairing` | Require approval | Balanced |
| `friends` | Anyone who you've messaged | Social |
| `allow` | Anyone can message | Public bot |

---

## 📊 Security Verification

### Port Scan (External)

```bash
# From a different machine/service
nmap -Pn YOUR_VPS_IP

# Expected:
# PORT    STATE    SERVICE
# 22/tcp  open     ssh
# 80/tcp  open     http
# 443/tcp open     https
# 
# All other ports should be filtered/closed
```

### Internal Check

```bash
# On VPS
ss -tlnp | grep LISTEN

# Expected internal services:
# 127.0.0.1:18789   clawdbot-gateway
# 127.0.0.1:6379    redis (if installed)
# 0.0.0.0:22        sshd
# 0.0.0.0:80        nginx
# 0.0.0.0:443       nginx
```

---

## 🚨 Security Alerts

### Suspicious Activity Signs

```
⚠️ WARNING SIGNS:
├── Unusual SSH login attempts
├── High CPU usage (crypto mining)
├── Unknown processes running
├── Modified system files
├── Unexpected outbound connections
└── WhatsApp session disconnects
```

### Quick Response

```bash
# Check recent logins
last -a | head -20

# Check running processes
ps aux | head -20

# Check open connections
netstat -tulpn

# Check failed login attempts
sudo grep "Failed password" /var/log/auth.log | tail -20
```

---

## 🔄 Automatic Security Updates

```bash
# Install unattended-upgrades
sudo apt install unattended-upgrades -y

# Enable automatic security updates
sudo dpkg-reconfigure -plow unattended-upgrades

# Verify
cat /etc/apt/apt.conf.d/20auto-upgrades
```

---

## ✅ Security Hardening Complete

```
┌─────────────────────────────────────────────────────────────────┐
│                    SECURITY STATUS                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ✅ UFW Firewall                    Active                       │
│  ✅ SSH Key Authentication          Enabled                       │
│  ✅ Root Login                       Disabled                      │
│  ✅ Fail2ban                         Running                       │
│  ✅ Non-root User                    niaga                         │
│  ✅ Nginx SSL                        Let's Encrypt                 │
│  ✅ Security Headers                 Configured                    │
│  ✅ NiagaBot DM Policy               Pairing Mode                  │
│  ✅ Auto Updates                     Enabled                       │
│                                                                  │
│  OVERALL: 🟢 SECURE                                              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

**Security is not optional. It's the foundation.**
