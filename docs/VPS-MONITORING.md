# 📊 VPS Monitoring - Health & Alerts

> **Never let your NiagaBot go down silently**

---

## 🎯 Monitoring Checklist

```
ESSENTIAL MONITORING:
□ Gateway health endpoint
□ Service status (systemd)
□ Disk usage alerts
□ Memory usage alerts
□ WhatsApp session status
□ OAuth token expiry
```

---

## 💓 Health Check Script

### Create Health Check

```bash
#!/bin/bash
# /home/niaga/scripts/health-check.sh

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo "======================================"
echo "   NIAGABOT HEALTH CHECK"
echo "   $(date '+%Y-%m-%d %H:%M:%S')"
echo "======================================"
echo ""

# 1. Gateway Health
echo -n "Gateway Health: "
HEALTH=$(curl -s http://localhost:18789/health 2>/dev/null)
if [ $? -eq 0 ] && [ ! -z "$HEALTH" ]; then
    echo -e "${GREEN}✓ Running${NC}"
else
    echo -e "${RED}✗ DOWN!${NC}"
fi

# 2. Systemd Service
echo -n "Systemd Service: "
if systemctl --user is-active --quiet clawdbot-gateway.service; then
    echo -e "${GREEN}✓ Active${NC}"
else
    echo -e "${RED}✗ Inactive${NC}"
fi

# 3. WhatsApp Session
echo -n "WhatsApp Session: "
if [ -d "$HOME/.clawdbot/credentials/whatsapp" ]; then
    WA_FILES=$(ls -A $HOME/.clawdbot/credentials/whatsapp 2>/dev/null | wc -l)
    if [ "$WA_FILES" -gt 0 ]; then
        echo -e "${GREEN}✓ Connected${NC}"
    else
        echo -e "${YELLOW}⚠ No session${NC}"
    fi
else
    echo -e "${RED}✗ Not configured${NC}"
fi

# 4. Memory Usage
echo -n "Memory Usage: "
MEM_PERCENT=$(free | grep Mem | awk '{printf("%.0f"), $3/$2 * 100.0}')
if [ "$MEM_PERCENT" -lt 80 ]; then
    echo -e "${GREEN}✓ ${MEM_PERCENT}%${NC}"
elif [ "$MEM_PERCENT" -lt 90 ]; then
    echo -e "${YELLOW}⚠ ${MEM_PERCENT}%${NC}"
else
    echo -e "${RED}✗ ${MEM_PERCENT}% CRITICAL${NC}"
fi

# 5. Disk Usage
echo -n "Disk Usage: "
DISK_PERCENT=$(df -h / | tail -1 | awk '{print $5}' | tr -d '%')
if [ "$DISK_PERCENT" -lt 80 ]; then
    echo -e "${GREEN}✓ ${DISK_PERCENT}%${NC}"
elif [ "$DISK_PERCENT" -lt 90 ]; then
    echo -e "${YELLOW}⚠ ${DISK_PERCENT}%${NC}"
else
    echo -e "${RED}✗ ${DISK_PERCENT}% CRITICAL${NC}"
fi

# 6. Nginx Status
echo -n "Nginx: "
if systemctl is-active --quiet nginx; then
    echo -e "${GREEN}✓ Running${NC}"
else
    echo -e "${RED}✗ Stopped${NC}"
fi

# 7. Uptime
echo -n "System Uptime: "
uptime -p

echo ""
echo "======================================"
```

### Make Executable

```bash
chmod +x /home/niaga/scripts/health-check.sh

# Run test
./health-check.sh
```

---

## 🔔 Alert Script (Telegram Notifications)

### Create Alert Script

```bash
#!/bin/bash
# /home/niaga/scripts/alert.sh

# Telegram Bot Token and Chat ID
BOT_TOKEN="YOUR_BOT_TOKEN"
CHAT_ID="YOUR_CHAT_ID"

# Send alert function
send_alert() {
    MESSAGE="$1"
    curl -s -X POST "https://api.telegram.org/bot${BOT_TOKEN}/sendMessage" \
        -d "chat_id=${CHAT_ID}" \
        -d "text=🚨 NIAGABOT ALERT

${MESSAGE}

Time: $(date '+%Y-%m-%d %H:%M:%S')
Server: $(hostname)" \
        -d "parse_mode=HTML" > /dev/null 2>&1
}

# Check gateway
HEALTH=$(curl -s http://localhost:18789/health 2>/dev/null)
if [ $? -ne 0 ] || [ -z "$HEALTH" ]; then
    send_alert "Gateway is DOWN! ❌

Please check immediately:
• SSH into VPS
• Run: systemctl --user status clawdbot-gateway
• Run: npx clawdbot gateway start"
fi

# Check memory
MEM_PERCENT=$(free | grep Mem | awk '{printf("%.0f"), $3/$2 * 100.0}')
if [ "$MEM_PERCENT" -gt 90 ]; then
    send_alert "Memory CRITICAL: ${MEM_PERCENT}% ⚠️

Consider:
• Restart gateway: npx clawdbot gateway stop && npx clawdbot gateway start
• Check for memory leaks
• Consider upgrading VPS"
fi

# Check disk
DISK_PERCENT=$(df -h / | tail -1 | awk '{print $5}' | tr -d '%')
if [ "$DISK_PERCENT" -gt 90 ]; then
    send_alert "Disk CRITICAL: ${DISK_PERCENT}% 💾

Consider:
• Clean logs: journalctl --vacuum-size=100M
• Remove old backups
• Check ~/.clawdbot/workspace/memory"
fi
```

