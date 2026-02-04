#!/bin/bash
#===============================================================================
# 08-oauth-refresh.sh - OAuth Token Refresh Script
# Proactively refreshes OAuth tokens before they expire
# Run via cron: 0 */6 * * * ~/niagahub/scripts/08-oauth-refresh.sh
#===============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

CLAWDBOT_DIR="${HOME}/.clawdbot"
LOG_FILE="${HOME}/niagahub/logs/oauth-refresh.log"

log() {
    echo "$(date '+%Y-%m-%d %H:%M:%S') - $1" | tee -a "$LOG_FILE"
}

#-------------------------------------------------------------------------------
# Check if running interactively
#-------------------------------------------------------------------------------
if [ -t 0 ]; then
    echo "╔═══════════════════════════════════════════════════════════════════════╗"
    echo "║              NIAGAHUB VPS - OAUTH REFRESH                             ║"
    echo "╚═══════════════════════════════════════════════════════════════════════╝"
fi

#-------------------------------------------------------------------------------
# Check clawdbot installation
#-------------------------------------------------------------------------------
if ! command -v clawdbot &> /dev/null; then
    log "ERROR: clawdbot not found in PATH"
    exit 1
fi

#-------------------------------------------------------------------------------
# Check token status
#-------------------------------------------------------------------------------
log "Checking OAuth token status..."

# Run clawdbot doctor to check token status
DOCTOR_OUTPUT=$(clawdbot doctor 2>&1) || true

# Check for expired tokens
if echo "$DOCTOR_OUTPUT" | grep -qi "expired\|invalid\|refresh"; then
    log "WARNING: Token issues detected"
    
    # Attempt refresh
    log "Attempting OAuth refresh..."
    
    # clawdbot refresh command (if available)
    if clawdbot auth refresh 2>&1; then
        log "SUCCESS: OAuth tokens refreshed"
    else
        log "ERROR: Failed to refresh tokens automatically"
        log "Manual intervention may be required"
        
        # Send alert if Telegram configured
        if [ -n "$TELEGRAM_BOT_TOKEN" ] && [ -n "$TELEGRAM_CHAT_ID" ]; then
            curl -s -X POST \
                "https://api.telegram.org/bot$TELEGRAM_BOT_TOKEN/sendMessage" \
                -d chat_id="$TELEGRAM_CHAT_ID" \
                -d text="⚠️ NIAGAHUB OAuth Error: Token refresh failed. Manual intervention required." \
                > /dev/null 2>&1
        fi
        
        exit 1
    fi
else
    log "OK: All tokens valid"
fi

#-------------------------------------------------------------------------------
# Verify gateway connectivity
#-------------------------------------------------------------------------------
log "Verifying gateway connectivity..."

GATEWAY_PORT="${GATEWAY_PORT:-18789}"
if curl -s --max-time 5 "http://localhost:$GATEWAY_PORT/health" > /dev/null 2>&1; then
    log "OK: Gateway responding"
else
    log "WARNING: Gateway not responding, attempting restart..."
    pm2 restart niagabot-gateway 2>/dev/null || true
    sleep 5
    
    if curl -s --max-time 5 "http://localhost:$GATEWAY_PORT/health" > /dev/null 2>&1; then
        log "OK: Gateway recovered after restart"
    else
        log "ERROR: Gateway still not responding"
    fi
fi

#-------------------------------------------------------------------------------
# Log rotation
#-------------------------------------------------------------------------------
# Keep only last 1000 lines of log
if [ -f "$LOG_FILE" ]; then
    tail -1000 "$LOG_FILE" > "$LOG_FILE.tmp" && mv "$LOG_FILE.tmp" "$LOG_FILE"
fi

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
if [ -t 0 ]; then
    echo ""
    echo "╔═══════════════════════════════════════════════════════════════════════╗"
    echo "║              OAUTH REFRESH COMPLETE                                   ║"
    echo "╠═══════════════════════════════════════════════════════════════════════╣"
    echo "║  Log: $LOG_FILE"
    echo "║                                                                       ║"
    echo "║  To setup cron (every 6 hours):                                       ║"
    echo "║  crontab -e                                                           ║"
    echo "║  0 */6 * * * ~/niagahub/scripts/08-oauth-refresh.sh                   ║"
    echo "╚═══════════════════════════════════════════════════════════════════════╝"
fi

log "OAuth refresh cycle complete"
exit 0
