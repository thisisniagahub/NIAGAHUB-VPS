# 🛠️ VPS Troubleshooting - Problem Solver

> **Fix any NiagaBot issue in under 5 minutes**

---

## 🚨 Emergency Quick Fixes

### Gateway Not Responding

```bash
# Step 1: Check if process exists
pgrep -f clawdbot

# Step 2: Force restart
npx clawdbot gateway stop
sleep 5
npx clawdbot gateway start

# Step 3: Verify
curl http://localhost:18789/health
```

### WhatsApp Disconnected

```bash
# Re-login to WhatsApp
npx clawdbot channels login

# Scan QR code with phone
# Settings → Linked Devices → Link a Device
```

### OAuth Token Expired

```bash
# Refresh tokens
npx clawdbot doctor

# Select "Refresh expiring OAuth tokens" → Yes
```

---

## 📋 Issue Index

| Problem | Quick Link |
|---------|------------|
| Gateway won't start | [→ Gateway Issues](#-gateway-issues) |
| WhatsApp not working | [→ WhatsApp Issues](#-whatsapp-issues) |
| Telegram not working | [→ Telegram Issues](#-telegram-issues) |
| High memory usage | [→ Performance Issues](#-performance-issues) |
| SSH can't connect | [→ Access Issues](#-access-issues) |
| SSL/HTTPS errors | [→ Nginx Issues](#-nginx-issues) |

---

## 🔌 Gateway Issues

### Issue: Gateway Won't Start

```
ERROR: Address already in use (port 18789)
```

**Solution:**

```bash
# Find and kill process using port
sudo lsof -i :18789
sudo kill -9 <PID>

# Then start gateway
npx clawdbot gateway start
```

### Issue: Gateway Crashes on Startup

```
ERROR: Cannot read property of undefined
```

**Solution:**

```bash
# Check config file syntax
cat ~/.clawdbot/clawdbot.json | jq .

# If JSON error, restore backup
cp ~/.clawdbot/clawdbot.json.backup ~/.clawdbot/clawdbot.json

# Restart
npx clawdbot gateway start
```

### Issue: Gateway Running But No Response

**Diagnosis:**

```bash
# Check if listening
ss -tlnp | grep 18789

# Check logs
journalctl --user -u clawdbot-gateway -n 50

# Test directly
curl -v http://127.0.0.1:18789/health
```

---

## 📱 WhatsApp Issues

### Issue: QR Code Not Appearing

```bash
# Clear old session
rm -rf ~/.clawdbot/credentials/whatsapp/*

# Restart and try again
npx clawdbot gateway stop
npx clawdbot channels login
```

### Issue: WhatsApp Session Expired

```
ERROR: Connection closed. Logout detected.
```

**Solution:**

```bash
# On phone: Settings → Linked Devices
# Look for disconnected session
# Remove it, then re-scan:
npx clawdbot channels login
```

### Issue: WhatsApp Messages Not Received

```bash
# Check DM policy
cat ~/.clawdbot/clawdbot.json | jq '.channels.whatsapp'

# If allowlist mode, ensure your number is listed:
# "allowFrom": ["+60xxxxxxxxxx"]

# Edit config
nano ~/.clawdbot/clawdbot.json
```

### Issue: WhatsApp Multi-Device Limit

> [!WARNING]
> WhatsApp allows only 4 linked devices per phone

**Solution:**

```bash
# Remove old devices from phone
# Settings → Linked Devices → Remove unused devices
```

---

## 🤖 Telegram Issues

### Issue: Bot Not Responding

```bash
# Check bot token is valid
cat ~/.clawdbot/clawdbot.json | jq '.channels.telegram.botToken'

# Test token with Telegram API
curl "https://api.telegram.org/bot<TOKEN>/getMe"
```

### Issue: Unauthorized Error

```
ERROR: Telegram authorization check failed
```

**Solution:**

```bash
# Get your Telegram User ID
# Send /start to @userinfobot

# Update config with correct ID
nano ~/.clawdbot/clawdbot.json

# Find and update:
# "allowFrom": ["YOUR_NEW_USER_ID"]
```

### Issue: Bot Token Invalid

```bash
# Get new token from @BotFather
# /mybots → Select bot → API Token → Revoke

# Update config with new token
nano ~/.clawdbot/clawdbot.json
```

---

## 🧠 AI Model Issues

### Issue: Model Not Responding

```bash
# Check OAuth status
npx clawdbot doctor

# Refresh expired tokens
# Follow prompts to re-authenticate if needed
```

### Issue: Rate Limited

```
ERROR: Too many requests
```

**Solution:**

```bash
# Add another OAuth account
npx clawdbot doctor
# Select "Add new account"

# Or switch model
nano ~/.clawdbot/clawdbot.json
# Change "model" to a different provider
```

### Issue: Context Too Long

```
ERROR: Maximum context length exceeded
```

**Solution:**

```bash
# Clear conversation memory
rm ~/.clawdbot/workspace/memory/*

# Restart gateway
npx clawdbot gateway stop && npx clawdbot gateway start
```

---

## ⚡ Performance Issues

### Issue: High Memory Usage

```bash
# Check memory hogs
ps aux --sort=-%mem | head -10

# Clear Node.js cache
rm -rf ~/.npm/_cacache

# Restart gateway (clears memory)
npx clawdbot gateway stop && npx clawdbot gateway start
```

### Issue: High CPU Usage

```bash
# Find CPU hog
top -c

# Common cause: stuck browser process
pkill -f "chrome"
pkill -f "chromium"

# Restart gateway
npx clawdbot gateway stop && npx clawdbot gateway start
```

### Issue: Disk Full

```bash
# Check disk usage
df -h /

# Clear system logs
sudo journalctl --vacuum-size=100M

# Clear old memory
find ~/.clawdbot/workspace/memory -mtime +30 -delete

# Clear npm cache
npm cache clean --force
```

---

## 🔒 Access Issues

### Issue: SSH Connection Refused

```bash
# From another machine, test port
nc -zv YOUR_VPS_IP 22

# If blocked, check UFW (from VPS console)
sudo ufw status
sudo ufw allow 22/tcp
```

### Issue: SSH Key Rejected

```bash
# Check key permissions (local)
chmod 600 ~/.ssh/id_ed25519

# Check authorized_keys (VPS)
cat ~/.ssh/authorized_keys

# Re-add key if needed
echo "YOUR_PUBLIC_KEY" >> ~/.ssh/authorized_keys
```

### Issue: Locked Out Completely

**Use VPS provider's console access:**

1. Go to Hostinger panel
2. Access → VNC Console
3. Login as root
4. Fix SSH or firewall issue

---

## 🌐 Nginx Issues

### Issue: SSL Certificate Expired

```bash
# Renew certificate
sudo certbot renew

# If fails, re-issue
sudo certbot --nginx -d niagahub.com
```

### Issue: 502 Bad Gateway

```bash
# Check if backend is running
curl http://127.0.0.1:18789/health

# Check nginx error log
sudo tail -50 /var/log/nginx/error.log

# Common fix: restart both
sudo systemctl restart nginx
npx clawdbot gateway start
```

### Issue: WebSocket Not Working

```nginx
# Check nginx config has WebSocket support
location /api/ {
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    # ...
}
```

---

## 🔄 Recovery Checklist

### Complete System Recovery

```bash
# 1. Stop all services
npx clawdbot gateway stop
sudo systemctl stop nginx

# 2. Restore configs from backup
cp ~/backups/config/clawdbot-latest.json ~/.clawdbot/clawdbot.json

# 3. Restart services
sudo systemctl start nginx
npx clawdbot gateway start

# 4. Verify
curl http://localhost:18789/health
```

### Factory Reset (Last Resort)

```bash
# WARNING: This clears ALL data

# Backup first
tar -czf ~/niagabot-backup-$(date +%Y%m%d).tar.gz ~/.clawdbot

# Remove and reinitialize
rm -rf ~/.clawdbot
npx clawdbot init
npx clawdbot doctor
npx clawdbot channels login
```

---

## 📞 Still Stuck?

1. **Check Logs:**

   ```bash
   journalctl --user -u clawdbot-gateway -n 100
   ```

2. **Join Community:**
   - Telegram: @clawdbot_community
   - GitHub Issues: github.com/clawdbot/issues

3. **Debug Mode:**

   ```bash
   DEBUG=* npx clawdbot gateway
   ```

---

**Most problems have simple solutions. Stay calm, check logs.**
