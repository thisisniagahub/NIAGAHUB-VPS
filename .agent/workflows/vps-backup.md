---
description: Create backup of NiagaBot configuration and credentials
---

# VPS Backup

Create a backup of all NiagaBot critical files.

## Prerequisites

- SSH access to VPS
- Backup script deployed

## Steps

// turbo

1. Connect to VPS:

```bash
ssh niagahub@154.41.240.138 -p 2222
```

1. Run backup script:

```bash
cd ~/niagahub/scripts
./05-backup-restore.sh backup
```

1. Verify backup created:

```bash
ls -la ~/niagahub/backups/
```

## Quick One-Liner (from local)

```bash
ssh niagahub@154.41.240.138 -p 2222 "cd ~/niagahub/scripts && ./05-backup-restore.sh backup && ls -la ~/niagahub/backups/ | tail -3"
```

## What Gets Backed Up

- `~/.clawdbot/clawdbot.json` - Main configuration
- `~/.clawdbot/credentials/` - OAuth credentials
- `~/.clawdbot/memory/` - Conversation memory
- `~/.clawdbot/devices/` - Device sessions
- `~/.clawdbot/telegram/` - Telegram sessions
- `~/.clawdbot/identity/` - Bot identity

## Backup Rotation

- Keeps last 5 backups automatically
- Old backups are deleted during new backup

## Restore (if needed)

```bash
./05-backup-restore.sh restore ~/niagahub/backups/BACKUP_NAME.tar.gz
```

## Download Backup to Local

```bash
scp -P 2222 niagahub@154.41.240.138:~/niagahub/backups/LATEST.tar.gz ./
```