### Setup Cron Job

```bash
# Edit crontab
crontab -e

# Run health check every 5 minutes
*/5 * * * * /home/niaga/scripts/alert.sh

# Daily summary at 9 AM
0 9 * * * /home/niaga/scripts/health-check.sh | mail -s "NiagaBot Daily Report" your@email.com
```

---

## 📈 System Monitoring Commands

### Quick Status Dashboard

```bash
# One-liner status check
echo "=== NIAGABOT STATUS ===" && \
curl -s http://localhost:18789/health | head -1 && \
systemctl --user status clawdbot-gateway --no-pager | head -3 && \
echo "Memory: $(free -h | grep Mem | awk '{print $3"/"$2}')" && \
echo "Disk: $(df -h / | tail -1 | awk '{print $3"/"$2}')"
```

### Log Monitoring

```bash
# Follow gateway logs
journalctl --user -u clawdbot-gateway -f

# Last 100 lines
journalctl --user -u clawdbot-gateway -n 100

# Filter errors only
journalctl --user -u clawdbot-gateway --grep="error|Error|ERROR"
```

### Resource Monitoring

```bash
# Real-time system monitor
htop

# Process tree
pstree -p $(pgrep -f clawdbot)

# Network connections
ss -tlnp | grep -E "18789|3000|6379"
```

---

## 📊 Monitoring Dashboard (Web)

### Option 1: Netdata (Free, Self-hosted)

```bash
# One-line install
bash <(curl -Ss https://get.netdata.cloud/kickstart.sh)

# Access at http://YOUR_VPS_IP:19999
```

### Option 2: UptimeKuma (Free, Self-hosted)

```bash
# Using Docker
docker run -d \
  --name uptime-kuma \
  -p 3001:3001 \
  -v uptime-kuma:/app/data \
  louislam/uptime-kuma:1

# Access at http://YOUR_VPS_IP:3001
```

### Option 3: External (Recommended)

| Service | Free Tier | Features |
|---------|-----------|----------|
| **UptimeRobot** | 50 monitors | HTTP check, alerts |
| **Cronitor** | 5 monitors | Cron, health checks |
| **Healthchecks.io** | 20 checks | Cron monitoring |
| **BetterStack** | 50 monitors | Incidents, status page |

---

## 🔄 Auto-Recovery Script

```bash
#!/bin/bash
# /home/niaga/scripts/auto-recover.sh

# Check if gateway is running
if ! curl -s http://localhost:18789/health > /dev/null 2>&1; then
    echo "[$(date)] Gateway down, attempting recovery..."
    
    # Stop any existing process
    npx clawdbot gateway stop 2>/dev/null
    
    # Wait 5 seconds
    sleep 5
    
    # Start gateway
    npx clawdbot gateway start
    
    # Wait for startup
    sleep 10
    
    # Verify
    if curl -s http://localhost:18789/health > /dev/null 2>&1; then
        echo "[$(date)] Recovery successful!"
        # Send Telegram alert
        /home/niaga/scripts/alert.sh "Gateway recovered automatically! ✅"
    else
        echo "[$(date)] Recovery FAILED!"
        /home/niaga/scripts/alert.sh "Auto-recovery FAILED! Manual intervention needed! 🆘"
    fi
fi
```

### Add to Cron

```bash
# Run auto-recovery every minute
* * * * * /home/niaga/scripts/auto-recover.sh >> /home/niaga/logs/recovery.log 2>&1
```

---

## 📋 Monitoring Metrics

| Metric | Warning | Critical | Action |
|--------|---------|----------|--------|
| Memory % | >80% | >90% | Restart gateway |
| Disk % | >80% | >90% | Clean logs/backups |
| CPU % | >80% | >95% | Check processes |
| Gateway Response | >5s | No response | Auto-recover |
| WhatsApp Status | Disconnected | - | Re-login |
| OAuth Token | <24h expiry | Expired | Refresh token |

---

## ✅ Monitoring Complete

```
┌─────────────────────────────────────────────────────────────────┐
│                  MONITORING STATUS                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ✅ Health Check Script             /scripts/health-check.sh    │
│  ✅ Alert Script                     /scripts/alert.sh           │
│  ✅ Auto-Recovery                    /scripts/auto-recover.sh    │
│  ✅ Cron Jobs                        Every 1-5 minutes           │
│  ✅ Telegram Alerts                  Configured                  │
│  ✅ Log Monitoring                   journalctl                  │
│                                                                  │
│  STATUS: 🟢 MONITORED 24/7                                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

**Monitoring is your eyes when you're sleeping.**
