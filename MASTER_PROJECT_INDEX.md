# 🌌 NIAGAHUB CONSORTIUM: MASTER PROJECT INDEX

Welcome to the **Master Index** of the NiagaHub Consortium. This document serves as the definitive source of truth for the entire ecosystem, aligning strategy, infrastructure, and the "App Factory" vision.

---

## 🏛️ Executive Summary

The NiagaHub Consortium is a unified monorepo ecosystem designed to build, manage, and scale 10-15 AI-powered applications under one architectural umbrella. Our core philosophy is **AI-First Integration**, where a central "Factory Foreman" (NiagaBot) automates the lifecycle of every application.

### Core Objectives

- **10/10 Premium Design**: High-end Aurora-Dark & Glassmorphism across all products.
- **Unified Logic**: Shared `@packages/` for AI, Database, Auth, and UI.
- **O-Authorize Gateway**: Secure, unified AI routing via the OpenClaw gateway.
- **App Factory (MCP)**: Automated app generation from verified templates.

---

## 📂 Project Architecture

The repository follows a strict monorepo structure to ensure maximum code reuse and consistency.

### 📦 Shared Core (`packages/`)

| Package | Description | Status |
|---------|-------------|--------|
| **@packages/ui** | Aurora Dark glassmorphism (Button, Card, Modal, Toast, DataTable) | ✅ Ready |
| **@packages/database** | Prisma schema + Supabase client + 12 models | ✅ Ready |
| **@packages/ai-engine** | OpenClaw/Gemini streaming + tool calling | ✅ Ready |
| **@packages/auth** | JWT tokens, bcrypt, RBAC middleware | ✅ Ready |
| **@packages/utils** | 30+ utilities (cn, format, validate, debounce) | ✅ Ready |
| **@packages/factory-mcp** | MCP server for automated app generation | ✅ Ready |

### 🚀 Active Applications (`apps/`)

| App | Description | Status |
|-----|-------------|--------|
| **NiagaBot** | VPS-based AI Worker and Gateway | ✅ LIVE on VPS |
| **TheFamousMarket** | Flagship premium e-commerce platform | ✅ LIVE on Vercel |
| **NiagaCRM** | Enterprise-grade relationship management | 📋 Design Phase |
| **NiagaAds** | AI-driven marketing and analytics | 📋 Coming Soon |

---

## 🏆 Consortium Roadmap (10/10 Aligned)

| Phase | Description | Status |
|:------|:------------|:-------|
| **01-10** | Foundation, UI, Landing, Dashboard, Products, Orders, CRM, SOPs, Labs | ✅ Complete |
| **11** | Integration Logic - V2 API Auth Flows, Social Syncer | ✅ Complete |
| **12** | O-Authorize Gateway - Unified AI Client, Port 18789 | ✅ Complete |
| **13** | Real Data Engine - Production Database Seeding | ✅ Complete |
| **14** | MCP App Factory - 1-Click App Generation | 🔄 In Progress |
| **15** | StartupOS Integration - 17-module ERP merge | 📋 Planned |
| **16** | Labs Apps Merge - 36 AI apps integration | 📋 Planned |

---

## 🏢 Company-in-a-Box (67 Files)

Business starter kit untuk Malaysia:

| Category | Files |
|----------|-------|
| Getting Started | 3 |
| Legal (SSM, PDPA) | 4 |
| Business & Finance | 10 |
| Marketing & Sales | 13 |
| Product & Team | 7 |
| Operations (AI, Bots) | 13 |
| Templates | 8 |
| BrandKit | 4 |
| Case Studies & Exit | 2 |

**Full Index**: [COMPANY_INDEX.md](./COMPANY_INDEX.md)

---

## 🧪 Labs Apps (36 AI Apps)

| Priority | App | Description |
|----------|-----|-------------|
| 🔥 Core | **StartupOS** | 17-module ERP system |
| 🔥 Core | **niaga-hub core** | Image/sketch → web app |
| 🔥 Core | **Content Marketing Agent** | AI content creation |
| Standard | 10 AI/Productivity apps | flash-ui, thinking-space, etc |
| Standard | 8 Media/Creative apps | veo-3-gallery, audio-avatars, etc |
| Standard | 5 Maps/Spatial apps | mcp-maps-3d, home-canvas, etc |

**Full Index**: [LABS_INDEX.md](./LABS_INDEX.md)

---

## 📜 Documentation Index

### Product & Business

| Document | Description |
|----------|-------------|
| [README.md](./README.md) | Master project overview |
| [PRD.md](./PRD.md) | Product requirements (personas, features, APIs) |
| [ERP.md](./ERP.md) | ERP system (modules, integrations, data flows) |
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
| [CONSORTIUM_MASTER_SOP.md](./CONSORTIUM_MASTER_SOP.md) | Development SOPs |

---

> [!IMPORTANT]
> **Vision Check**: Are we still building for the 10/10 marks? If not, stop and refactor. Quality is our competitive advantage.

**Revision 2.0.0** | *Updated: 2026-02-04 | Aligned with README.md*
