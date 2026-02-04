# 📖 NIAGAHUB VPS Operations Runbook

> **Version**: 1.0  
> **Last Updated**: 2026-02-03

---

## 🚀 Quick Reference

| Action | Command |
|--------|---------|
| Check Status | `./07-maintenance.sh status` |
| View Logs | `./07-maintenance.sh logs` |
| Restart Gateway | `./07-maintenance.sh restart` |
| Create Backup | `./05-backup-restore.sh backup` |
| Run Audit | `./security/elite-reaper/scripts/audit.sh` |

---

## 📍 Important Locations

```
/home/niagahub/
├── niagahub/
│   ├── scripts/        # Automation scripts
│   ├── configs/        # Configuration templates
│   ├── security/       # Elite-reaper tools
│   ├── logs/           # Application logs
│   ├── backups/        # Backup storage
│   └── monitoring/     # Health check scripts
└── .clawdbot/
    ├── clawdbot.json   # Main config (CRITICAL)
    ├── credentials/    # OAuth tokens
    ├── memory/         # Conversation history
    └── devices/        # WhatsApp sessions
```

---

## 🔧 Daily Operations

### Morning Check

```bash
./monitoring/status.sh
pm2 status
tail -20 ~/niagahub/logs/health.log
```

### Check Gateway Health

```bash
curl -s http://localhost:18789/health
```

### View Recent Errors

```bash
pm2 logs niagabot-gateway --lines 50 --err
```

---

## 🔄 Routine Maintenance

### Weekly

- [ ] Review health logs
- [ ] Check disk space: `df -h`
- [ ] Review fail2ban: `sudo fail2ban-client status`
- [ ] Verify backups exist

### Monthly  

- [ ] Full system update: `./07-maintenance.sh update-os`
- [ ] Review security audit: `./audit.sh`
- [ ] Download backup to external storage
- [ ] Review OAuth token expiry

---

## 🚨 Emergency Procedures

### Gateway Not Responding

```bash
# 1. Check status
pm2 status

# 2. Check logs for errors
pm2 logs niagabot-gateway --lines 100

# 3. Restart gateway
pm2 restart niagabot-gateway

# 4. If still failing, check config
clawdbot doctor
```

### High Memory Usage

```bash
# 1. Check memory
free -h

# 2. Restart gateway (clears memory)
pm2 restart niagabot-gateway

# 3. If persistent, check for leaks
pm2 monit
```

### Disk Full

```bash
# 1. Check usage
df -h

# 2. Clean old logs
./07-maintenance.sh cleanup

# 3. Check large files
du -sh ~/niagahub/* | sort -h

# 4. Remove old backups if needed
ls -la ~/niagahub/backups/
```

### OAuth Token Expired

```bash
# 1. Check token status
clawdbot doctor

# 2. Refresh tokens
clawdbot auth refresh

# 3. If refresh fails, re-authenticate
clawdbot auth login
```

---

## 📊 Key Metrics to Monitor

| Metric | Normal | Warning | Critical |
|--------|--------|---------|----------|
| CPU Usage | <50% | 50-80% | >80% |
| Memory | <60% | 60-80% | >80% |
| Disk | <70% | 70-85% | >85% |
| Response Time | <500ms | 500-2000ms | >2000ms |

---

## 📞 Escalation

1. **Check logs** → Most issues visible here
2. **Restart gateway** → Fixes 80% of issues
3. **Restore from backup** → If config corrupted
4. **Check GitHub issues** → clawdbot repo
5. **VPS provider support** → Infrastructure issues

---

## 📝 Change Log

Document all changes here:

| Date | Change | By |
|------|--------|-----|
| 2026-02-03 | Initial runbook created | Antigravity |
