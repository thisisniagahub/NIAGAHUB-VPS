#!/bin/bash
#===============================================================================
# ELITE REAPER - Security Audit Script
# Automated security assessment for VPS/servers
#===============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Counters
PASS=0
FAIL=0
WARN=0

# Output
REPORT_FILE="${1:-security_audit_$(date +%Y%m%d_%H%M%S).md}"

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              ELITE REAPER - SECURITY AUDIT                            ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Helper functions
check_pass() {
    echo -e "${GREEN}[PASS]${NC} $1"
    ((PASS++))
    echo "- ✅ $1" >> "$REPORT_FILE"
}

check_fail() {
    echo -e "${RED}[FAIL]${NC} $1"
    ((FAIL++))
    echo "- ❌ **$1**" >> "$REPORT_FILE"
}

check_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
    ((WARN++))
    echo "- ⚠️ $1" >> "$REPORT_FILE"
}

# Initialize report
cat > "$REPORT_FILE" << EOF
# Security Audit Report
**Date:** $(date)
**Hostname:** $(hostname)
**OS:** $(cat /etc/os-release 2>/dev/null | grep PRETTY_NAME | cut -d'"' -f2 || uname -a)

---

## Findings

EOF

#-------------------------------------------------------------------------------
# 1. SSH Security
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[1/10] SSH Security${NC}"
echo -e "\n### SSH Security\n" >> "$REPORT_FILE"

# Root login disabled
if grep -q "^PermitRootLogin no" /etc/ssh/sshd_config 2>/dev/null; then
    check_pass "Root login disabled"
else
    check_fail "Root login not disabled"
fi

# Password auth disabled
if grep -q "^PasswordAuthentication no" /etc/ssh/sshd_config 2>/dev/null; then
    check_pass "Password authentication disabled"
else
    check_fail "Password authentication enabled"
fi

# Non-default port
SSH_PORT=$(grep "^Port " /etc/ssh/sshd_config 2>/dev/null | awk '{print $2}' || echo "22")
if [ "$SSH_PORT" != "22" ]; then
    check_pass "SSH on non-default port ($SSH_PORT)"
else
    check_warn "SSH on default port 22"
fi

#-------------------------------------------------------------------------------
# 2. Firewall
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[2/10] Firewall${NC}"
echo -e "\n### Firewall\n" >> "$REPORT_FILE"

# UFW enabled
if ufw status 2>/dev/null | grep -q "Status: active"; then
    check_pass "UFW firewall active"
else
    check_fail "UFW firewall not active"
fi

# Default deny incoming
if ufw status verbose 2>/dev/null | grep -q "deny (incoming)"; then
    check_pass "Default deny incoming"
else
    check_warn "Default not set to deny incoming"
fi

#-------------------------------------------------------------------------------
# 3. Fail2ban
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[3/10] Fail2ban${NC}"
echo -e "\n### Fail2ban\n" >> "$REPORT_FILE"

if systemctl is-active --quiet fail2ban 2>/dev/null; then
    check_pass "Fail2ban active"
    BANNED=$(fail2ban-client status sshd 2>/dev/null | grep "Currently banned" | awk '{print $NF}' || echo "0")
    echo "  Currently banned IPs: $BANNED"
else
    check_fail "Fail2ban not active"
fi

#-------------------------------------------------------------------------------
# 4. System Updates
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[4/10] System Updates${NC}"
echo -e "\n### System Updates\n" >> "$REPORT_FILE"

# Check for updates
UPDATES=$(apt list --upgradable 2>/dev/null | wc -l)
if [ "$UPDATES" -le 1 ]; then
    check_pass "System fully updated"
else
    check_warn "$((UPDATES-1)) updates available"
fi

# Auto updates enabled
if [ -f /etc/apt/apt.conf.d/20auto-upgrades ]; then
    check_pass "Automatic updates configured"
else
    check_warn "Automatic updates not configured"
fi

#-------------------------------------------------------------------------------
# 5. User Security
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[5/10] User Security${NC}"
echo -e "\n### User Security\n" >> "$REPORT_FILE"

# No empty passwords
EMPTY_PASS=$(awk -F: '($2 == "") {print $1}' /etc/shadow 2>/dev/null | wc -l)
if [ "$EMPTY_PASS" -eq 0 ]; then
    check_pass "No users with empty passwords"
else
    check_fail "$EMPTY_PASS users with empty passwords"
fi

# Root has password
ROOT_PASS=$(grep "^root:" /etc/shadow 2>/dev/null | cut -d: -f2)
if [ "$ROOT_PASS" != "*" ] && [ "$ROOT_PASS" != "!" ]; then
    check_warn "Root account has password set (consider disabling)"
else
    check_pass "Root account locked"
fi

#-------------------------------------------------------------------------------
# 6. File Permissions
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[6/10] File Permissions${NC}"
echo -e "\n### File Permissions\n" >> "$REPORT_FILE"

