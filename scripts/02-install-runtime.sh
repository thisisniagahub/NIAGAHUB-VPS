#!/bin/bash
#===============================================================================
# NIAGAHUB VPS - Runtime Installation Script
# Version: 1.0
# Run as: niagahub user (non-root)
#===============================================================================

set -e

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB RUNTIME INSTALLATION v1.0                       ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

#-------------------------------------------------------------------------------
# 1. Install Node.js 20.x LTS
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/5] Installing Node.js 20.x LTS...${NC}"

curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

echo "Node.js version: $(node --version)"
echo "npm version: $(npm --version)"

echo -e "${GREEN}✓ Node.js installed${NC}"

#-------------------------------------------------------------------------------
# 2. Install pnpm
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/5] Installing pnpm...${NC}"

curl -fsSL https://get.pnpm.io/install.sh | sh -

# Add pnpm to PATH for current session
export PNPM_HOME="$HOME/.local/share/pnpm"
export PATH="$PNPM_HOME:$PATH"

# Add to bashrc if not already there
if ! grep -q "PNPM_HOME" ~/.bashrc; then
    echo 'export PNPM_HOME="$HOME/.local/share/pnpm"' >> ~/.bashrc
    echo 'export PATH="$PNPM_HOME:$PATH"' >> ~/.bashrc
fi

echo "pnpm version: $(pnpm --version)"

echo -e "${GREEN}✓ pnpm installed${NC}"

#-------------------------------------------------------------------------------
# 3. Install PM2
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/5] Installing PM2...${NC}"

pnpm add -g pm2

# Setup PM2 startup
pm2 startup systemd -u $USER --hp $HOME | tail -1 | sudo bash

echo -e "${GREEN}✓ PM2 installed${NC}"

#-------------------------------------------------------------------------------
# 4. Install clawdbot (NiagaBot)
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/5] Installing clawdbot...${NC}"

pnpm add -g clawdbot

echo "clawdbot version: $(clawdbot --version)"

echo -e "${GREEN}✓ clawdbot installed${NC}"

#-------------------------------------------------------------------------------
# 5. Setup workspace
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/5] Setting up workspace...${NC}"

mkdir -p ~/niagahub/{logs,backups,data}
mkdir -p ~/.clawdbot

# Create log rotation config
sudo tee /etc/logrotate.d/niagahub > /dev/null << EOF
$HOME/niagahub/logs/*.log {
    daily
    missingok
    rotate 14
    compress
    delaycompress
    notifempty
    create 0640 $USER $USER
}
EOF

echo -e "${GREEN}✓ Workspace ready${NC}"

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║                 RUNTIME INSTALLATION COMPLETE!                        ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║                                                                       ║"
echo "║  ✓ Node.js:    $(node --version)                                      ║"
echo "║  ✓ pnpm:       Installed                                              ║"
echo "║  ✓ PM2:        Installed                                              ║"
echo "║  ✓ clawdbot:   Installed                                              ║"
echo "║                                                                       ║"
echo "║  NEXT STEPS:                                                          ║"
echo "║  1. Run: clawdbot onboard --install-daemon                            ║"
echo "║  2. Authenticate OAuth when prompted                                  ║"
echo "║  3. Configure: ~/.clawdbot/clawdbot.json                              ║"
echo "║                                                                       ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

echo ""
echo -e "${YELLOW}Run 'source ~/.bashrc' to update PATH, then proceed with onboarding.${NC}"
