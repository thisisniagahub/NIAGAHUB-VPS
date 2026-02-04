---
description: Deploy NiagaBot to VPS from scratch or update existing deployment
---

# NiagaBot VPS Deployment Workflow

## Prerequisites

- VPS sudah purchased (Hostinger Singapore)
- SSH key dah setup
- Domain pointing to VPS IP

## Deployment Steps

// turbo-all

### 1. Connect to VPS

```bash
ssh -p 2222 niagahub@YOUR_VPS_IP
```

### 2. First-Time Setup (Run Once)

```bash
# Security hardening (as root)
sudo bash ~/niagahub/scripts/01-security-hardening.sh

# Install runtime (as niagahub user)
bash ~/niagahub/scripts/02-install-runtime.sh
source ~/.bashrc
```

### 3. Deploy NiagaBot

```bash
bash ~/niagahub/scripts/03-deploy-niagabot.sh
```

### 4. Setup Nginx Reverse Proxy

```bash
bash ~/niagahub/scripts/04-nginx-setup.sh
```

### 5. Verify Deployment

```bash
# Check gateway health
curl http://localhost:18789/health

# Check PM2 status
pm2 status

# Check nginx
sudo nginx -t
sudo systemctl status nginx

# Run diagnostics
clawdbot doctor
```

### 6. Create Initial Backup

```bash
bash ~/niagahub/scripts/05-backup-restore.sh backup
```

## Quick Update Deployment

If updating existing deployment:

```bash
# 1. SSH to VPS
ssh -p 2222 niagahub@YOUR_VPS_IP

# 2. Create backup first
bash ~/niagahub/scripts/05-backup-restore.sh backup

# 3. Pull latest changes (if using git)
cd ~/.clawdbot && git pull

# 4. Restart gateway
pm2 restart niagabot-gateway

# 5. Verify
pm2 logs niagabot-gateway --lines 20
```

## Rollback

If something goes wrong:

```bash
# List available backups
bash ~/niagahub/scripts/05-backup-restore.sh list

# Restore from backup
bash ~/niagahub/scripts/05-backup-restore.sh restore <backup_file>
```
