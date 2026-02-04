---
description: Run security audit on VPS using elite-reaper tools
---

# VPS Security Audit

Run a comprehensive security audit on the VPS.

## Prerequisites

- SSH access to VPS
- elite-reaper scripts deployed to `~/niagahub/security/elite-reaper/`

## Steps

// turbo

1. Connect to VPS:

```bash
ssh niagahub@154.41.240.138 -p 2222
```

1. Navigate to security folder:

```bash
cd ~/niagahub/security/elite-reaper/scripts
```

// turbo
3. Make scripts executable:

```bash
chmod +x *.sh
```

1. Run security audit:

```bash
./audit.sh
```

1. Review the audit report:

```bash
cat ~/security_audit_*.md
```

## Quick One-Liner (from local)

```bash
ssh niagahub@154.41.240.138 -p 2222 "cd ~/niagahub/security/elite-reaper/scripts && chmod +x audit.sh && ./audit.sh"
```

## Expected Output

- Security score (PASS/FAIL/WARN counts)
- Markdown report saved to home directory
- Exit code 1 if critical issues found

## Follow-up Actions

If audit finds issues:

1. Run `./harden.sh` to apply fixes
2. Re-run `./audit.sh` to verify
3. Review remaining manual steps in report
