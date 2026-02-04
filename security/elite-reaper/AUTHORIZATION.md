# 🔐 Elite Reaper - Owner Authorization Protocol

## Authorized Controller

- **Owner**: megat
- **Telegram ID**: @megat (if configured)
- **Authority Level**: FULL CONTROL

## Safety Protocols

### Level 1 - Auto-Execute (No Confirmation)

These are safe defensive operations:

- `scan` - Reconnaissance of authorized targets
- `audit` - Security assessment of own systems
- `harden` - Apply security hardening
- `check` - Health and status checks
- `report` - Generate security reports

### Level 2 - Confirm Once

Potentially impactful operations:

- `attack` - Offensive operations (pen testing)
- `exploit` - Run exploits against vulnerabilities
- `bruteforce` - Credential attacks
- `inject` - Payload injection testing

**Confirmation phrase**: "proceed" / "do it" / "execute"

### Level 3 - Double Confirm

Destructive or irreversible operations:

- `wipe` - Clear logs/traces
- `destroy` - Delete data/accounts
- `persist` - Install persistence mechanisms
- `exfil` - Data exfiltration

**Requires**: Explicit target + confirmation + "I understand the risks"

## Emergency Abort

If operation goes wrong:

```
ABORT / STOP / CANCEL / BERHENTI
```

## Scope Boundaries

Agent will REFUSE operations:

- Against systems without authorization proof
- That could cause unintended harm to third parties
- That violate laws beyond authorized testing
- Without clear target specification

## Authorization Log

All operations are logged with:

- Timestamp
- Command issued
- Target
- Result
- Owner confirmation status
