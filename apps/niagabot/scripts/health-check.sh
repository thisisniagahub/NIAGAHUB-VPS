#!/bin/bash
# NiagaBot Health Check Script

set -e

echo "🏥 NiagaBot Health Check"
echo "========================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check functions
check_service() {
    local name=$1
    local url=$2
    
    if curl -s -f "$url" > /dev/null 2>&1; then
        echo -e "  ${GREEN}✓${NC} $name"
        return 0
    else
        echo -e "  ${RED}✗${NC} $name"
        return 1
    fi
}

check_container() {
    local name=$1
    
    if docker ps --format '{{.Names}}' | grep -q "^$name$"; then
        local status=$(docker inspect --format='{{.State.Health.Status}}' "$name" 2>/dev/null || echo "running")
        if [ "$status" = "healthy" ] || [ "$status" = "running" ]; then
            echo -e "  ${GREEN}✓${NC} $name ($status)"
            return 0
        else
            echo -e "  ${YELLOW}!${NC} $name ($status)"
            return 1
        fi
    else
        echo -e "  ${RED}✗${NC} $name (not running)"
        return 1
    fi
}

# Header
echo ""
echo "📦 Containers:"
check_container "niagabot-redis"
check_container "niagabot-whatsapp"
check_container "niagabot-telegram"
check_container "niagabot-worker"

echo ""
echo "🔌 Services:"
check_service "Redis" "redis://localhost:6379" || true
check_service "WhatsApp Gateway" "http://localhost:18789/health" || true
check_service "Telegram Gateway" "http://localhost:19001/health" || true

echo ""
echo "📊 Stats:"
PENDING=$(docker exec niagabot-redis redis-cli LLEN jobs:pending 2>/dev/null || echo "N/A")
PROCESSING=$(docker exec niagabot-redis redis-cli LLEN jobs:processing 2>/dev/null || echo "N/A")
echo "  Pending jobs: $PENDING"
echo "  Processing: $PROCESSING"

echo ""
echo "========================"
echo "✅ Health check complete"
