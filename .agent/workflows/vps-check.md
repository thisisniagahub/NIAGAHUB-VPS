---
description: Check VPS health and NiagaBot status
---

# VPS Health Check Workflow

Quick commands to verify VPS and NiagaBot are running correctly.

// turbo-all

## Quick Health Check

### 1. Check SSH Connectivity

```bash
ssh -p 2222 niagahub@YOUR_VPS_IP "echo 'SSH OK'" 
```

### 2. Check Gateway Status

```bash
ssh -p 2222 niagahub@YOUR_VPS_IP "pm2 status niagabot-gateway"
```

### 3. Check Gateway Health Endpoint

```bash
curl -s http://YOUR_VPS_IP:18789/health || echo "Gateway not responding"
```

### 4. Check Nginx Status

```bash
ssh -p 2222 niagahub@YOUR_VPS_IP "sudo systemctl status nginx --no-pager"
```

### 5. Check System Resources

```bash
ssh -p 2222 niagahub@YOUR_VPS_IP "free -h && df -h && uptime"
```

## Full Diagnostics

For detailed health check, run on VPS:

```bash
# SSH first
ssh -p 2222 niagahub@YOUR_VPS_IP

# Run clawdbot doctor
clawdbot doctor

# Check logs
pm2 logs niagabot-gateway --lines 50

# Check fail2ban status
sudo fail2ban-client status

# Check UFW status
sudo ufw status verbose
```

## Common Issues & Fixes

### Gateway Not Responding

```bash
pm2 restart niagabot-gateway
pm2 logs niagabot-gateway --lines 20
```

### Nginx Error

```bash
sudo nginx -t
sudo systemctl restart nginx
```

### OAuth Token Expired

```bash
clawdbot auth refresh
pm2 restart niagabot-gateway
```

### High Memory Usage

```bash
pm2 restart niagabot-gateway
free -h
```
