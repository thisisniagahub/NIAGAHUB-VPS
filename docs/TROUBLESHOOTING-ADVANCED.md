# 🔧 Advanced Troubleshooting Guide

> Deep-dive troubleshooting for complex NIAGAHUB-VPS issues

---

## 🔴 Critical Issues

### 1. Gateway Keeps Crashing

**Symptoms**: PM2 shows rapid restarts, logs show repeated crashes

**Diagnostics**:

```bash
# Check restart count
pm2 show niagabot-gateway

# Check error logs
pm2 logs niagabot-gateway --err --lines 200

# Check system resources
htop

# Check for memory leaks
pm2 monit
```

**Solutions**:

```bash
# 1. Increase memory limit
pm2 delete niagabot-gateway
pm2 start "clawdbot gateway" --name niagabot-gateway --max-memory-restart 1G

# 2. Check for corrupted config
cp ~/.clawdbot/clawdbot.json ~/.clawdbot/clawdbot.json.bak
clawdbot doctor --fix

# 3. Restore from known good backup
./05-backup-restore.sh restore ~/niagahub/backups/LATEST.tar.gz
```

---

### 2. WhatsApp Disconnected

**Symptoms**: Messages not sending, "Device logged out" error

**Diagnostics**:

```bash
# Check clawdbot status
clawdbot doctor

# Look for baileys errors
grep -i "baileys\|whatsapp\|disconnect" ~/.pm2/logs/niagabot-gateway-error.log | tail -50
```

**Solutions**:

```bash
# 1. Re-authenticate WhatsApp
clawdbot auth whatsapp

# 2. If QR code needed, request new pairing
clawdbot device pair

# 3. Clear session and restart
rm -rf ~/.clawdbot/devices/whatsapp
pm2 restart niagabot-gateway
```

---

### 3. Telegram Bot Not Responding

**Symptoms**: Telegram messages not received or processed

**Diagnostics**:

```bash
# Check Telegram webhook/polling
curl https://api.telegram.org/bot$TELEGRAM_TOKEN/getMe
curl https://api.telegram.org/bot$TELEGRAM_TOKEN/getUpdates

# Check logs for Telegram errors
grep -i telegram ~/niagahub/logs/gateway.log | tail -50
```

**Solutions**:

```bash
# 1. Reset webhook
curl -X POST https://api.telegram.org/bot$TOKEN/deleteWebhook
curl -X POST https://api.telegram.org/bot$TOKEN/setWebhook?url=

# 2. Clear pending updates
curl "https://api.telegram.org/bot$TOKEN/getUpdates?offset=-1"

# 3. Verify bot token in config
grep telegram ~/.clawdbot/clawdbot.json
```

---

### 4. OAuth Token Refresh Failing

**Symptoms**: "Token expired" errors, authentication failures

**Diagnostics**:

```bash
# Check token status
clawdbot doctor

# Look for auth errors
grep -i "oauth\|token\|auth" ~/niagahub/logs/gateway.log | tail -50

# Check credentials directory
ls -la ~/.clawdbot/credentials/
```

**Solutions**:

```bash
# 1. Manual refresh
clawdbot auth refresh

# 2. Re-authenticate specific provider
clawdbot auth login google-antigravity

# 3. Check if refresh token revoked (need full re-auth)
clawdbot auth logout
clawdbot auth login
```

---

## 🟡 Performance Issues

### 5. Slow Response Times

**Diagnostics**:

```bash
# Check response time
time curl -s http://localhost:18789/health

# Check system load
uptime
top -b -n 1 | head -20

# Check network latency
ping -c 5 api.telegram.org
```

**Solutions**:

```bash
# 1. Restart to clear memory
pm2 restart niagabot-gateway

# 2. Check for rate limiting
grep -i "rate\|limit\|429" ~/niagahub/logs/gateway.log

# 3. Optimize PM2
pm2 delete niagabot-gateway
pm2 start "clawdbot gateway" --name niagabot-gateway -i 2  # 2 instances
```

---

### 6. High Memory Usage

**Diagnostics**:

```bash
# Current memory
free -h

# Memory by process
ps aux --sort=-%mem | head -10

# PM2 memory
pm2 show niagabot-gateway | grep memory
```

**Solutions**:

```bash
# 1. Clear memory cache
sync; echo 3 | sudo tee /proc/sys/vm/drop_caches

# 2. Restart PM2
pm2 restart all

# 3. Increase swap (if needed)
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
```

---

## 🔵 Network Issues

### 7. Connection Refused

**Diagnostics**:

```bash
# Check if port listening
ss -tuln | grep 18789

# Check firewall
sudo ufw status

# Check nginx
sudo nginx -t
sudo systemctl status nginx
```

**Solutions**:

```bash
# 1. Start gateway
pm2 start niagabot-gateway

# 2. Fix firewall (if needed for local access)
sudo ufw allow from 127.0.0.1 to any port 18789

# 3. Restart nginx
sudo systemctl restart nginx
```

---

### 8. SSL Certificate Issues

**Diagnostics**:

```bash
# Check certificate
sudo certbot certificates

# Check expiry
openssl s_client -connect niagahub.com:443 2>/dev/null | openssl x509 -noout -dates
```

**Solutions**:

```bash
# 1. Renew certificate
sudo certbot renew --dry-run
sudo certbot renew

# 2. Force renewal
sudo certbot renew --force-renewal

# 3. Reload nginx
sudo systemctl reload nginx
```

---

## 🛠️ Debug Mode

For persistent issues, enable debug logging:

```bash
# Start with verbose logging
DEBUG=* clawdbot gateway 2>&1 | tee ~/debug.log

# Or for specific modules
DEBUG=clawdbot:*,baileys:* clawdbot gateway
```

---

## 📊 Log Analysis Commands

```bash
# Errors in last hour
journalctl --since "1 hour ago" | grep -i error

# Most common errors
grep -i error ~/niagahub/logs/*.log | cut -d: -f3- | sort | uniq -c | sort -rn | head

# Failed SSH attempts
grep "Failed password" /var/log/auth.log | tail -20

# Nginx errors
sudo tail -100 /var/log/nginx/error.log
```

---

## 🔄 Recovery Procedures

### Full System Recovery

```bash
# 1. Backup current state
./05-backup-restore.sh backup

# 2. Restore from known good backup
./05-backup-restore.sh restore ~/niagahub/backups/KNOWN_GOOD.tar.gz

# 3. Verify config
clawdbot doctor

# 4. Start gateway
pm2 start niagabot-gateway

# 5. Test
curl http://localhost:18789/health
```

---

*For issues not covered here, check GitHub issues or escalate to support*
