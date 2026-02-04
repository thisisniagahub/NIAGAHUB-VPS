#!/bin/bash
#===============================================================================
# 07-maintenance.sh - Maintenance & Update Procedures
# Restart, update, and maintenance operations for NiagaBot
#===============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

NIAGAHUB_DIR="${NIAGAHUB_DIR:-$HOME/niagahub}"
BACKUP_DIR="${BACKUP_DIR:-$HOME/niagahub/backups}"

show_help() {
    echo "╔═══════════════════════════════════════════════════════════════════════╗"
    echo "║              NIAGAHUB VPS - MAINTENANCE TOOL                          ║"
    echo "╚═══════════════════════════════════════════════════════════════════════╝"
    echo ""
    echo "Usage: $0 <command>"
    echo ""
    echo "Commands:"
    echo "  restart     Restart NiagaBot gateway"
    echo "  stop        Stop NiagaBot gateway"
    echo "  start       Start NiagaBot gateway"
    echo "  status      Show gateway status"
    echo "  logs        Show recent logs"
    echo "  update      Update clawdbot to latest version"
    echo "  update-os   Update system packages"
    echo "  cleanup     Clean old logs and temp files"
    echo "  backup      Create backup before maintenance"
    echo ""
}

do_restart() {
    echo -e "${YELLOW}[*] Restarting NiagaBot gateway...${NC}"
    pm2 restart niagabot-gateway 2>/dev/null || pm2 restart all
    sleep 3
    pm2 status
    echo -e "${GREEN}✓ Gateway restarted${NC}"
}

do_stop() {
    echo -e "${YELLOW}[*] Stopping NiagaBot gateway...${NC}"
    pm2 stop niagabot-gateway 2>/dev/null || pm2 stop all
    echo -e "${GREEN}✓ Gateway stopped${NC}"
}

do_start() {
    echo -e "${YELLOW}[*] Starting NiagaBot gateway...${NC}"
    pm2 start niagabot-gateway 2>/dev/null || {
        cd ~/.clawdbot
        pm2 start "clawdbot gateway" --name niagabot-gateway
    }
    sleep 3
    pm2 status
    echo -e "${GREEN}✓ Gateway started${NC}"
}

do_status() {
    echo -e "${YELLOW}[*] Gateway Status${NC}"
    pm2 status
    echo ""
    echo -e "${YELLOW}[*] Health Check${NC}"
    curl -s http://localhost:${GATEWAY_PORT:-18789}/health 2>/dev/null || echo "Gateway not responding"
    echo ""
}

do_logs() {
    echo -e "${YELLOW}[*] Recent Logs (last 50 lines)${NC}"
    pm2 logs niagabot-gateway --lines 50 --nostream 2>/dev/null || {
        echo "PM2 logs not available, checking file..."
        tail -50 "$NIAGAHUB_DIR/logs/gateway.log" 2>/dev/null || echo "No logs found"
    }
}

do_update() {
    echo -e "${YELLOW}[*] Updating clawdbot...${NC}"
    
    # Create backup first
    echo -e "${BLUE}[*] Creating backup before update...${NC}"
    ./05-backup-restore.sh backup 2>/dev/null || true
    
    # Stop gateway
    echo -e "${BLUE}[*] Stopping gateway...${NC}"
    pm2 stop niagabot-gateway 2>/dev/null || true
    
    # Update clawdbot
    echo -e "${BLUE}[*] Updating clawdbot package...${NC}"
    pnpm update -g clawdbot
    
    # Verify installation
    echo -e "${BLUE}[*] Verifying installation...${NC}"
    clawdbot --version
    
    # Start gateway
    echo -e "${BLUE}[*] Starting gateway...${NC}"
    pm2 start niagabot-gateway 2>/dev/null || {
        cd ~/.clawdbot
        pm2 start "clawdbot gateway" --name niagabot-gateway
    }
    
    sleep 3
    pm2 status
    echo -e "${GREEN}✓ Update complete${NC}"
}

do_update_os() {
    echo -e "${YELLOW}[*] Updating system packages...${NC}"
    
    sudo apt update
    sudo apt upgrade -y
    sudo apt autoremove -y
    sudo apt autoclean
    
    echo -e "${GREEN}✓ System updated${NC}"
    
    # Check if reboot required
    if [ -f /var/run/reboot-required ]; then
        echo -e "${YELLOW}⚠ Reboot required!${NC}"
        echo "Run 'sudo reboot' when ready"
    fi
}

do_cleanup() {
    echo -e "${YELLOW}[*] Cleaning up...${NC}"
    
    # Rotate PM2 logs
    pm2 flush 2>/dev/null || true
    echo -e "${GREEN}✓ PM2 logs flushed${NC}"
    
    # Clean old backups (keep last 5)
    if [ -d "$BACKUP_DIR" ]; then
        cd "$BACKUP_DIR"
        ls -t *.tar.gz 2>/dev/null | tail -n +6 | xargs -r rm -f
        echo -e "${GREEN}✓ Old backups cleaned (kept last 5)${NC}"
    fi
    
    # Clean temp files
    rm -rf /tmp/niagahub-* 2>/dev/null || true
    echo -e "${GREEN}✓ Temp files cleaned${NC}"
    
    # Clean apt cache
    sudo apt autoclean 2>/dev/null || true
    echo -e "${GREEN}✓ APT cache cleaned${NC}"
    
    # Show disk usage
    echo ""
    echo -e "${BLUE}Disk usage:${NC}"
    df -h /
}

do_backup() {
    echo -e "${YELLOW}[*] Creating maintenance backup...${NC}"
    
    BACKUP_NAME="maintenance_$(date +%Y%m%d_%H%M%S)"
    
    if [ -f "$HOME/niagahub/scripts/05-backup-restore.sh" ]; then
        "$HOME/niagahub/scripts/05-backup-restore.sh" backup
    else
        # Manual backup
        mkdir -p "$BACKUP_DIR"
        tar -czvf "$BACKUP_DIR/${BACKUP_NAME}.tar.gz" \
            ~/.clawdbot/clawdbot.json \
            ~/.clawdbot/credentials/ \
            ~/.clawdbot/memory/ \
            2>/dev/null || true
        echo -e "${GREEN}✓ Backup created: ${BACKUP_NAME}.tar.gz${NC}"
    fi
}

#-------------------------------------------------------------------------------
# Main
#-------------------------------------------------------------------------------
case "${1:-help}" in
    restart)    do_restart ;;
    stop)       do_stop ;;
    start)      do_start ;;
    status)     do_status ;;
    logs)       do_logs ;;
    update)     do_update ;;
    update-os)  do_update_os ;;
    cleanup)    do_cleanup ;;
    backup)     do_backup ;;
    help|*)     show_help ;;
esac
