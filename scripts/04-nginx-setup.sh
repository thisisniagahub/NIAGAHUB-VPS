#!/bin/bash
#===============================================================================
# NIAGAHUB VPS - Nginx Reverse Proxy Setup
# Version: 1.0
# Run as: niagahub user with sudo
#===============================================================================

set -e

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB - NGINX SETUP v1.0                              ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration
DOMAIN=${DOMAIN:-"niagahub.com"}
GATEWAY_PORT=${GATEWAY_PORT:-18789}
EMAIL=${EMAIL:-"admin@niagahub.com"}

#-------------------------------------------------------------------------------
# 1. Install Nginx
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[1/5] Installing Nginx...${NC}"

sudo apt update
sudo apt install -y nginx

sudo systemctl enable nginx

echo -e "${GREEN}✓ Nginx installed${NC}"

#-------------------------------------------------------------------------------
# 2. Create Nginx configuration
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[2/5] Creating Nginx configuration...${NC}"

sudo tee /etc/nginx/sites-available/niagahub << EOF
# NIAGAHUB Nginx Configuration
# Generated: $(date)

# Rate limiting zone
limit_req_zone \$binary_remote_addr zone=niagahub_limit:10m rate=10r/s;

# Upstream for NiagaBot gateway
upstream niagabot_gateway {
    server 127.0.0.1:$GATEWAY_PORT;
    keepalive 32;
}

server {
    listen 80;
    listen [::]:80;
    server_name $DOMAIN www.$DOMAIN;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    # Rate limiting
    limit_req zone=niagahub_limit burst=20 nodelay;

    # Health check endpoint
    location /health {
        proxy_pass http://niagabot_gateway/health;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        access_log off;
    }

    # API endpoints
    location /api/ {
        proxy_pass http://niagabot_gateway/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Webhook endpoints (WhatsApp, Telegram)
    location /webhook/ {
        proxy_pass http://niagabot_gateway/webhook/;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # Default location
    location / {
        proxy_pass http://niagabot_gateway/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # Deny access to hidden files
    location ~ /\. {
        deny all;
    }

    # Logs
    access_log /var/log/nginx/niagahub.access.log;
    error_log /var/log/nginx/niagahub.error.log;
}
EOF

echo -e "${GREEN}✓ Configuration created${NC}"

#-------------------------------------------------------------------------------
# 3. Enable site and test
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[3/5] Enabling site...${NC}"

# Enable site
sudo ln -sf /etc/nginx/sites-available/niagahub /etc/nginx/sites-enabled/

# Remove default if exists
sudo rm -f /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

echo -e "${GREEN}✓ Site enabled${NC}"

#-------------------------------------------------------------------------------
# 4. Install Certbot and get SSL
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[4/5] Setting up SSL with Certbot...${NC}"

sudo apt install -y certbot python3-certbot-nginx

echo -e "${BLUE}ℹ Attempting to get SSL certificate for $DOMAIN...${NC}"

# Try to get certificate (may fail if domain not pointing to this server)
if sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN --non-interactive --agree-tos -m $EMAIL 2>/dev/null; then
    echo -e "${GREEN}✓ SSL certificate installed${NC}"
else
    echo -e "${YELLOW}⚠ SSL setup skipped (domain may not be pointing to this server yet)${NC}"
    echo -e "${YELLOW}  Run manually: sudo certbot --nginx -d $DOMAIN${NC}"
fi

#-------------------------------------------------------------------------------
# 5. Restart Nginx
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[5/5] Restarting Nginx...${NC}"

sudo systemctl restart nginx

echo -e "${GREEN}✓ Nginx restarted${NC}"

#-------------------------------------------------------------------------------
# Summary
#-------------------------------------------------------------------------------
echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║                 NGINX SETUP COMPLETE!                                 ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║                                                                       ║"
echo "║  ✓ Domain:          $DOMAIN                                           ║"
echo "║  ✓ Proxy to:        127.0.0.1:$GATEWAY_PORT                           ║"
echo "║  ✓ Rate limit:      10 req/s with burst 20                            ║"
echo "║  ✓ Config file:     /etc/nginx/sites-available/niagahub               ║"
echo "║                                                                       ║"
echo "║  ENDPOINTS:                                                           ║"
echo "║  • http://$DOMAIN/health    ← Health check                            ║"
echo "║  • http://$DOMAIN/api/      ← API endpoints                           ║"
echo "║  • http://$DOMAIN/webhook/  ← Webhook receivers                       ║"
echo "║                                                                       ║"
echo "║  USEFUL COMMANDS:                                                     ║"
echo "║  • sudo nginx -t                ← Test config                         ║"
echo "║  • sudo systemctl reload nginx  ← Reload config                       ║"
echo "║  • sudo tail -f /var/log/nginx/niagahub.error.log ← View errors       ║"
echo "║                                                                       ║"
echo "║  TO ADD SSL LATER:                                                    ║"
echo "║  sudo certbot --nginx -d $DOMAIN                                      ║"
echo "║                                                                       ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
