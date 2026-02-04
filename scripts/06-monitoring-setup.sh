#!/bin/bash
#===============================================================================
# 06-monitoring-setup.sh - Monitoring & Alerting Setup
# Sets up UptimeRobot, Telegram alerts, and health monitoring
#===============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB VPS - MONITORING SETUP                          ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

#-------------------------------------------------------------------------------
# Configuration
#-------------------------------------------------------------------------------
NIAGAHUB_DIR="${NIAGAHUB_DIR:-$HOME/niagahub}"
GATEWAY_PORT="${GATEWAY_PORT:-18789}"
DOMAIN="${DOMAIN:-niagahub.com}"

# Telegram Alert Config (set these in .env)
TELEGRAM_BOT_TOKEN="${TELEGRAM_BOT_TOKEN:-}"
TELEGRAM_CHAT_ID="${TELEGRAM_CHAT_ID:-}"

#-------------------------------------------------------------------------------
# Create Monitoring Scripts Directory
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/5] Creating monitoring scripts...${NC}"

mkdir -p "$NIAGAHUB_DIR/monitoring"

#-------------------------------------------------------------------------------
# Create Health Check Script
#-------------------------------------------------------------------------------
cat > "$NIAGAHUB_DIR/monitoring/health-check.sh" << 'EOF'
#!/bin/bash
# Health check script - run via cron every 5 minutes

GATEWAY_PORT="${GATEWAY_PORT:-18789}"
HEALTH_URL="http://localhost:$GATEWAY_PORT/health"

# Check gateway
if ! curl -s --max-time 10 "$HEALTH_URL" > /dev/null 2>&1; then
    echo "CRITICAL: Gateway not responding"
    # Try to restart
    pm2 restart niagabot-gateway 2>/dev/null || true
    exit 1
fi

# Check disk space (alert if > 80%)
DISK_USAGE=$(df -h / | awk 'NR==2 {print $5}' | tr -d '%')
if [ "$DISK_USAGE" -gt 80 ]; then
    echo "WARNING: Disk usage at ${DISK_USAGE}%"
    exit 2
fi

# Check memory (alert if > 90%)
MEM_USAGE=$(free | awk '/Mem:/ {printf("%.0f", $3/$2 * 100)}')
if [ "$MEM_USAGE" -gt 90 ]; then
    echo "WARNING: Memory usage at ${MEM_USAGE}%"
    exit 2
fi

echo "OK: All systems healthy"
exit 0
EOF

chmod +x "$NIAGAHUB_DIR/monitoring/health-check.sh"
echo -e "${GREEN}✓ Health check script created${NC}"

#-------------------------------------------------------------------------------
# Create Telegram Alert Script
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/5] Creating Telegram alerting...${NC}"

cat > "$NIAGAHUB_DIR/monitoring/send-alert.sh" << 'EOF'
#!/bin/bash
# Send alert to Telegram

TELEGRAM_BOT_TOKEN="${TELEGRAM_BOT_TOKEN:-}"
TELEGRAM_CHAT_ID="${TELEGRAM_CHAT_ID:-}"

if [ -z "$TELEGRAM_BOT_TOKEN" ] || [ -z "$TELEGRAM_CHAT_ID" ]; then
    echo "Telegram not configured, skipping alert"
    exit 0
fi

MESSAGE="$1"
HOSTNAME=$(hostname)
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')

