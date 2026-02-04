#!/bin/bash
#===============================================================================
# ELITE REAPER - Automated Reconnaissance Script
# Run from Kali Linux or WSL with tools installed
#===============================================================================

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration
TARGET="${1:-}"
OUTPUT_DIR="${2:-./recon_$(date +%Y%m%d_%H%M%S)}"

if [ -z "$TARGET" ]; then
    echo "Usage: $0 <target_domain> [output_dir]"
    echo "Example: $0 example.com ./recon"
    exit 1
fi

echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              ELITE REAPER - RECONNAISSANCE MODULE                     ║"
echo "║              Target: $TARGET"
echo "╚═══════════════════════════════════════════════════════════════════════╝"

mkdir -p "$OUTPUT_DIR"/{subdomains,ports,web,dns}

#-------------------------------------------------------------------------------
# Phase 1: Passive Reconnaissance
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[PHASE 1] Passive Reconnaissance${NC}"

# Subdomain enumeration
echo -e "${BLUE}[*] Subdomain enumeration...${NC}"
if command -v subfinder &> /dev/null; then
    subfinder -d "$TARGET" -silent -o "$OUTPUT_DIR/subdomains/subfinder.txt" 2>/dev/null || true
fi

if command -v amass &> /dev/null; then
    timeout 300 amass enum -passive -d "$TARGET" -o "$OUTPUT_DIR/subdomains/amass.txt" 2>/dev/null || true
fi

# Combine and deduplicate
cat "$OUTPUT_DIR/subdomains/"*.txt 2>/dev/null | sort -u > "$OUTPUT_DIR/subdomains/all.txt" || true
SUBDOMAIN_COUNT=$(wc -l < "$OUTPUT_DIR/subdomains/all.txt" 2>/dev/null || echo "0")
echo -e "${GREEN}[+] Found $SUBDOMAIN_COUNT unique subdomains${NC}"

# DNS enumeration
echo -e "${BLUE}[*] DNS enumeration...${NC}"
if command -v dnsrecon &> /dev/null; then
    dnsrecon -d "$TARGET" -t std -j "$OUTPUT_DIR/dns/dnsrecon.json" 2>/dev/null || true
fi

# Resolve IPs
echo -e "${BLUE}[*] Resolving IPs...${NC}"
while read domain; do
    ip=$(dig +short "$domain" A | head -1)
    [ -n "$ip" ] && echo "$domain:$ip" >> "$OUTPUT_DIR/dns/resolved.txt"
done < "$OUTPUT_DIR/subdomains/all.txt" 2>/dev/null || true

#-------------------------------------------------------------------------------
# Phase 2: Port Scanning
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[PHASE 2] Port Scanning${NC}"

# Get unique IPs
cut -d':' -f2 "$OUTPUT_DIR/dns/resolved.txt" 2>/dev/null | sort -u > "$OUTPUT_DIR/ports/ips.txt" || true

# Nmap quick scan
if command -v nmap &> /dev/null; then
    echo -e "${BLUE}[*] Running nmap top ports...${NC}"
    nmap -sS -sV --top-ports 1000 -iL "$OUTPUT_DIR/ports/ips.txt" \
        -oA "$OUTPUT_DIR/ports/nmap_quick" 2>/dev/null || true
fi

# Masscan (faster for large ranges)
if command -v masscan &> /dev/null && [ -f "$OUTPUT_DIR/ports/ips.txt" ]; then
    echo -e "${BLUE}[*] Running masscan full ports...${NC}"
    sudo masscan -iL "$OUTPUT_DIR/ports/ips.txt" -p1-65535 --rate=1000 \
        -oG "$OUTPUT_DIR/ports/masscan.gnmap" 2>/dev/null || true
fi

#-------------------------------------------------------------------------------
# Phase 3: Web Reconnaissance  
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[PHASE 3] Web Reconnaissance${NC}"

# Technology detection
if command -v whatweb &> /dev/null; then
    echo -e "${BLUE}[*] Technology fingerprinting...${NC}"
    whatweb -i "$OUTPUT_DIR/subdomains/all.txt" --log-json="$OUTPUT_DIR/web/whatweb.json" 2>/dev/null || true
fi

# Web server headers
echo -e "${BLUE}[*] Grabbing headers...${NC}"
while read domain; do
    curl -sI "https://$domain" --max-time 5 >> "$OUTPUT_DIR/web/headers.txt" 2>/dev/null || true
    echo "---" >> "$OUTPUT_DIR/web/headers.txt"
done < "$OUTPUT_DIR/subdomains/all.txt" 2>/dev/null || true

# Directory fuzzing (top target only)
if command -v ffuf &> /dev/null; then
    echo -e "${BLUE}[*] Directory fuzzing main target...${NC}"
    ffuf -u "https://$TARGET/FUZZ" \
        -w /usr/share/wordlists/dirb/common.txt \
        -mc 200,301,302,403 \
        -o "$OUTPUT_DIR/web/ffuf.json" \
        -rate 50 2>/dev/null || true
fi

#-------------------------------------------------------------------------------
# Phase 4: Vulnerability Scanning
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[PHASE 4] Vulnerability Scanning${NC}"

# Nuclei scanning
if command -v nuclei &> /dev/null; then
    echo -e "${BLUE}[*] Running nuclei templates...${NC}"
    nuclei -l "$OUTPUT_DIR/subdomains/all.txt" \
        -t cves/ -t vulnerabilities/ -t exposures/ \
        -severity medium,high,critical \
        -o "$OUTPUT_DIR/nuclei_results.txt" \
        -rate-limit 50 2>/dev/null || true
fi

# Nikto (main target only)
if command -v nikto &> /dev/null; then
    echo -e "${BLUE}[*] Running nikto on main target...${NC}"
    nikto -h "https://$TARGET" -o "$OUTPUT_DIR/web/nikto.html" -Format html 2>/dev/null || true
fi

#-------------------------------------------------------------------------------
# Generate Summary Report
#-------------------------------------------------------------------------------
echo -e "\n${YELLOW}[SUMMARY] Generating Report${NC}"

cat > "$OUTPUT_DIR/REPORT.md" << EOF
# Reconnaissance Report: $TARGET
Generated: $(date)

## Summary

| Category | Count |
|----------|-------|
| Subdomains | $SUBDOMAIN_COUNT |
| Open Ports | $(grep -c "open" "$OUTPUT_DIR/ports/nmap_quick.gnmap" 2>/dev/null || echo "N/A") |
| Vulnerabilities | $(wc -l < "$OUTPUT_DIR/nuclei_results.txt" 2>/dev/null || echo "0") |

## Files Generated

- \`subdomains/all.txt\` - Unique subdomains
- \`ports/nmap_quick.*\` - Port scan results
- \`web/whatweb.json\` - Technology stack
- \`nuclei_results.txt\` - Vulnerability findings

## Next Steps

1. Review nuclei results for critical findings
2. Deep dive on exposed services
3. Test authentication mechanisms
4. Check for sensitive data exposure
EOF

echo ""
echo "╔═══════════════════════════════════════════════════════════════════════╗"
echo "║              RECONNAISSANCE COMPLETE                                  ║"
echo "╠═══════════════════════════════════════════════════════════════════════╣"
echo "║  Output: $OUTPUT_DIR"
echo "║  Report: $OUTPUT_DIR/REPORT.md"
echo "╚═══════════════════════════════════════════════════════════════════════╝"
