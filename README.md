# 🦅 NIAGAHUB CONSORTIUM

> **The Malaysian AI Powerhouse** — A unified monorepo ecosystem of AI-powered applications managed by **NiagaBot App Factory**.

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen)](./apps/thefamousmarket)
[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)](https://typescriptlang.org)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-VPS-orange)](https://docs.openclaw.ai)

---

## 🌟 WHAT IS NIAGAHUB?

NiagaHub adalah **ekosistem AI all-in-one** untuk bisnes Malaysia yang menggabungkan:

```
┌─────────────────────────────────────────────────────────────────┐
│                     🦅 NIAGAHUB CONSORTIUM                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐     │
│   │   NiagaBot   │    │TheFamousMarket│    │   NiagaCRM   │     │
│   │  (WhatsApp/  │◄──►│  (E-commerce) │◄──►│  (Dashboard) │     │
│   │  Telegram)   │    │               │    │              │     │
│   └──────┬───────┘    └──────┬───────┘    └──────┬───────┘     │
│          │                   │                   │              │
│          └───────────────────┼───────────────────┘              │
│                              ▼                                  │
│          ┌───────────────────────────────────────┐              │
│          │         📦 SHARED PACKAGES            │              │
│          │   ui • database • ai-engine • auth    │              │
│          └───────────────────────────────────────┘              │
│                              ▼                                  │
│          ┌───────────────────────────────────────┐              │
│          │      🧠 COMPANY-IN-A-BOX (67 docs)    │              │
│          │   Legal • Finance • Marketing • Sales  │              │
│          └───────────────────────────────────────┘              │
│                              ▼                                  │
│          ┌───────────────────────────────────────┐              │
│          │      🧪 LABS APPS (36 AI apps)        │              │
│          │   StartupOS • AI Generator • Tools    │              │
│          └───────────────────────────────────────┘              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📁 COMPLETE PROJECT STRUCTURE

```
NIAGAHUB-VPS/
│
├── 🚀 apps/                         # Production Applications
│   ├── thefamousmarket/             # E-commerce (Next.js 16)
│   └── niagabot/                    # AI Worker Gateway (VPS)
│
├── 📦 packages/                     # Shared Modules
│   ├── ui/                          # Aurora Dark Design System
│   ├── database/                    # Prisma + Supabase
│   ├── ai-engine/                   # OpenClaw/Gemini Client
│   ├── auth/                        # JWT + RBAC
│   ├── utils/                       # 30+ Utilities
│   └── factory-mcp/                 # App Factory MCP Server
│
├── 🏢 company/                      # Company-in-a-Box (67 files)
│   ├── 01-GETTING-STARTED/          # Day 1 checklist
│   ├── 02-LEGAL/                    # SSM, PDPA, contracts
│   ├── 03-BUSINESS/                 # Revenue models
│   ├── 04-FINANCE/                  # Tax, cashflow, KPI
│   ├── 05-MARKETING/                # Content, viral, social
│   ├── 06-SALES/                    # Outreach, objections
│   ├── 07-PRODUCT/                  # MVP, roadmap
│   ├── 08-TEAM/                     # Hiring, onboarding
│   ├── 09-OPERATIONS/               # AI, automation, bots
│   ├── 10-TEMPLATES/                # SOPs, proposals
│   ├── 11-BRANDKIT/                 # Design system
│   ├── 12-CASE-STUDIES/             # Success stories
│   └── 13-EXIT-STRATEGY/            # Sell business
│
├── 📚 docs/                         # VPS Documentation
│   ├── VPS_ARCHITECTURE.md
│   ├── VPS_MONITORING.md
│   ├── VPS_SECURITY.md
│   └── VPS_TROUBLESHOOTING.md
│
└── 📋 Root Documentation
    ├── README.md                    # ← YOU ARE HERE
    ├── PRD.md                       # Product Requirements
    ├── ERP.md                       # ERP System Specs
    ├── ARCHITECTURE.md              # Technical Architecture
    ├── SITEMAP.md                   # URL Structure
    ├── WIREFRAME.md                 # UI Wireframes
    ├── JOURNEY_MAP.md               # User Journeys
    ├── COMPANY_INDEX.md             # Company Docs Index
    ├── LABS_INDEX.md                # Labs Apps Index
    └── OPENCLAW_DOCS.md             # VPS Gateway Docs
```

---

## 🚀 ACTIVE APPLICATIONS

### NiagaBot (VPS AI Gateway)

| Property | Value |
|----------|-------|
| **Platform** | WhatsApp, Telegram |
| **Technology** | OpenClaw/Clawdbot |
| **Features** | AI chat, multi-agent, tools, automation |
| **Status** | ✅ **LIVE on VPS** |

### TheFamousMarket (E-commerce)

| Property | Value |
|----------|-------|
| **Framework** | Next.js 16 + App Router |
| **Design** | Aurora Dark (glassmorphism) |
| **Features** | Products, Orders, AI-powered CRM |
| **Status** | ✅ **LIVE on Vercel** |

### NiagaCRM (Coming Soon)

| Property | Value |
|----------|-------|
| **Features** | Customer management, analytics |
| **Integration** | StartupOS modules |
| **Status** | 📋 Design Phase |

---

## 📦 SHARED PACKAGES

| Package | Description | Status |
|---------|-------------|--------|
| **@packages/ui** | Aurora Dark glassmorphism (Button, Card, Modal, Toast, DataTable) | ✅ Ready |
| **@packages/database** | Prisma schema + Supabase client + 12 models | ✅ Ready |
| **@packages/ai-engine** | OpenClaw/Gemini streaming + tool calling | ✅ Ready |
| **@packages/auth** | JWT tokens, bcrypt, RBAC middleware | ✅ Ready |
| **@packages/utils** | 30+ utilities (cn, format, validate, debounce) | ✅ Ready |
| **@packages/factory-mcp** | MCP server for automated app generation | ✅ Ready |

---

## 🛠️ TECHNOLOGY STACK

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 16 (App Router + Turbopack) |
| **Language** | TypeScript 5.9 |
| **Database** | PostgreSQL (Supabase) + Prisma ORM |
| **AI Gateway** | OpenClaw → Gemini, Claude, GPT |
| **Styling** | TailwindCSS 4 + Framer Motion |
| **Components** | shadcn/ui + Custom Aurora Dark |
| **Deployment** | Vercel (apps) + Docker on VPS (NiagaBot) |
| **Package Manager** | pnpm (workspace) |
| **Messaging** | WhatsApp (Baileys) + Telegram (grammY) |

---

## 🦞 VPS / OPENCLAW INTEGRATION

NiagaBot berjalan di VPS menggunakan **OpenClaw** gateway:

```bash
# Gateway Status
openclaw doctor

# Start Gateway
openclaw gateway --port 18789

# WhatsApp Pairing
openclaw channels login
```

### Channels Supported

| Channel | Technology | Status |
|---------|------------|--------|
| 📱 WhatsApp | Baileys | ✅ Active |
| ✈️ Telegram | grammY | ✅ Active |
| 🎮 Discord | discord.js | 🔧 Optional |
| 💬 iMessage | imsg CLI | 🔧 macOS only |

### Key Features

- 🤖 Multi-agent routing
- 📎 Media support (images, audio, docs)
- 🔐 OAuth (Claude/ChatGPT subscriptions)
- ⏱️ Response streaming
- 🎤 Voice transcription

**Full docs**: [OPENCLAW_DOCS.md](./OPENCLAW_DOCS.md) | [Official Docs](https://docs.openclaw.ai/)

---

## 🏢 COMPANY-IN-A-BOX (67 Files)

Starter kit perniagaan lengkap untuk Malaysia:

| Category | Files | Content |
|----------|-------|---------|
| Getting Started | 3 | Day 1 checklist, 30-day plan |
| Legal | 4 | SSM, PDPA, contracts |
| Business | 4 | Revenue models, pricing |
| Finance | 6 | Tax (LHDN), cashflow, KPI |
| Marketing | 6 | Content calendar, viral system |
| Sales | 7 | WhatsApp scripts, objections |
| Product | 4 | MVP, roadmap, launch |
| Team | 3 | Hiring, onboarding |
| Operations | 13 | AI agents, automation, bots |
| Templates | 8 | SOPs, proposals, quotes |
| BrandKit | 4 | Design system, logo |
| Case Studies | 1 | Success stories |
| Exit Strategy | 1 | Sell business guide |

**Full index**: [COMPANY_INDEX.md](./COMPANY_INDEX.md)

---

## 🧪 LABS APPS (36 AI Applications)

Source apps dari NIAGA-HUB-APPS untuk integrasi:

### Core Apps (Priority)

| App | Description |
|-----|-------------|
| **StartupOS** | 17-module ERP (HR, Finance, Sales, Marketing) |
| **niaga-hub core** | Image/sketch → interactive web app |
| **Content Marketing Agent** | AI content creation |

### Categories

| Category | Apps |
|----------|------|
| AI/Productivity | 10 apps (flash-ui, thinking-space, chat-with-docs) |
| Media/Creative | 8 apps (veo-3-gallery, audio-avatars, enhance!) |
| Maps/Spatial | 5 apps (mcp-maps-3d, home-canvas) |
| Interactive | 5 apps (kinetic-shapes, fit-check) |
| Business | 4 apps (gemini-os, synergy-intro) |

**Full index**: [LABS_INDEX.md](./LABS_INDEX.md)

---

## 🏭 APP FACTORY (MCP)

The **Niaga-Factory-MCP** server enables autonomous app generation:

```bash
# Available MCP Tools
list_templates      # View available app templates
generate_app        # Generate new consortium app
audit_consortium    # Run 10/10 quality audit
```

---

## 🚀 QUICK START

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL (or Supabase account)

### Installation

```bash
# Clone repository
git clone https://github.com/thisisniagahub/NIAGAHUB-VPS.git
cd NIAGAHUB-VPS

# Install dependencies
pnpm install

# Setup environment
cp .env.example .env.local
# Edit .env.local with your credentials

# Run database migrations
pnpm --filter @packages/database db:push

# Run TheFamousMarket dev server
pnpm --filter @apps/thefamousmarket dev
```

### VPS Setup (NiagaBot)

```bash
# SSH to VPS
ssh niaga-vps

# Install OpenClaw
npm install -g openclaw@latest

# Run wizard
openclaw onboard --install-daemon

# Pair WhatsApp
openclaw channels login

# Check status
openclaw doctor
```

---

## 📋 CONSORTIUM ROADMAP

| Phase | Description | Status |
|-------|-------------|--------|
| Phase 1-10 | Foundation & Core Apps | ✅ Complete |
| Phase 11 | Integration Logic | ✅ Complete |
| Phase 12 | O-Authorize Gateway | ✅ Complete |
| Phase 13 | Real Data Engine | ✅ Complete |
| Phase 14 | MCP App Factory | 🔄 In Progress |
| Phase 15 | StartupOS Integration | 📋 Planned |
| Phase 16 | Labs Apps Merge | 📋 Planned |

---

## 📚 DOCUMENTATION INDEX

### Product & Business

| Document | Description |
|----------|-------------|
| [PRD.md](./PRD.md) | Product Requirements (personas, features, APIs) |
| [ERP.md](./ERP.md) | ERP System (modules, integrations, data flows) |
| [COMPANY_INDEX.md](./COMPANY_INDEX.md) | 67 business docs index |

### Technical

| Document | Description |
|----------|-------------|
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System diagrams, Prisma schema, security |
| [SITEMAP.md](./SITEMAP.md) | URL structure, API endpoints |
| [WIREFRAME.md](./WIREFRAME.md) | UI wireframes, design system |
| [JOURNEY_MAP.md](./JOURNEY_MAP.md) | User journey maps |

### VPS & Operations

| Document | Description |
|----------|-------------|
| [OPENCLAW_DOCS.md](./OPENCLAW_DOCS.md) | VPS gateway documentation |
| [LABS_INDEX.md](./LABS_INDEX.md) | 36 labs apps index |
| [docs/VPS_ARCHITECTURE.md](./docs/VPS_ARCHITECTURE.md) | VPS setup guide |

### Legacy

| Document | Description |
|----------|-------------|
| [CONSORTIUM_MASTER_SOP.md](./CONSORTIUM_MASTER_SOP.md) | Original SOP |
| [MASTER_PROJECT_INDEX.md](./MASTER_PROJECT_INDEX.md) | Roadmap |
| [PROJECT_MEMORY.md](./PROJECT_MEMORY.md) | AI Context |

---

## 🔧 DEVELOPMENT

### Commands

```bash
# Development
pnpm dev                              # All apps
pnpm --filter @apps/thefamousmarket dev  # Specific app

# Build
pnpm build                            # All apps
pnpm --filter @apps/thefamousmarket build

# Database
pnpm --filter @packages/database db:push
pnpm --filter @packages/database db:studio

# Lint & Format
pnpm lint
pnpm format
```

### Workspace Structure

```json
{
  "packages": [
    "apps/*",
    "packages/*"
  ]
}
```

---

## 🤝 CONTRIBUTING

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open Pull Request

---

## 📞 SUPPORT

- **GitHub Issues**: [Create Issue](https://github.com/thisisniagahub/NIAGAHUB-VPS/issues)
- **WhatsApp**: Via NiagaBot
- **Telegram**: @NiagaBot

---

## 📜 LICENSE

MIT License - see [LICENSE](./LICENSE)

---

> **Vision**: Dominate the Malaysian digital ecosystem through AI-driven automation and 10/10 premium interface design.

**Last Updated**: 2026-02-04 | **Owner**: [@thisisniagahub](https://github.com/thisisniagahub)

---

```
███╗   ██╗██╗ █████╗  ██████╗  █████╗ ██╗  ██╗██╗   ██╗██████╗ 
████╗  ██║██║██╔══██╗██╔════╝ ██╔══██╗██║  ██║██║   ██║██╔══██╗
██╔██╗ ██║██║███████║██║  ███╗███████║███████║██║   ██║██████╔╝
██║╚██╗██║██║██╔══██║██║   ██║██╔══██║██╔══██║██║   ██║██╔══██╗
██║ ╚████║██║██║  ██║╚██████╔╝██║  ██║██║  ██║╚██████╔╝██████╔╝
╚═╝  ╚═══╝╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝ ╚═════╝ 
```