# /etc/shadow permissions
SHADOW_PERM=$(stat -c "%a" /etc/shadow 2>/dev/null || echo "unknown")
if [ "$SHADOW_PERM" = "640" ] || [ "$SHADOW_PERM" = "600" ]; then
    check_pass "/etc/shadow permissions correct ($SHADOW_PERM)"
else
    check_fail "/etc/shadow permissions too open ($SHADOW_PERM)"
fi

# World-writable files
WORLD_WRITABLE=$(find /etc -type f -perm -0002 2>/dev/null | wc -l)
if [ "$WORLD_WRITABLE" -eq 0 ]; then
    check_pass "No world-writable files in /etc"
else
    check_fail "$WORLD_WRITABLE world-writable files in /etc"
fi

#-------------------------------------------------------------------------------
# 7. Network Services
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[7/10] Network Services${NC}"
echo -e "\n### Network Services\n" >> "$REPORT_FILE"

# Listening services
LISTENING=$(ss -tuln | grep LISTEN | wc -l)
echo "  $LISTENING services listening"

# Check for dangerous ports
if ss -tuln | grep -q ":23 "; then
    check_fail "Telnet (port 23) is listening"
else
    check_pass "Telnet not exposed"
fi

if ss -tuln | grep -q ":21 "; then
    check_warn "FTP (port 21) is listening"
else
    check_pass "FTP not exposed"
fi

#-------------------------------------------------------------------------------
# 8. Sensitive Files
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[8/10] Sensitive Files${NC}"
echo -e "\n### Sensitive Files\n" >> "$REPORT_FILE"

# Check for exposed tokens
if grep -r "bot.*token\|api.*key\|secret" /home /var/www 2>/dev/null | grep -v ".git" | head -1 > /dev/null; then
    check_warn "Potential secrets found in files (check manually)"
else
    check_pass "No obvious secrets in common paths"
fi

# .git exposed
if [ -d "/var/www/.git" ] || [ -d "/var/www/html/.git" ]; then
    check_fail ".git directory in web root"
else
    check_pass "No .git in web root"
fi

#-------------------------------------------------------------------------------
# 9. Logging
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[9/10] Logging${NC}"
echo -e "\n### Logging\n" >> "$REPORT_FILE"

# Syslog running
if systemctl is-active --quiet rsyslog 2>/dev/null; then
    check_pass "Syslog active"
else
    check_warn "Syslog not active"
fi

# Auth log exists
if [ -f "/var/log/auth.log" ]; then
    check_pass "Auth log exists"
else
    check_fail "Auth log missing"
fi

#-------------------------------------------------------------------------------
# 10. Application Security (NiagaBot specific)
#-------------------------------------------------------------------------------
echo -e "\n${BLUE}[10/10] Application Security${NC}"
echo -e "\n### Application Security\n" >> "$REPORT_FILE"

# Check if gateway port exposed to internet
if ss -tuln | grep -q ":18789 " && ufw status | grep -q "18789.*ALLOW.*Anywhere"; then
    check_fail "Gateway port 18789 exposed to internet"
else
    check_pass "Gateway port not exposed to internet"
fi

# Check clawdbot config permissions
if [ -f "$HOME/.clawdbot/clawdbot.json" ]; then
    CLAWDBOT_PERM=$(stat -c "%a" "$HOME/.clawdbot/clawdbot.json" 2>/dev/null || echo "unknown")
    if [ "$CLAWDBOT_PERM" = "600" ]; then
        check_pass "clawdbot.json permissions correct"
    else
        check_warn "clawdbot.json permissions too open ($CLAWDBOT_PERM), should be 600"
    fi
fi

# PM2 running
if command -v pm2 &> /dev/null && pm2 list 2>/dev/null | grep -q "online"; then
    check_pass "PM2 processes running"
else
    check_warn "PM2 not running or no processes"
fi

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
cat >> "$REPORT_FILE" << EOF

---

## Summary

| Status | Count |
|--------|-------|
| ✅ PASS | $PASS |
| ❌ FAIL | $FAIL |
| ⚠️ WARN | $WARN |

**Security Score:** $((PASS * 100 / (PASS + FAIL + WARN)))%

---

*Generated by Elite Reaper Security Audit*
EOF

echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              AUDIT COMPLETE                                           ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
printf "║  %-14s %-10s                                          ║\n" "✅ PASS:" "$PASS"
printf "║  %-14s %-10s                                          ║\n" "❌ FAIL:" "$FAIL"
printf "║  %-14s %-10s                                          ║\n" "⚠️ WARN:" "$WARN"
echo "║                                                                       ║"
echo "║  Report: $REPORT_FILE"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Exit with failure if any critical issues
if [ "$FAIL" -gt 0 ]; then
    exit 1
fi
