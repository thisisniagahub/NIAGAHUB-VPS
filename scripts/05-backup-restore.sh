#!/bin/bash
#===============================================================================
# NIAGAHUB VPS - Backup and Restore Script
# Version: 1.0
# Run as: niagahub user
#===============================================================================

set -e

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              NIAGAHUB - BACKUP & RESTORE v1.0                         ║"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration
BACKUP_DIR="${BACKUP_DIR:-$HOME/niagahub/backups}"
CLAWDBOT_DIR="$HOME/.clawdbot"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_NAME="niagabot_backup_$TIMESTAMP"
MAX_BACKUPS=${MAX_BACKUPS:-7}

# Usage
usage() {
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  backup    Create a new backup"
    echo "  restore   Restore from a backup"
    echo "  list      List available backups"
    echo "  clean     Remove old backups (keep last $MAX_BACKUPS)"
    echo "  help      Show this help"
    echo ""
    echo "Examples:"
    echo "  $0 backup"
    echo "  $0 restore niagabot_backup_20260203_120000.tar.gz"
    echo "  $0 list"
}

#-------------------------------------------------------------------------------
# Backup function
#-------------------------------------------------------------------------------
do_backup() {
    echo -e "\n${YELLOW}Creating backup: $BACKUP_NAME${NC}"
    
    mkdir -p "$BACKUP_DIR"
    
    # Create temporary directory
    TEMP_DIR=$(mktemp -d)
    trap "rm -rf $TEMP_DIR" EXIT
    
    mkdir -p "$TEMP_DIR/$BACKUP_NAME"
    
    # Backup clawdbot.json (core config)
    if [ -f "$CLAWDBOT_DIR/clawdbot.json" ]; then
        cp "$CLAWDBOT_DIR/clawdbot.json" "$TEMP_DIR/$BACKUP_NAME/"
        echo -e "${GREEN}✓ clawdbot.json${NC}"
    fi
    
    # Backup credentials directory
    if [ -d "$CLAWDBOT_DIR/credentials" ]; then
        cp -r "$CLAWDBOT_DIR/credentials" "$TEMP_DIR/$BACKUP_NAME/"
        echo -e "${GREEN}✓ credentials/${NC}"
    fi
    
    # Backup memory directory
    if [ -d "$CLAWDBOT_DIR/memory" ]; then
        cp -r "$CLAWDBOT_DIR/memory" "$TEMP_DIR/$BACKUP_NAME/"
        echo -e "${GREEN}✓ memory/${NC}"
    fi
    
    # Backup devices (WhatsApp sessions)
    if [ -d "$CLAWDBOT_DIR/devices" ]; then
        cp -r "$CLAWDBOT_DIR/devices" "$TEMP_DIR/$BACKUP_NAME/"
        echo -e "${GREEN}✓ devices/${NC}"
    fi
    
    # Backup telegram sessions
    if [ -d "$CLAWDBOT_DIR/telegram" ]; then
        cp -r "$CLAWDBOT_DIR/telegram" "$TEMP_DIR/$BACKUP_NAME/"
        echo -e "${GREEN}✓ telegram/${NC}"
    fi
    
    # Backup identity
    if [ -d "$CLAWDBOT_DIR/identity" ]; then
        cp -r "$CLAWDBOT_DIR/identity" "$TEMP_DIR/$BACKUP_NAME/"
        echo -e "${GREEN}✓ identity/${NC}"
    fi
    
    # Create manifest
    cat > "$TEMP_DIR/$BACKUP_NAME/manifest.json" << EOF
{
    "timestamp": "$TIMESTAMP",
    "created_at": "$(date -Iseconds)",
    "hostname": "$(hostname)",
    "clawdbot_version": "$(clawdbot --version 2>/dev/null || echo 'unknown')",
    "files": [
        "clawdbot.json",
        "credentials/",
        "memory/",
        "devices/",
        "telegram/",
        "identity/"
    ]
}
EOF
    
    # Create compressed archive
    tar -czvf "$BACKUP_DIR/$BACKUP_NAME.tar.gz" -C "$TEMP_DIR" "$BACKUP_NAME"
    
    # Calculate size
    SIZE=$(du -h "$BACKUP_DIR/$BACKUP_NAME.tar.gz" | cut -f1)
    
    echo ""
    echo -e "${GREEN}✓ Backup created: $BACKUP_DIR/$BACKUP_NAME.tar.gz ($SIZE)${NC}"
    
    # Clean old backups
    clean_old_backups
}

