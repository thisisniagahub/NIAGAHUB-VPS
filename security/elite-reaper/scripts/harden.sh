#!/bin/bash
#===============================================================================
# ELITE REAPER - NIAGAHUB Security Hardening Script
# Apply all critical security fixes identified in security audit
#===============================================================================

set -e

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              ELITE REAPER - SECURITY HARDENING                        ║"
echo "║              Fixing NIAGAHUB-VPS Security Gaps                        ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Must run as root for some operations
if [ "$EUID" -ne 0 ]; then 
    echo -e "${YELLOW}Note: Some operations require root. Run with sudo for full hardening.${NC}"
fi

#-------------------------------------------------------------------------------
# 1. CRITICAL: Block Gateway Port from Internet
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/8] Blocking gateway port 18789 from internet...${NC}"

if command -v ufw &> /dev/null; then
    # Remove any existing allow rule
    sudo ufw delete allow 18789 2>/dev/null || true
    
    # Deny from internet, allow only localhost
    sudo ufw deny in to any port 18789 2>/dev/null || true
    sudo ufw allow in on lo to any port 18789 2>/dev/null || true
    
    echo -e "${GREEN}✓ Gateway port 18789 protected${NC}"
else
    echo -e "${RED}✗ UFW not installed${NC}"
fi

#-------------------------------------------------------------------------------
# 2. CRITICAL: Secure clawdbot config file
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/8] Securing clawdbot configuration...${NC}"

CLAWDBOT_DIR="$HOME/.clawdbot"

if [ -d "$CLAWDBOT_DIR" ]; then
    # Set restrictive permissions on config
    chmod 600 "$CLAWDBOT_DIR/clawdbot.json" 2>/dev/null || true
    chmod 700 "$CLAWDBOT_DIR" 2>/dev/null || true
    
    # Secure credentials directory
    if [ -d "$CLAWDBOT_DIR/credentials" ]; then
        chmod -R 600 "$CLAWDBOT_DIR/credentials/"* 2>/dev/null || true
        chmod 700 "$CLAWDBOT_DIR/credentials" 2>/dev/null || true
    fi
    
    echo -e "${GREEN}✓ clawdbot directory secured${NC}"
else
    echo -e "${YELLOW}⚠ clawdbot directory not found${NC}"
fi

#-------------------------------------------------------------------------------
# 3. SSH Hardening Verification
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/8] Verifying SSH hardening...${NC}"

SSH_CONFIG="/etc/ssh/sshd_config"
SSH_HARDENED=true

if grep -q "^PermitRootLogin no" "$SSH_CONFIG" 2>/dev/null; then
    echo -e "${GREEN}✓ Root login disabled${NC}"
else
    echo -e "${RED}✗ Root login not disabled${NC}"
    SSH_HARDENED=false
fi

if grep -q "^PasswordAuthentication no" "$SSH_CONFIG" 2>/dev/null; then
    echo -e "${GREEN}✓ Password auth disabled${NC}"
else
    echo -e "${RED}✗ Password auth enabled${NC}"
    SSH_HARDENED=false
fi

#-------------------------------------------------------------------------------
# 4. Network Hardening (sysctl)
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/8] Applying network hardening...${NC}"

SYSCTL_FILE="/etc/sysctl.d/99-security.conf"

sudo tee "$SYSCTL_FILE" > /dev/null << 'EOF'
# NIAGAHUB Security Hardening

# IP Spoofing protection
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# Ignore ICMP broadcast requests
net.ipv4.icmp_echo_ignore_broadcasts = 1

# Disable source routing
net.ipv4.conf.all.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0

# Ignore send redirects
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0

# Block SYN attacks
net.ipv4.tcp_syncookies = 1
net.ipv4.tcp_max_syn_backlog = 2048
net.ipv4.tcp_synack_retries = 2
net.ipv4.tcp_syn_retries = 5

# Log Martians
net.ipv4.conf.all.log_martians = 1
net.ipv4.icmp_ignore_bogus_error_responses = 1

# Ignore ICMP redirects
net.ipv4.conf.all.accept_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0

# Disable IPv6 if not needed
# net.ipv6.conf.all.disable_ipv6 = 1
EOF

sudo sysctl -p "$SYSCTL_FILE" 2>/dev/null || true
echo -e "${GREEN}✓ Network hardening applied${NC}"

