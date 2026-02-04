# Hostinger VPS Setup for NiagaBot

## Quick Reference

**Recommended Plan:** VPS 2 ($8.99/mo) or VPS 3 ($15.99/mo)

- 8GB RAM, 4 vCPU, 100GB NVMe (VPS 2)
- 16GB RAM, 8 vCPU, 200GB NVMe (VPS 3)

---

## Step 1: Order VPS

1. Go to [hostinger.com/vps](https://hostinger.com/vps)
2. Select **VPS 2** (8GB RAM) - cukup untuk 1000 users
3. Choose **Ubuntu 22.04** as OS
4. Set root password, enable SSH keys
5. Complete purchase

---

## Step 2: Initial Server Setup

```bash
# SSH into VPS
ssh root@YOUR_VPS_IP

# Update system
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com | sh
systemctl enable docker
systemctl start docker

# Install Docker Compose
apt install docker-compose-plugin -y

# Verify
docker --version
docker compose version
```

---

## Step 3: Create Project Directory

```bash
# Create directory
mkdir -p /opt/niagabot
cd /opt/niagabot

# Clone or copy files
# Option A: From GitHub
git clone https://github.com/YOUR_REPO/niagabot-multiapp.git .

# Option B: Copy from local (run from Windows)
# scp -r niagabot-multiapp/* root@YOUR_VPS_IP:/opt/niagabot/
```

---

## Step 4: Configure Environment

```bash
cd /opt/niagabot

# Create .env from template
cp .env.example .env
nano .env
```

**Edit `.env`:**

```env
# Supabase (get from dashboard)
SUPABASE_URL=https://xxx.supabase.co
SUPABASE_KEY=eyJhbGci...service-role-key

# Telegram Bot Token (from @BotFather)
TELEGRAM_BOT_TOKEN=123456:ABC-DEF...

# Your WhatsApp number
WA_ALLOWED_NUMBERS=+601169416694

# Redis
REDIS_URL=redis://redis:6379

# Worker
WORKER_CONCURRENCY=5
```

---

## Step 5: Deploy

```bash
cd /opt/niagabot

# Start all services
docker compose up -d

# Check status
docker compose ps

# View logs
docker compose logs -f
```

---

## Step 6: Firewall Setup

```bash
# Install UFW
apt install ufw -y

# Allow SSH
ufw allow 22/tcp

# Allow NiagaBot ports (optional, for debugging)
ufw allow 18789/tcp  # WhatsApp Gateway
ufw allow 19001/tcp  # Telegram Gateway

# Enable firewall
ufw enable

# Verify
ufw status
```

---

## Step 7: SSL & Domain (Optional)

```bash
# Install Nginx
apt install nginx certbot python3-certbot-nginx -y

# Setup reverse proxy
nano /etc/nginx/sites-available/niagabot

# Add:
server {
    listen 80;
    server_name niagabot.yourdomain.com;
    
    location / {
        proxy_pass http://localhost:18789;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}

# Enable site
ln -s /etc/nginx/sites-available/niagabot /etc/nginx/sites-enabled/
nginx -t && systemctl reload nginx

# Get SSL
certbot --nginx -d niagabot.yourdomain.com
```

---

## Useful Commands

```bash
# Restart services
docker compose restart

# View specific logs
docker compose logs -f gateway-whatsapp
docker compose logs -f worker

# Stop all
docker compose down

# Update
git pull && docker compose up -d --build

# Health check
curl http://localhost:18789/health
```

---

## Monitoring

```bash
# System resources
htop

# Docker stats
docker stats

# Disk usage
df -h
```

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | `lsof -i :18789` then `kill PID` |
| Redis connection failed | `docker compose restart redis` |
| Gateway not starting | Check logs: `docker compose logs gateway-whatsapp` |
| Out of memory | Upgrade VPS or reduce `WORKER_CONCURRENCY` |

---

## Cost Summary

| Item | Monthly |
|------|---------|
| Hostinger VPS 2 | $8.99 |
| Domain (optional) | ~$1 |
| **Total** | **~$10/month** |