#-------------------------------------------------------------------------------
# Restore function
#-------------------------------------------------------------------------------
do_restore() {
    BACKUP_FILE="$1"
    
    if [ -z "$BACKUP_FILE" ]; then
        echo -e "${RED}Error: Please specify a backup file${NC}"
        echo "Usage: $0 restore <backup_file>"
        list_backups
        exit 1
    fi
    
    # Find backup file
    if [ -f "$BACKUP_FILE" ]; then
        FULL_PATH="$BACKUP_FILE"
    elif [ -f "$BACKUP_DIR/$BACKUP_FILE" ]; then
        FULL_PATH="$BACKUP_DIR/$BACKUP_FILE"
    else
        echo -e "${RED}Error: Backup file not found: $BACKUP_FILE${NC}"
        list_backups
        exit 1
    fi
    
    echo -e "\n${YELLOW}Restoring from: $FULL_PATH${NC}"
    
    # Confirm
    read -p "This will overwrite current configuration. Continue? [y/N] " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Cancelled."
        exit 0
    fi
    
    # Stop gateway if running
    echo -e "${BLUE}ℹ Stopping gateway...${NC}"
    pm2 stop niagabot-gateway 2>/dev/null || true
    
    # Create pre-restore backup
    echo -e "${BLUE}ℹ Creating pre-restore backup...${NC}"
    PRERESTORE_BACKUP="$BACKUP_DIR/prerestore_$TIMESTAMP.tar.gz"
    tar -czvf "$PRERESTORE_BACKUP" -C "$HOME" ".clawdbot" 2>/dev/null || true
    
    # Extract backup
    TEMP_DIR=$(mktemp -d)
    trap "rm -rf $TEMP_DIR" EXIT
    
    tar -xzvf "$FULL_PATH" -C "$TEMP_DIR"
    
    # Find extracted directory
    EXTRACTED_DIR=$(ls -d "$TEMP_DIR"/*/ | head -1)
    
    # Restore files
    if [ -f "$EXTRACTED_DIR/clawdbot.json" ]; then
        cp "$EXTRACTED_DIR/clawdbot.json" "$CLAWDBOT_DIR/"
        echo -e "${GREEN}✓ clawdbot.json restored${NC}"
    fi
    
    for DIR in credentials memory devices telegram identity; do
        if [ -d "$EXTRACTED_DIR/$DIR" ]; then
            rm -rf "$CLAWDBOT_DIR/$DIR"
            cp -r "$EXTRACTED_DIR/$DIR" "$CLAWDBOT_DIR/"
            echo -e "${GREEN}✓ $DIR/ restored${NC}"
        fi
    done
    
    # Start gateway
    echo -e "${BLUE}ℹ Starting gateway...${NC}"
    pm2 start niagabot-gateway 2>/dev/null || true
    
    echo ""
    echo -e "${GREEN}✓ Restore complete!${NC}"
    echo -e "${BLUE}ℹ Pre-restore backup saved: $PRERESTORE_BACKUP${NC}"
}

#-------------------------------------------------------------------------------
# List backups
#-------------------------------------------------------------------------------
list_backups() {
    echo -e "\n${YELLOW}Available backups in $BACKUP_DIR:${NC}"
    echo ""
    
    if [ ! -d "$BACKUP_DIR" ] || [ -z "$(ls -A "$BACKUP_DIR" 2>/dev/null)" ]; then
        echo "  No backups found."
        return
    fi
    
    ls -lhtr "$BACKUP_DIR"/*.tar.gz 2>/dev/null | while read line; do
        echo "  $line"
    done
    
    echo ""
    TOTAL=$(ls "$BACKUP_DIR"/*.tar.gz 2>/dev/null | wc -l)
    echo -e "Total: $TOTAL backup(s)"
}

#-------------------------------------------------------------------------------
# Clean old backups
#-------------------------------------------------------------------------------
clean_old_backups() {
    if [ ! -d "$BACKUP_DIR" ]; then
        return
    fi
    
    BACKUP_COUNT=$(ls "$BACKUP_DIR"/niagabot_backup_*.tar.gz 2>/dev/null | wc -l)
    
    if [ "$BACKUP_COUNT" -gt "$MAX_BACKUPS" ]; then
        DELETE_COUNT=$((BACKUP_COUNT - MAX_BACKUPS))
        echo -e "\n${YELLOW}Cleaning old backups (keeping last $MAX_BACKUPS)...${NC}"
        
        ls -t "$BACKUP_DIR"/niagabot_backup_*.tar.gz | tail -n $DELETE_COUNT | while read file; do
            rm "$file"
            echo -e "${BLUE}ℹ Deleted: $(basename "$file")${NC}"
        done
    fi
}

#-------------------------------------------------------------------------------
# Main
#-------------------------------------------------------------------------------
case "${1:-}" in
    backup)
        do_backup
        ;;
    restore)
        do_restore "$2"
        ;;
    list)
        list_backups
        ;;
    clean)
        clean_old_backups
        ;;
    help|--help|-h)
        usage
        ;;
    *)
        if [ -z "$1" ]; then
            # Default action: backup
            do_backup
        else
            echo -e "${RED}Unknown command: $1${NC}"
            usage
            exit 1
        fi
        ;;
esac
