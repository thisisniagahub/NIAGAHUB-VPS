# 🔒 VPS Security Checklist - Pre-Deployment

> **Project**: NIAGAHUB-VPS  
> **Version**: 1.0  
> **Last Updated**: 2026-02-03

---

## ⚡ CRITICAL (Must Fix Before Deploy)

- [ ] **Gateway Port 18789**
  - [ ] NOT accessible from internet (localhost only)
  - [ ] UFW rule: `ufw deny in to any port 18789`
  
- [ ] **Exposed Tokens**
  - [ ] Delete `clawdbot-backup/` or encrypt it
  - [ ] All tokens in environment variables, not files
  - [ ] `.gitignore` excludes credentials

- [ ] **SSH Hardening**
  - [ ] Root login disabled
  - [ ] Password auth disabled
  - [ ] Non-default port (2222)
  - [ ] Key-based auth only

---

## 🔴 HIGH Priority

- [ ] **Firewall**
  - [ ] UFW enabled
  - [ ] Default deny incoming
  - [ ] Only ports 2222, 80, 443 allowed
  - [ ] Fail2ban active

- [ ] **Nginx Security**
  - [ ] Rate limiting enabled
  - [ ] Security headers present
  - [ ] HTTPS configured
  - [ ] Server version hidden

- [ ] **Webhook Protection**
  - [ ] Signature verification implemented
  - [ ] IP whitelist for webhook sources
  - [ ] Request size limits

---

## 🟡 MEDIUM Priority

- [ ] **Secrets Management**
  - [ ] No hardcoded secrets in code
  - [ ] `.env` file with proper permissions (600)
  - [ ] Token rotation policy documented

- [ ] **Logging & Monitoring**
  - [ ] PM2 logs configured
  - [ ] Nginx logs enabled
  - [ ] Failed login alerts
  - [ ] Health endpoint monitored

- [ ] **Backups**
  - [ ] Automated backup schedule
  - [ ] Offsite backup storage
  - [ ] Encryption for backups
  - [ ] Tested restore procedure

---

## 🟢 LOW Priority (Nice to Have)

- [ ] **Advanced Hardening**
  - [ ] ModSecurity WAF
  - [ ] OSSEC/Wazuh IDS
  - [ ] 2FA for SSH
  - [ ] Port knocking

- [ ] **Infrastructure**
  - [ ] VPS snapshots scheduled
  - [ ] DDoS protection activated
  - [ ] Geographic IP blocking

---

## ✅ Verification Commands

```bash
# Check SSH config
grep -E "^(PermitRootLogin|PasswordAuthentication|Port)" /etc/ssh/sshd_config

# Check UFW status
ufw status verbose

# Check fail2ban
fail2ban-client status

# Check gateway port exposure
ss -tuln | grep 18789
curl http://YOUR_VPS_IP:18789 # Should fail from outside

# Check file permissions
ls -la ~/.clawdbot/clawdbot.json
stat -c "%a" ~/.clawdbot/clawdbot.json  # Should be 600

# Check nginx config
sudo nginx -t
curl -I https://niagahub.com  # Check headers
```

---

## 📊 Security Score Target

| Category | Target | Weight |
|----------|--------|--------|
| CRITICAL | 100% | 40% |
| HIGH | 100% | 30% |
| MEDIUM | 80% | 20% |
| LOW | 50% | 10% |

**Minimum acceptable score: 85%**
