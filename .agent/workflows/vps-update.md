---
description: Update NiagaBot and system packages on VPS
---

# VPS Update

Update NiagaBot (clawdbot) and system packages.

## Prerequisites

- SSH access to VPS
- Backup created (recommended)

## Steps

// turbo

1. Connect to VPS:

```bash
ssh niagahub@154.41.240.138 -p 2222
```

1. Create backup first (IMPORTANT):

```bash
cd ~/niagahub/scripts
./05-backup-restore.sh backup
```

1. Update clawdbot:

```bash
./07-maintenance.sh update
```

1. (Optional) Update OS packages:

```bash
./07-maintenance.sh update-os
```

1. Verify gateway is running:

```bash
pm2 status
curl -s http://localhost:18789/health
```

## Quick Update (clawdbot only)

```bash
ssh niagahub@154.41.240.138 -p 2222 "cd ~/niagahub/scripts && ./07-maintenance.sh update"
```

## Full System Update

```bash
ssh niagahub@154.41.240.138 -p 2222 "cd ~/niagahub/scripts && ./05-backup-restore.sh backup && ./07-maintenance.sh update && ./07-maintenance.sh update-os"
```

## Rollback (if update fails)

```bash
# Stop gateway
pm2 stop niagabot-gateway

# Restore from backup
./05-backup-restore.sh restore ~/niagahub/backups/LATEST.tar.gz

# Start gateway
pm2 start niagabot-gateway
```

## Post-Update Checks

1. Check gateway status: `pm2 status`
2. Check logs: `pm2 logs --lines 20`
3. Test health: `curl http://localhost:18789/health`
4. Send test message via WhatsApp/Telegram
