#!/bin/bash
#===============================================================================
# NIAGAHUB VPS - NiagaBot Deployment Script
# Version: 1.0
# Run as: niagahub user (after runtime installation)
#===============================================================================

set -e

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB - NIAGABOT DEPLOYMENT v1.0                      ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration
GATEWAY_PORT=${GATEWAY_PORT:-18789}
NIAGAHUB_DIR="$HOME/niagahub"
CLAWDBOT_DIR="$HOME/.clawdbot"

#-------------------------------------------------------------------------------
# Pre-flight checks
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[0/6] Pre-flight checks...${NC}"

# Check if clawdbot is installed
if ! command -v clawdbot &> /dev/null; then
    echo -e "${RED}✗ clawdbot not installed. Run 02-install-runtime.sh first!${NC}"
    exit 1
fi

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo -e "${RED}✗ pnpm not installed. Run 02-install-runtime.sh first!${NC}"
    exit 1
fi

# Check if pm2 is installed
if ! command -v pm2 &> /dev/null; then
    echo -e "${RED}✗ PM2 not installed. Run 02-install-runtime.sh first!${NC}"
    exit 1
fi

echo -e "${GREEN}✓ All dependencies installed${NC}"

#-------------------------------------------------------------------------------
# 1. Create directory structure
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/6] Creating directory structure...${NC}"

mkdir -p "$NIAGAHUB_DIR"/{logs,backups,data,configs}
mkdir -p "$CLAWDBOT_DIR"/{credentials,memory,sandbox,devices}

echo -e "${GREEN}✓ Directories created${NC}"

#-------------------------------------------------------------------------------
# 2. Initialize clawdbot if not already
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/6] Checking clawdbot initialization...${NC}"

if [ ! -f "$CLAWDBOT_DIR/clawdbot.json" ]; then
    echo "Running clawdbot onboard..."
    clawdbot onboard --install-daemon
    echo -e "${BLUE}ℹ Follow OAuth prompts to authenticate${NC}"
else
    echo "clawdbot already initialized, skipping onboard..."
fi

echo -e "${GREEN}✓ clawdbot ready${NC}"

#-------------------------------------------------------------------------------
# 3. Configure clawdbot.json
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/6] Verifying configuration...${NC}"

if [ -f "$CLAWDBOT_DIR/clawdbot.json" ]; then
    # Check if gateway port is configured correctly
    CURRENT_PORT=$(jq -r '.gateway.port // 0' "$CLAWDBOT_DIR/clawdbot.json" 2>/dev/null || echo "0")
    
    if [ "$CURRENT_PORT" != "$GATEWAY_PORT" ]; then
        echo "Updating gateway port to $GATEWAY_PORT..."
        jq ".gateway.port = $GATEWAY_PORT" "$CLAWDBOT_DIR/clawdbot.json" > "$CLAWDBOT_DIR/clawdbot.json.tmp"
        mv "$CLAWDBOT_DIR/clawdbot.json.tmp" "$CLAWDBOT_DIR/clawdbot.json"
    fi
    
    echo -e "${GREEN}✓ Configuration verified${NC}"
else
    echo -e "${RED}✗ clawdbot.json not found. Run clawdbot onboard first!${NC}"
    exit 1
fi

#-------------------------------------------------------------------------------
# 4. Start gateway with PM2
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/6] Starting NiagaBot gateway...${NC}"

# Stop existing if running
pm2 delete niagabot-gateway 2>/dev/null || true

# Start with PM2
pm2 start "clawdbot gateway" --name niagabot-gateway \
    --log "$NIAGAHUB_DIR/logs/gateway.log" \
    --time \
    --max-memory-restart 500M

# Save PM2 config
pm2 save

echo -e "${GREEN}✓ Gateway started with PM2${NC}"

#-------------------------------------------------------------------------------
# 5. Health check
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/6] Running health check...${NC}"

# Wait for gateway to start
sleep 5

# Check if gateway is responding
if curl -s -o /dev/null -w "%{http_code}" http://localhost:$GATEWAY_PORT/health 2>/dev/null | grep -q "200"; then
    echo -e "${GREEN}✓ Gateway health check passed${NC}"
else
    echo -e "${YELLOW}⚠ Gateway health check pending (may need a few more seconds)${NC}"
fi

# Check PM2 status
pm2 status niagabot-gateway

#-------------------------------------------------------------------------------
# 6. Run clawdbot doctor
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[6/6] Running diagnostics...${NC}"

clawdbot doctor || true

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║                 NIAGABOT DEPLOYMENT COMPLETE!                         ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║                                                                       ║"
echo "║  ✓ Gateway Port:    $GATEWAY_PORT                                     ║"
echo "║  ✓ PM2 Process:     niagabot-gateway                                  ║"
echo "║  ✓ Logs:            $NIAGAHUB_DIR/logs/gateway.log                    ║"
echo "║  ✓ Config:          $CLAWDBOT_DIR/clawdbot.json                       ║"
echo "║                                                                       ║"
echo "║  USEFUL COMMANDS:                                                     ║"
echo "║  • pm2 logs niagabot-gateway    ← View logs                           ║"
echo "║  • pm2 restart niagabot-gateway ← Restart gateway                     ║"
echo "║  • pm2 monit                    ← Monitor dashboard                   ║"
echo "║  • clawdbot doctor              ← Run diagnostics                     ║"
echo "║                                                                       ║"
echo "║  NEXT STEPS:                                                          ║"
echo "║  1. Run 04-nginx-setup.sh to configure reverse proxy                  ║"
echo "║  2. Configure WhatsApp/Telegram channels                              ║"
echo "║                                                                       ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
