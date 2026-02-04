#!/bin/bash
#===============================================================================
# NIAGAHUB VPS - Security Hardening Script
# Version: 1.0
# Run as: root (first time), then switch to niagahub user
#===============================================================================

set -e

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB VPS SECURITY HARDENING v1.0                     ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
NEW_SSH_PORT=${SSH_PORT:-2222}
NEW_USER="niagahub"

#-------------------------------------------------------------------------------
# 1. System Update
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/8] Updating system...${NC}"
apt update && apt upgrade -y
apt install -y curl wget git unzip htop

echo -e "${GREEN}✓ System updated${NC}"

#-------------------------------------------------------------------------------
# 2. Create Non-Root User
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/8] Creating non-root user: $NEW_USER...${NC}"

if id "$NEW_USER" &>/dev/null; then
    echo "User $NEW_USER already exists, skipping..."
else
    adduser --gecos "" --disabled-password $NEW_USER
    echo "$NEW_USER:$(openssl rand -base64 32)" | chpasswd
    usermod -aG sudo $NEW_USER
    echo "$NEW_USER ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers.d/$NEW_USER
fi

# Copy SSH keys if root has them
if [ -d /root/.ssh ]; then
    mkdir -p /home/$NEW_USER/.ssh
    cp /root/.ssh/authorized_keys /home/$NEW_USER/.ssh/ 2>/dev/null || true
    chown -R $NEW_USER:$NEW_USER /home/$NEW_USER/.ssh
    chmod 700 /home/$NEW_USER/.ssh
    chmod 600 /home/$NEW_USER/.ssh/authorized_keys 2>/dev/null || true
fi

echo -e "${GREEN}✓ User $NEW_USER created${NC}"

#-------------------------------------------------------------------------------
# 3. SSH Hardening
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/8] Hardening SSH configuration...${NC}"

# Backup original config
cp /etc/ssh/sshd_config /etc/ssh/sshd_config.backup.$(date +%Y%m%d)

# Apply SSH hardening
cat > /etc/ssh/sshd_config.d/99-niagahub-hardening.conf << EOF
# NIAGAHUB SSH Hardening
Port $NEW_SSH_PORT
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
AllowUsers $NEW_USER
X11Forwarding no
EOF

systemctl restart sshd

echo -e "${GREEN}✓ SSH hardened (Port: $NEW_SSH_PORT)${NC}"

#-------------------------------------------------------------------------------
# 4. UFW Firewall
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/8] Configuring UFW firewall...${NC}"

apt install -y ufw

ufw default deny incoming
ufw default allow outgoing
ufw allow $NEW_SSH_PORT/tcp comment 'SSH'
ufw allow 80/tcp comment 'HTTP'
ufw allow 443/tcp comment 'HTTPS'

# Enable UFW (non-interactive)
echo "y" | ufw enable

echo -e "${GREEN}✓ UFW firewall configured${NC}"

#-------------------------------------------------------------------------------
# 5. Fail2ban
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/8] Installing Fail2ban...${NC}"

apt install -y fail2ban

cat > /etc/fail2ban/jail.local << EOF
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 3

[sshd]
enabled = true
port = $NEW_SSH_PORT
filter = sshd
logpath = /var/log/auth.log
maxretry = 3
bantime = 86400
EOF

systemctl enable fail2ban
systemctl restart fail2ban

echo -e "${GREEN}✓ Fail2ban installed${NC}"

#-------------------------------------------------------------------------------
# 6. Automatic Security Updates
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[6/8] Configuring automatic updates...${NC}"

apt install -y unattended-upgrades apt-listchanges

cat > /etc/apt/apt.conf.d/20auto-upgrades << EOF
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
APT::Periodic::AutocleanInterval "7";
EOF

echo -e "${GREEN}✓ Automatic updates configured${NC}"

#-------------------------------------------------------------------------------
# 7. Timezone
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[7/8] Setting timezone...${NC}"

timedatectl set-timezone Asia/Kuala_Lumpur

echo -e "${GREEN}✓ Timezone set to Asia/Kuala_Lumpur${NC}"

#-------------------------------------------------------------------------------
# 8. Create NIAGAHUB directories
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[8/8] Creating NIAGAHUB workspace...${NC}"

mkdir -p /home/$NEW_USER/niagahub
mkdir -p /home/$NEW_USER/.clawdbot
chown -R $NEW_USER:$NEW_USER /home/$NEW_USER/niagahub
chown -R $NEW_USER:$NEW_USER /home/$NEW_USER/.clawdbot

echo -e "${GREEN}✓ Workspace created${NC}"

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║                 SECURITY HARDENING COMPLETE!                          ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║                                                                       ║"
echo "║  ✓ User created:    $NEW_USER                                         ║"
echo "║  ✓ SSH Port:        $NEW_SSH_PORT                                     ║"
echo "║  ✓ Root login:      DISABLED                                          ║"
echo "║  ✓ Password auth:   DISABLED                                          ║"
echo "║  ✓ UFW:             ENABLED                                           ║"
echo "║  ✓ Fail2ban:        ENABLED                                           ║"
echo "║  ✓ Auto-updates:    ENABLED                                           ║"
echo "║                                                                       ║"
echo "║  NEXT STEPS:                                                          ║"
echo "║  1. Test SSH: ssh -p $NEW_SSH_PORT $NEW_USER@YOUR_IP                  ║"
echo "║  2. Run as $NEW_USER: /home/$NEW_USER/niagahub/scripts/install-runtime.sh ║"
echo "║                                                                       ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