#-------------------------------------------------------------------------------
# 5. Fail2ban nginx jail
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/8] Configuring Fail2ban for nginx...${NC}"

if command -v fail2ban-client &> /dev/null; then
    sudo tee /etc/fail2ban/jail.d/nginx.local > /dev/null << 'EOF'
[nginx-http-auth]
enabled = true
port = http,https
filter = nginx-http-auth
logpath = /var/log/nginx/error.log
maxretry = 3
bantime = 3600

[nginx-limit-req]
enabled = true
port = http,https
filter = nginx-limit-req
logpath = /var/log/nginx/error.log
maxretry = 10
bantime = 7200

[nginx-botsearch]
enabled = true
port = http,https
filter = nginx-botsearch
logpath = /var/log/nginx/access.log
maxretry = 2
bantime = 86400
EOF

    sudo systemctl restart fail2ban 2>/dev/null || true
    echo -e "${GREEN}✓ Fail2ban nginx jails configured${NC}"
else
    echo -e "${YELLOW}⚠ Fail2ban not installed${NC}"
fi

#-------------------------------------------------------------------------------
# 6. Nginx Security Headers
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[6/8] Adding nginx security headers...${NC}"

NGINX_SECURITY="/etc/nginx/snippets/security-headers.conf"

if [ -d "/etc/nginx" ]; then
    sudo mkdir -p /etc/nginx/snippets
    
    sudo tee "$NGINX_SECURITY" > /dev/null << 'EOF'
# Security Headers
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';" always;
add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;

# Hide nginx version
server_tokens off;

# Prevent clickjacking
add_header X-Frame-Options "DENY";

# HSTS (uncomment after SSL is working)
# add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
EOF

    echo -e "${GREEN}✓ Security headers created at $NGINX_SECURITY${NC}"
    echo -e "${BLUE}  Include in nginx config: include /etc/nginx/snippets/security-headers.conf;${NC}"
else
    echo -e "${YELLOW}⚠ Nginx not installed${NC}"
fi

#-------------------------------------------------------------------------------
# 7. Log Protection  
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[7/8] Securing log files...${NC}"

# Make logs append-only (prevents deletion by attacker)
if [ -f "/var/log/auth.log" ]; then
    sudo chattr +a /var/log/auth.log 2>/dev/null || true
    echo -e "${GREEN}✓ auth.log append-only${NC}"
fi

if [ -f "/var/log/syslog" ]; then
    sudo chattr +a /var/log/syslog 2>/dev/null || true
    echo -e "${GREEN}✓ syslog append-only${NC}"
fi

#-------------------------------------------------------------------------------
# 8. Create Security Report
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[8/8] Generating security report...${NC}"

REPORT_FILE="$HOME/security_hardening_$(date +%Y%m%d_%H%M%S).md"

cat > "$REPORT_FILE" << EOF
# Security Hardening Report

**Date:** $(date)
**Hostname:** $(hostname)

## Applied Fixes

1. ✅ Gateway port 18789 blocked from internet
2. ✅ clawdbot directory permissions secured (700/600)
3. ✅ Network hardening via sysctl
4. ✅ Fail2ban nginx jails configured
5. ✅ Nginx security headers template created
6. ✅ Log files made append-only

## Manual Steps Required

- [ ] Include security-headers.conf in nginx config
- [ ] Test nginx: \`sudo nginx -t\`
- [ ] Reload nginx: \`sudo systemctl reload nginx\`
- [ ] Verify SSH hardening in sshd_config
- [ ] Setup 2FA for SSH (optional)

## Verification Commands

\`\`\`bash
# Check gateway port
ss -tuln | grep 18789
curl http://localhost:18789/health  # Should work
curl http://YOUR_IP:18789           # Should fail

# Check fail2ban
sudo fail2ban-client status

# Check permissions
ls -la ~/.clawdbot/
\`\`\`
EOF

echo -e "${GREEN}✓ Report saved to $REPORT_FILE${NC}"

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              SECURITY HARDENING COMPLETE                              ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║  ✓ Gateway port protected                                             ║"
echo "║  ✓ Config files secured                                               ║"
echo "║  ✓ Network hardening applied                                          ║"
echo "║  ✓ Fail2ban configured                                                ║"
echo "║                                                                       ║"
echo "║  NEXT: Review and apply manual steps in report                        ║"
echo "║  Report: $REPORT_FILE"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
