# 🔒 Security Hardening Guide

> Complete security hardening procedures for NIAGAHUB-VPS

---

## 📋 Security Checklist

### CRITICAL (Before Go-Live)

- [ ] SSH on non-default port
- [ ] Root login disabled
- [ ] Password auth disabled
- [ ] Gateway port NOT exposed to internet
- [ ] All secrets encrypted/secured

### HIGH Priority

- [ ] UFW firewall enabled
- [ ] Fail2ban active
- [ ] Nginx rate limiting
- [ ] Security headers configured

### MEDIUM Priority

- [ ] sysctl hardening applied
- [ ] Log rotation configured
- [ ] Monitoring enabled
- [ ] Backups encrypted

---

## 🚀 Quick Hardening

Run the automated hardening script:

```bash
cd ~/niagahub/security/elite-reaper/scripts
chmod +x harden.sh
sudo ./harden.sh
```

---

## 🔐 SSH Hardening

### Config File: `/etc/ssh/sshd_config`

```bash
# Change port
Port 2222

# Disable root login
PermitRootLogin no

# Disable password auth
PasswordAuthentication no
PubkeyAuthentication yes

# Limit attempts
MaxAuthTries 3

# Restrict users
AllowUsers niagahub

# Timeout settings
ClientAliveInterval 300
ClientAliveCountMax 2

# Disable forwarding
X11Forwarding no
AllowTcpForwarding no
AllowAgentForwarding no
```

### Apply Changes

```bash
sudo sshd -t  # Test config
sudo systemctl restart sshd
```

---

## 🧱 Firewall (UFW)

### Setup

```bash
# Default policies
sudo ufw default deny incoming
sudo ufw default allow outgoing

# Allow SSH (your custom port)
sudo ufw allow 2222/tcp comment 'SSH'

# Allow HTTP/HTTPS
sudo ufw allow 80/tcp comment 'HTTP'
sudo ufw allow 443/tcp comment 'HTTPS'

# Block gateway from internet
sudo ufw deny in to any port 18789

# Enable
sudo ufw enable
sudo ufw status verbose
```

---

## 🛡️ Fail2ban

### Install

```bash
sudo apt install fail2ban -y
```

### Configure

Copy custom config:

```bash
sudo cp ~/niagahub/configs/fail2ban-nginx.conf /etc/fail2ban/jail.d/nginx.local
sudo systemctl restart fail2ban
```

### Verify

```bash
sudo fail2ban-client status
sudo fail2ban-client status sshd
```

### Unban IP (if needed)

```bash
sudo fail2ban-client set sshd unbanip 1.2.3.4
```

---

## 🌐 Nginx Security

### Security Headers

Add to nginx config:

```nginx
# Security headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;

# Hide nginx version
server_tokens off;

# Rate limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
location /api/ {
    limit_req zone=api burst=20 nodelay;
}
```

### Test & Apply

```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## 📊 Kernel Hardening (sysctl)

### Apply Config

```bash
sudo cp ~/niagahub/configs/sysctl-security.conf /etc/sysctl.d/99-security.conf
sudo sysctl -p /etc/sysctl.d/99-security.conf
```

### Key Settings

- IP spoofing protection
- SYN flood protection
- ICMP redirect blocking
- Source routing disabled
- Martian packet logging

---

## 🔑 Secrets Management

### File Permissions

```bash
# Clawdbot config
chmod 600 ~/.clawdbot/clawdbot.json
chmod 700 ~/.clawdbot/credentials/
chmod 600 ~/.clawdbot/credentials/*

# Environment file
chmod 600 ~/.bashrc
chmod 600 ~/.env
```

### Environment Variables

Keep secrets in environment, not files:

```bash
# Add to ~/.bashrc
export TELEGRAM_BOT_TOKEN="your-token"
export TELEGRAM_CHAT_ID="your-chat-id"
```

---

## 📝 Audit Logging

### Enable Audit

```bash
sudo apt install auditd -y
sudo systemctl enable auditd
```

### Watch Critical Files

```bash
sudo auditctl -w /home/niagahub/.clawdbot/clawdbot.json -p rwa -k clawdbot_config
sudo auditctl -w /etc/ssh/sshd_config -p rwa -k ssh_config
```

---

## 🔍 Security Audit

### Run Full Audit

```bash
cd ~/niagahub/security/elite-reaper/scripts
./audit.sh
```

### Review Results

```bash
cat ~/security_audit_*.md
```

### Expected Score: 85%+

---

## 🆘 Emergency: Suspected Breach

If you suspect unauthorized access:

```bash
# 1. Capture current state
who
w
last -20
ps aux | grep -v "^\[" | head -30

# 2. Check for unauthorized SSH keys
cat ~/.ssh/authorized_keys

# 3. Check crontabs
crontab -l
sudo cat /etc/crontab

# 4. Check for new users
cat /etc/passwd | grep -v nologin | grep -v false

# 5. Check listening ports
ss -tuln

# 6. Block all incoming (emergency)
sudo ufw default deny incoming
sudo ufw reload

# 7. Change SSH port immediately
# Edit /etc/ssh/sshd_config, change Port
sudo systemctl restart sshd

# 8. Rotate all secrets
clawdbot auth logout
# Change OAuth tokens, bot tokens, etc.
```

---

## 📅 Security Maintenance Schedule

| Frequency | Task |
|-----------|------|
| Daily | Review health logs |
| Weekly | Run security audit |
| Monthly | Update system packages |
| Monthly | Review fail2ban bans |
| Quarterly | Rotate OAuth tokens |
| Quarterly | Review firewall rules |

---

*Security is a process, not a destination*