FORMATTED_MESSAGE="🚨 *NIAGAHUB ALERT*
━━━━━━━━━━━━━━━
📍 Host: \`$HOSTNAME\`
⏰ Time: \`$TIMESTAMP\`
━━━━━━━━━━━━━━━
$MESSAGE"

curl -s -X POST \
    "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/sendMessage" \
    -d chat_id="$TELEGRAM_CHAT_ID" \
    -d parse_mode="Markdown" \
    -d text="$FORMATTED_MESSAGE" > /dev/null

echo "Alert sent to Telegram"
EOF

chmod +x "$NIAGAHUB_DIR/monitoring/send-alert.sh"
echo -e "${GREEN}✓ Telegram alert script created${NC}"

#-------------------------------------------------------------------------------
# Create Monitoring Wrapper
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/5] Creating monitoring wrapper...${NC}"

cat > "$NIAGAHUB_DIR/monitoring/monitor.sh" << 'EOF'
#!/bin/bash
# Main monitoring script - runs health check and sends alerts if needed

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Run health check
OUTPUT=$("$SCRIPT_DIR/health-check.sh" 2>&1)
EXIT_CODE=$?

if [ $EXIT_CODE -ne 0 ]; then
    # Send alert
    "$SCRIPT_DIR/send-alert.sh" "$OUTPUT"
fi

# Log result
echo "$(date): Exit=$EXIT_CODE - $OUTPUT" >> "$HOME/niagahub/logs/health.log"
EOF

chmod +x "$NIAGAHUB_DIR/monitoring/monitor.sh"
echo -e "${GREEN}✓ Monitoring wrapper created${NC}"

#-------------------------------------------------------------------------------
# Setup Cron Job
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/5] Setting up cron job...${NC}"

# Add cron job for every 5 minutes
CRON_JOB="*/5 * * * * $NIAGAHUB_DIR/monitoring/monitor.sh >> $NIAGAHUB_DIR/logs/cron.log 2>&1"

# Check if already exists
if ! crontab -l 2>/dev/null | grep -q "monitor.sh"; then
    (crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -
    echo -e "${GREEN}✓ Cron job added (every 5 minutes)${NC}"
else
    echo -e "${YELLOW}⚠ Cron job already exists${NC}"
fi

#-------------------------------------------------------------------------------
# Create Status Dashboard Script
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/5] Creating status dashboard...${NC}"

cat > "$NIAGAHUB_DIR/monitoring/status.sh" << 'EOF'
#!/bin/bash
# Quick status dashboard

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB STATUS DASHBOARD                                ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
echo ""

# System info
echo "📊 SYSTEM"
echo "   Uptime: $(uptime -p)"
echo "   Load: $(cat /proc/loadavg | awk '{print $1, $2, $3}')"
echo ""

# Resources
echo "💾 RESOURCES"
echo "   Memory: $(free -h | awk '/Mem:/ {print $3 "/" $2}')"
echo "   Disk: $(df -h / | awk 'NR==2 {print $3 "/" $2 " (" $5 " used)"}')"
echo ""

# Services
echo "🔧 SERVICES"
if pm2 list 2>/dev/null | grep -q "online"; then
    echo "   Gateway: ✅ Online"
else
    echo "   Gateway: ❌ Offline"
fi

if systemctl is-active --quiet nginx 2>/dev/null; then
    echo "   Nginx: ✅ Active"
else
    echo "   Nginx: ❌ Inactive"
fi

if systemctl is-active --quiet fail2ban 2>/dev/null; then
    echo "   Fail2ban: ✅ Active"
else
    echo "   Fail2ban: ⚠️ Not running"
fi
echo ""

# Recent health
echo "📋 RECENT HEALTH (last 5)"
tail -5 "$HOME/niagahub/logs/health.log" 2>/dev/null || echo "   No logs yet"
echo ""
EOF

chmod +x "$NIAGAHUB_DIR/monitoring/status.sh"
echo -e "${GREEN}✓ Status dashboard created${NC}"

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              MONITORING SETUP COMPLETE                                ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║  Scripts created in: $NIAGAHUB_DIR/monitoring/"
echo "║                                                                       ║"
echo "║  • health-check.sh  - Check gateway, disk, memory                     ║"
echo "║  • send-alert.sh    - Send Telegram alerts                            ║"
echo "║  • monitor.sh       - Main wrapper (runs via cron)                    ║"
echo "║  • status.sh        - Quick status dashboard                          ║"
echo "║                                                                       ║"
echo "║  Cron: Runs every 5 minutes                                           ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║  NEXT STEPS:                                                          ║"
echo "║  1. Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in ~/.bashrc          ║"
echo "║  2. Test: ./monitoring/status.sh                                      ║"
echo "║  3. Setup UptimeRobot for external monitoring                         ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
