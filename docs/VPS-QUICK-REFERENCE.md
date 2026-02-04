# 🚀 VPS Quick Reference - Cheat Sheet

> **Copy-paste commands for daily operations**

---

## ⚡ Most Used Commands

```bash
# Gateway Status
curl http://localhost:18789/health

# Start Gateway
npx clawdbot gateway start

# Stop Gateway
npx clawdbot gateway stop

# Restart Gateway
npx clawdbot gateway stop && sleep 3 && npx clawdbot gateway start

# Run Doctor (OAuth/Health check)
npx clawdbot doctor

# View Logs
journalctl --user -u clawdbot-gateway -f
```

---

## 🔧 Service Management

| Action | Command |
|--------|---------|
| Start Gateway | `npx clawdbot gateway start` |
| Stop Gateway | `npx clawdbot gateway stop` |
| Service Status | `systemctl --user status clawdbot-gateway` |
| View Logs | `journalctl --user -u clawdbot-gateway -f` |
| Last 100 Logs | `journalctl --user -u clawdbot-gateway -n 100` |
| Error Logs Only | `journalctl --user -u clawdbot-gateway --grep="error"` |

---

## 📱 Channel Management

| Action | Command |
|--------|---------|
| Login WhatsApp | `npx clawdbot channels login` |
| Check Config | `cat ~/.clawdbot/clawdbot.json \| jq '.channels'` |
| Edit Config | `nano ~/.clawdbot/clawdbot.json` |
| Clear WA Session | `rm -rf ~/.clawdbot/credentials/whatsapp/*` |

---

## 🔐 Security Commands

| Action | Command |
|--------|---------|
| Firewall Status | `sudo ufw status` |
| Allow Port | `sudo ufw allow 22/tcp` |
| Check SSH Logins | `last -a \| head -20` |
| Fail2ban Status | `sudo fail2ban-client status sshd` |
| Check Open Ports | `ss -tlnp` |

---

## 📊 System Monitoring

| Metric | Command |
|--------|---------|
| Memory Usage | `free -h` |
| Disk Usage | `df -h /` |
| CPU/Processes | `htop` |
| Gateway Health | `curl http://localhost:18789/health` |
| All Services | `systemctl --user list-units --type=service` |

---

## 🌐 Nginx Commands

| Action | Command |
|--------|---------|
| Start | `sudo systemctl start nginx` |
| Stop | `sudo systemctl stop nginx` |
| Restart | `sudo systemctl restart nginx` |
| Test Config | `sudo nginx -t` |
| Reload Config | `sudo nginx -s reload` |
| View Error Log | `sudo tail -50 /var/log/nginx/error.log` |
| View Access Log | `sudo tail -50 /var/log/nginx/access.log` |

---

## 🔄 Backup & Restore

```bash
# Quick Backup
cp ~/.clawdbot/clawdbot.json ~/clawdbot-backup-$(date +%Y%m%d).json

# Full Backup
tar -czf ~/niagabot-backup-$(date +%Y%m%d).tar.gz ~/.clawdbot

# Restore Config
cp ~/clawdbot-backup-YYYYMMDD.json ~/.clawdbot/clawdbot.json
```

---

## 🚨 Emergency Fixes

### Gateway Down

```bash
pkill -f clawdbot
sleep 3
npx clawdbot gateway start
```

### Out of Memory

```bash
sync && echo 3 | sudo tee /proc/sys/vm/drop_caches
npx clawdbot gateway stop && npx clawdbot gateway start
```

### Disk Full

```bash
sudo journalctl --vacuum-size=50M
find ~/.clawdbot/workspace/memory -mtime +30 -delete
npm cache clean --force
```

### Port In Use

```bash
sudo lsof -i :18789 | awk 'NR>1 {print $2}' | xargs -r sudo kill -9
npx clawdbot gateway start
```

---

## 📁 Important Paths

| Path | Description |
|------|-------------|
| `~/.clawdbot/` | NiagaBot home directory |
| `~/.clawdbot/clawdbot.json` | Main configuration |
| `~/.clawdbot/credentials/whatsapp/` | WhatsApp sessions |
| `~/.clawdbot/credentials/telegram/` | Telegram tokens |
| `~/.clawdbot/workspace/MEMORY.md` | Long-term memory |
| `~/.clawdbot/workspace/memory/` | Daily conversation logs |
| `~/.clawdbot/workspace/skills/` | Custom skills |
| `/etc/nginx/sites-available/` | Nginx configs |
| `/var/log/nginx/` | Nginx logs |

---

## 🌍 Network Quick Reference

| Port | Service | Binding |
|------|---------|---------|
| 22 | SSH | Public |
| 80 | HTTP (redirect) | Public |
| 443 | HTTPS | Public |
| 18789 | Gateway | localhost |
| 3000 | Next.js | localhost |
| 6379 | Redis | localhost |

---

## 🔑 SSH Quick Connect

```bash
# From Windows PowerShell
ssh niaga@YOUR_VPS_IP

# With key
ssh -i ~/.ssh/id_ed25519 niaga@YOUR_VPS_IP

# Quick tunnel (local port 18789 → VPS 18789)
ssh -L 18789:localhost:18789 niaga@YOUR_VPS_IP
```

---

## 📋 Daily Operations Checklist

```
□ Check gateway health
□ Review error logs
□ Check disk usage
□ Check memory usage
□ Verify WhatsApp connected
□ Verify Telegram connected
```

---

## 🎯 One-Liner Health Check

```bash
echo "=== STATUS ===" && curl -s http://localhost:18789/health | head -1 && echo "Memory: $(free -h | grep Mem | awk '{print $3"/"$2}')" && echo "Disk: $(df -h / | tail -1 | awk '{print $3"/"$2}')"
```

---

**Print this. Keep it handy. Save hours.**
