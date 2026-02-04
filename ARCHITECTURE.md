# 🏗️ NIAGAHUB TECHNICAL ARCHITECTURE

> **Document Version**: 2.0.0  
> **Last Updated**: 2026-02-04  
> **Status**: Active Development  
> **Aligned With**: README.md

---

## 1. SYSTEM OVERVIEW

### 1.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         NIAGAHUB ARCHITECTURE                                │
└─────────────────────────────────────────────────────────────────────────────┘

                              CLIENTS
                    ┌──────────┬──────────┐
                    │ WhatsApp │ Telegram │ Web Browser │ Mobile App
                    └────┬─────┴────┬─────┴──────┬──────┴─────┬─────┘
                         │          │            │            │
                         ▼          ▼            ▼            ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              EDGE LAYER                                      │
│  ┌─────────────────────────────────────────────────────────────────────┐    │
│  │                     Cloudflare / Vercel Edge                        │    │
│  │              CDN │ DDoS Protection │ SSL │ Edge Functions           │    │
│  └─────────────────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            APPLICATION LAYER                                 │
│                                                                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐          │
│  │    NiagaBot      │  │  TheFamousMarket │  │    NiagaCRM      │          │
│  │    (VPS)         │  │  (Vercel)        │  │    (Vercel)      │          │
│  │                  │  │                  │  │                  │          │
│  │ • Message Handler│  │ • Next.js App    │  │ • CRM Dashboard  │          │
│  │ • AI Orchestrator│  │ • API Routes     │  │ • Analytics      │          │
│  │ • Webhook Server │  │ • SSR/SSG Pages  │  │ • Segments       │          │
│  └────────┬─────────┘  └────────┬─────────┘  └────────┬─────────┘          │
│           │                     │                     │                     │
│           └─────────────────────┼─────────────────────┘                     │
│                                 │                                            │
│  ┌──────────────────────────────┴──────────────────────────────┐            │
│  │                    SHARED PACKAGES (6)                       │            │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐  ┌────────┐ │            │
│  │  │ ai-engine  │  │    auth    │  │  database  │  │   ui   │ │            │
│  │  └────────────┘  └────────────┘  └────────────┘  └────────┘ │            │
│  │  ┌────────────┐  ┌────────────┐                              │            │
│  │  │   utils    │  │factory-mcp │                              │            │
│  │  └────────────┘  └────────────┘                              │            │
│  └──────────────────────────────────────────────────────────────┘            │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SERVICE LAYER                                     │
│                                                                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐          │
│  │   O-Authorize    │  │   Supabase       │  │    External      │          │
│  │   (OpenClaw)     │  │   (Database)     │  │    Services      │          │
│  │                  │  │                  │  │                  │          │
│  │ • AI Gateway     │  │ • PostgreSQL     │  │ • Stripe         │          │
│  │ • Model Router   │  │ • Auth           │  │ • ToyyibPay      │          │
│  │ • Rate Limiting  │  │ • Storage        │  │ • Resend         │          │
│  │ • Cost Tracking  │  │ • Realtime       │  │ • Courier APIs   │          │
│  │                  │  │                  │  │                  │          │
│  │ Port: 18789      │  │ Cloud-hosted     │  │ Various APIs     │          │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘          │
└─────────────────────────────────────────────────────────────────────────────┘
                                       │
                                       ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         AI PROVIDER LAYER                                    │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Gemini    │  │   Claude    │  │   GPT-4     │  │  Firecrawl  │        │
│  │   (Google)  │  │ (Anthropic) │  │  (OpenAI)   │  │   (Web)     │        │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 1.2 Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | Next.js 16 (App Router + Turbopack), React 19, TailwindCSS 4 | Web applications |
| **Backend** | Node.js 24, grammY (Telegram) | API servers |
| **Database** | PostgreSQL (Supabase) | Primary data store |
| **ORM** | Prisma | Database access |
| **Cache** | Redis (optional) | Session, rate limiting |
| **AI Gateway** | OpenClaw (Gemini 2.5 Flash/Pro) | AI model routing |
| **Messaging** | Baileys (WhatsApp), grammY (Telegram) | Chat channels |
| **Hosting** | Vercel (apps), VPS Docker (NiagaBot) | Deployment |
| **Storage** | Supabase Storage | Files, images |
| **Monitoring** | Sentry, Vercel Analytics | Error tracking |

---

## 2. MONOREPO STRUCTURE

### 2.1 Directory Layout

```
NIAGAHUB-VPS/
├── .github/                    # GitHub Actions workflows
│   └── workflows/
│       ├── ci.yml              # Continuous Integration
│       ├── deploy-bot.yml      # Deploy NiagaBot to VPS
│       └── deploy-web.yml      # Deploy web apps to Vercel
│
├── apps/                       # Applications
│   ├── niagabot/               # AI Chatbot Gateway
│   │   ├── worker/             # Message handler
│   │   │   ├── src/
│   │   │   │   ├── index.ts    # Entry point
│   │   │   │   ├── handlers/   # Message handlers
│   │   │   │   ├── services/   # Business logic
│   │   │   │   └── utils/      # Helpers
│   │   │   ├── package.json
│   │   │   └── tsconfig.json
│   │   └── README.md
│   │
│   ├── thefamousmarket/        # E-commerce Dashboard
│   │   ├── src/
│   │   │   ├── app/            # Next.js App Router
│   │   │   │   ├── (auth)/     # Auth routes
│   │   │   │   ├── (dashboard)/ # Dashboard routes
│   │   │   │   ├── api/        # API routes
│   │   │   │   ├── layout.tsx  # Root layout
│   │   │   │   └── page.tsx    # Landing page
│   │   │   ├── components/     # React components
│   │   │   ├── hooks/          # Custom hooks
│   │   │   ├── lib/            # Utilities
│   │   │   └── styles/         # Global styles
│   │   ├── public/             # Static assets
│   │   ├── next.config.js
│   │   ├── package.json
│   │   └── tailwind.config.js
│   │
│   └── niagacrm/               # CRM (Coming Soon)
│       └── ...
│
├── packages/                   # Shared Packages
│   ├── ai-engine/              # AI Orchestration
│   │   ├── src/
│   │   │   ├── index.ts        # Public exports
│   │   │   ├── gemini.ts       # Gemini client
│   │   │   ├── prompts/        # System prompts
│   │   │   ├── context.ts      # Context builder
│   │   │   └── types.ts        # TypeScript types
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── auth/                   # Authentication
│   │   ├── src/
│   │   │   ├── index.ts        # Public exports
│   │   │   ├── jwt.ts          # Token handling
│   │   │   ├── password.ts     # Hashing
│   │   │   ├── rbac.ts         # Role-based access
│   │   │   └── schemas.ts      # Zod validation
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   ├── database/               # Database Layer
│   │   ├── prisma/
│   │   │   ├── schema.prisma   # Unified schema
│   │   │   ├── migrations/     # Migration history
│   │   │   └── seed.ts         # Seed data
│   │   ├── src/
│   │   │   ├── index.ts        # Prisma client
│   │   │   └── types.ts        # Generated types
│   │   └── package.json
│   │
│   ├── ui/                     # Design System
│   │   ├── components/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── ...
│   │   ├── hooks/
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── package.json
│   │   └── tailwind.config.js
│   │
│   ├── utils/                  # Shared Utilities
│   │   ├── src/
│   │   │   ├── index.ts        # All exports
│   │   │   ├── format.ts       # Formatting
│   │   │   ├── validation.ts   # Validators
│   │   │   └── helpers.ts      # Misc helpers
│   │   └── package.json
│   │
│   └── factory-mcp/            # App Factory (MCP)
│       ├── src/
│       │   └── index.ts        # MCP Tool definitions
│       └── package.json
│
├── docs/                       # Documentation
│   ├── PRD.md                  # Product Requirements
│   ├── ERP.md                  # System Flows
│   ├── ARCHITECTURE.md         # This document
│   ├── SITEMAP.md              # App structure
│   ├── WIREFRAME.md            # UI wireframes
│   └── JOURNEY_MAP.md          # User journeys
│
├── company/                    # Business Documents
│   ├── 01-OVERVIEW/
│   ├── 02-PRODUCTS/
│   └── ...
│
├── scripts/                    # Build/Deploy scripts
│   ├── deploy.sh
│   ├── backup.sh
│   └── seed-db.ts
│
├── .agent/                     # AI Agent config
│   └── workflows/              # Workflow definitions
│
├── package.json                # Root package.json
├── pnpm-workspace.yaml         # Workspace config
├── turbo.json                  # Turborepo config
└── tsconfig.base.json          # Shared TS config
```

### 2.2 Package Dependencies

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PACKAGE DEPENDENCY GRAPH                             │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌─────────────────────────────┐
                    │         APPLICATIONS         │
                    └─────────────────────────────┘
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
    ┌──────────┐        ┌──────────────┐      ┌──────────┐
    │ NiagaBot │        │TheFamousMarket│     │ NiagaCRM │
    └────┬─────┘        └──────┬───────┘      └────┬─────┘
         │                     │                   │
         │  uses               │  uses             │  uses
         ▼                     ▼                   ▼
    ┌─────────────────────────────────────────────────────┐
    │                   SHARED PACKAGES                    │
    └─────────────────────────────────────────────────────┘
         │                     │                   │
         ▼                     ▼                   ▼
    ┌──────────┐        ┌──────────┐        ┌──────────┐
    │ai-engine │───────>│ database │<───────│   auth   │
    └──────────┘        └──────────┘        └──────────┘
         │                     │                   │
         └──────────┬──────────┴──────────┬────────┘
                    ▼                     ▼
              ┌──────────┐          ┌──────────┐
              │  utils   │          │    ui    │
              └──────────┘          └──────────┘

Dependencies:
─────────────
@packages/ai-engine  → @packages/database, @packages/utils
@packages/auth       → @packages/database, @packages/utils
@packages/database   → @packages/utils
@packages/ui         → @packages/utils
apps/niagabot        → @packages/ai-engine, @packages/auth, @packages/database
apps/thefamousmarket → @packages/ui, @packages/auth, @packages/database
```

---

## 3. COMPONENT ARCHITECTURE

### 3.1 NiagaBot Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         NIAGABOT INTERNAL ARCHITECTURE                       │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌───────────────────────────────────────┐
                    │            MESSAGE SOURCES            │
                    │   WhatsApp (Baileys) │ Telegram Bot   │
                    └─────────────┬─────────────────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────────────────┐
                    │          MESSAGE ROUTER               │
                    │                                       │
                    │  • Parse incoming message             │
                    │  • Identify channel & sender          │
                    │  • Check allowlist/blocklist          │
                    │  • Route to appropriate handler       │
                    └─────────────┬─────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
           ┌────────────┐ ┌────────────┐ ┌────────────┐
           │   TEXT     │ │   IMAGE    │ │   VOICE    │
           │  Handler   │ │  Handler   │ │  Handler   │
           └─────┬──────┘ └─────┬──────┘ └─────┬──────┘
                 │              │              │
                 └──────────────┼──────────────┘
                                │
                                ▼
                    ┌───────────────────────────────────────┐
                    │          CONTEXT BUILDER              │
                    │                                       │
                    │  • Load conversation history          │
                    │  • Fetch customer profile             │
                    │  • Get relevant product data          │
                    │  • Build system prompt                │
                    └─────────────┬─────────────────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────────────────┐
                    │           AI ENGINE                   │
                    │                                       │
                    │  ┌─────────────────────────────────┐  │
                    │  │        O-Authorize Gateway       │  │
                    │  │        (localhost:18789)         │  │
                    │  └─────────────┬───────────────────┘  │
                    │                │                      │
                    │       ┌────────┴────────┐             │
                    │       ▼                 ▼             │
                    │  ┌─────────┐      ┌─────────┐        │
                    │  │ Gemini  │      │ Claude  │        │
                    │  │  Flash  │      │ (Backup)│        │
                    │  └─────────┘      └─────────┘        │
                    └─────────────┬─────────────────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────────────────┐
                    │        RESPONSE PROCESSOR             │
                    │                                       │
                    │  • Parse AI response                  │
                    │  • Extract actions (if any)           │
                    │  • Format for channel                 │
                    │  • Handle media attachments           │
                    └─────────────┬─────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    ▼             ▼             ▼
           ┌────────────┐ ┌────────────┐ ┌────────────┐
           │   ORDER    │ │  PRODUCT   │ │   ADMIN    │
           │  Creator   │ │  Lookup    │ │  Command   │
           └────────────┘ └────────────┘ └────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────────────────┐
                    │          MESSAGE SENDER               │
                    │                                       │
                    │  • Send response to customer          │
                    │  • Log conversation                   │
                    │  • Update analytics                   │
                    └───────────────────────────────────────┘
```

### 3.2 TheFamousMarket Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    THEFAMOUSMARKET ARCHITECTURE (NEXT.JS)                    │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌───────────────────────────────────────┐
                    │              BROWSER                  │
                    └─────────────┬─────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                              NEXT.JS APP                                     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                         ROUTING LAYER                                │   │
│   │                                                                      │   │
│   │   (auth)/                    (dashboard)/                            │   │
│   │   ├── login/page.tsx         ├── page.tsx (Dashboard Home)          │   │
│   │   ├── register/page.tsx      ├── products/                          │   │
│   │   └── layout.tsx             │   ├── page.tsx (List)                │   │
│   │                              │   ├── [id]/page.tsx (Detail)         │   │
│   │   (public)/                  │   └── new/page.tsx (Create)          │   │
│   │   ├── page.tsx (Landing)     ├── orders/                            │   │
│   │   └── layout.tsx             │   ├── page.tsx (Kanban)              │   │
│   │                              │   └── [id]/page.tsx (Detail)         │   │
│   │                              ├── customers/                          │   │
│   │                              │   ├── page.tsx (List)                │   │
│   │                              │   └── [id]/page.tsx (Profile)        │   │
│   │                              ├── analytics/page.tsx                  │   │
│   │                              └── settings/page.tsx                   │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                           API LAYER                                  │   │
│   │                                                                      │   │
│   │   api/                                                               │   │
│   │   ├── auth/                                                          │   │
│   │   │   ├── login/route.ts     ← POST /api/auth/login                 │   │
│   │   │   ├── register/route.ts  ← POST /api/auth/register              │   │
│   │   │   └── refresh/route.ts   ← POST /api/auth/refresh               │   │
│   │   ├── products/                                                      │   │
│   │   │   ├── route.ts           ← GET, POST /api/products              │   │
│   │   │   └── [id]/route.ts      ← GET, PATCH, DELETE /api/products/:id │   │
│   │   ├── orders/                                                        │   │
│   │   │   ├── route.ts           ← GET, POST /api/orders                │   │
│   │   │   └── [id]/                                                      │   │
│   │   │       ├── route.ts       ← GET, PATCH                           │   │
│   │   │       └── status/route.ts ← PATCH /api/orders/:id/status        │   │
│   │   ├── customers/                                                     │   │
│   │   │   ├── route.ts           ← GET, POST                            │   │
│   │   │   └── [id]/route.ts      ← GET, PATCH                           │   │
│   │   └── webhooks/                                                      │   │
│   │       ├── stripe/route.ts    ← Payment webhooks                     │   │
│   │       └── niagabot/route.ts  ← Bot notifications                    │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                        COMPONENT LAYER                               │   │
│   │                                                                      │   │
│   │   Layout Components          Feature Components                      │   │
│   │   ─────────────────          ──────────────────                      │   │
│   │   • Sidebar                  • ProductCard                           │   │
│   │   • Header                   • OrderKanban                           │   │
│   │   • Footer                   • CustomerList                          │   │
│   │   • Navigation               • AnalyticsChart                        │   │
│   │                              • DataTable                             │   │
│   │   UI Components (from @packages/ui)                                  │   │
│   │   ─────────────────────────────────                                  │   │
│   │   • Button, GlassButton                                              │   │
│   │   • Card, GlassCard                                                  │   │
│   │   • Input, Select                                                    │   │
│   │   • Modal, Drawer                                                    │   │
│   │   • Toast, Alert                                                     │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
│   ┌─────────────────────────────────────────────────────────────────────┐   │
│   │                          STATE LAYER                                 │   │
│   │                                                                      │   │
│   │   React Query (Server State)       Zustand (Client State)           │   │
│   │   ─────────────────────────        ──────────────────────           │   │
│   │   • useProducts()                  • useAuthStore()                  │   │
│   │   • useOrders()                    • useUIStore()                    │   │
│   │   • useCustomers()                 • useCartStore()                  │   │
│   │   • useAnalytics()                 • useSidebarStore()               │   │
│   └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        SHARED PACKAGES                                       │
│   @packages/auth │ @packages/database │ @packages/ui │ @packages/utils      │
└─────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SUPABASE                                          │
│              PostgreSQL │ Auth │ Storage │ Realtime                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. DATA ARCHITECTURE

### 4.1 Database Design (Prisma Schema)

```prisma
// packages/database/prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

// ============================================
// AUTHENTICATION
// ============================================

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String
  name          String
  role          Role      @default(USER)
  avatar        String?
  phone         String?
  isActive      Boolean   @default(true)
  lastLoginAt   DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  // Relations
  products      Product[]
  orders        Order[]
  activityLogs  ActivityLog[]
  
  @@index([email])
  @@index([role])
}

enum Role {
  SUPER_ADMIN
  ADMIN
  MANAGER
  MODERATOR
  USER
}

// ============================================
// PRODUCTS & INVENTORY
// ============================================

model Product {
  id                String    @id @default(cuid())
  name              String
  slug              String    @unique
  description       String?   @db.Text
  shortDescription  String?
  price             Decimal   @db.Decimal(10, 2)
  compareAtPrice    Decimal?  @db.Decimal(10, 2)
  costPrice         Decimal?  @db.Decimal(10, 2)
  sku               String?   @unique
  barcode           String?
  stock             Int       @default(0)
  reservedStock     Int       @default(0)
  lowStockThreshold Int       @default(5)
  category          String?
  subcategory       String?
  tags              String[]
  images            String[]
  thumbnail         String?
  isActive          Boolean   @default(true)
  isVisible         Boolean   @default(true)
  isFeatured        Boolean   @default(false)
  weight            Decimal?  @db.Decimal(10, 3)
  dimensions        Json?     // { length, width, height }
  metaTitle         String?
  metaDescription   String?
  createdBy         String
  createdAt         DateTime  @default(now())
  updatedAt         DateTime  @updatedAt
  
  // Relations
  creator           User      @relation(fields: [createdBy], references: [id])
  variants          ProductVariant[]
  orderItems        OrderItem[]
  stockMovements    StockMovement[]
  
  @@index([slug])
  @@index([category])
  @@index([isActive, isVisible])
}

model ProductVariant {
  id          String    @id @default(cuid())
  productId   String
  name        String    // e.g., "Red / XL"
  sku         String?   @unique
  price       Decimal?  @db.Decimal(10, 2)
  stock       Int       @default(0)
  options     Json      // { color: "Red", size: "XL" }
  image       String?
  isActive    Boolean   @default(true)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  
  // Relations
  product     Product   @relation(fields: [productId], references: [id], onDelete: Cascade)
  
  @@index([productId])
}

model StockMovement {
  id              String    @id @default(cuid())
  productId       String
  type            StockMovementType
  direction       StockDirection
  quantity        Int
  previousStock   Int
  newStock        Int
  referenceType   String?   // order, purchase, adjustment
  referenceId     String?
  notes           String?
  createdBy       String?
  createdAt       DateTime  @default(now())
  
  // Relations
  product         Product   @relation(fields: [productId], references: [id])
  
  @@index([productId])
  @@index([createdAt])
}

enum StockMovementType {
  PURCHASE
  SALE
  ADJUSTMENT
  TRANSFER
  RETURN
}

enum StockDirection {
  IN
  OUT
}

// ============================================
// ORDERS & SALES
// ============================================

model Order {
  id              String    @id @default(cuid())
  orderNumber     String    @unique
  customerId      String
  userId          String?   // Staff who handled
  status          OrderStatus @default(PENDING)
  paymentStatus   PaymentStatus @default(PENDING)
  paymentMethod   String?
  source          OrderSource @default(WEB)
  subtotal        Decimal   @db.Decimal(10, 2)
  discount        Decimal   @default(0) @db.Decimal(10, 2)
  shipping        Decimal   @default(0) @db.Decimal(10, 2)
  tax             Decimal   @default(0) @db.Decimal(10, 2)
  total           Decimal   @db.Decimal(10, 2)
  currency        String    @default("MYR")
  notes           String?   @db.Text
  internalNotes   String?   @db.Text
  shippingAddress Json?
  billingAddress  Json?
  shippingMethod  String?
  trackingNumber  String?
  shippedAt       DateTime?
  deliveredAt     DateTime?
  cancelledAt     DateTime?
  cancelReason    String?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  // Relations
  customer        Customer  @relation(fields: [customerId], references: [id])
  user            User?     @relation(fields: [userId], references: [id])
  items           OrderItem[]
  payments        Payment[]
  
  @@index([orderNumber])
  @@index([customerId])
  @@index([status])
  @@index([createdAt])
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  SHIPPED
  DELIVERED
  CANCELLED
  RETURNED
}

enum PaymentStatus {
  PENDING
  PAID
  PARTIAL
  REFUNDED
  FAILED
}

enum OrderSource {
  WHATSAPP
  TELEGRAM
  WEB
  SHOPEE
  LAZADA
  MANUAL
}

model OrderItem {
  id          String    @id @default(cuid())
  orderId     String
  productId   String
  variantId   String?
  name        String    // Snapshot
  sku         String?   // Snapshot
  price       Decimal   @db.Decimal(10, 2)
  quantity    Int
  discount    Decimal   @default(0) @db.Decimal(10, 2)
  total       Decimal   @db.Decimal(10, 2)
  metadata    Json?
  
  // Relations
  order       Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product     Product   @relation(fields: [productId], references: [id])
  
  @@index([orderId])
}

model Payment {
  id                    String    @id @default(cuid())
  orderId               String
  amount                Decimal   @db.Decimal(10, 2)
  currency              String    @default("MYR")
  method                PaymentMethod
  gateway               String?   // stripe, toyyibpay, etc.
  gatewayTransactionId  String?
  status                TransactionStatus @default(PENDING)
  paidAt                DateTime?
  refundedAt            DateTime?
  refundAmount          Decimal?  @db.Decimal(10, 2)
  metadata              Json?
  createdAt             DateTime  @default(now())
  
  // Relations
  order                 Order     @relation(fields: [orderId], references: [id])
  
  @@index([orderId])
  @@index([gatewayTransactionId])
}

enum PaymentMethod {
  FPX
  CARD
  EWALLET
  BANK_TRANSFER
  CASH
  COD
}

enum TransactionStatus {
  PENDING
  COMPLETED
  FAILED
  REFUNDED
}

// ============================================
// CUSTOMERS & CRM
// ============================================

model Customer {
  id              String    @id @default(cuid())
  name            String
  email           String?
  phone           String
  avatar          String?
  address         String?
  city            String?
  state           String?
  postcode        String?
  country         String    @default("Malaysia")
  notes           String?   @db.Text
  tags            String[]
  segment         CustomerSegment @default(NEW)
  preferredChannel MessageChannel?
  whatsappId      String?
  telegramId      String?
  marketingConsent Boolean  @default(false)
  
  // Computed fields (update via triggers/app logic)
  totalOrders     Int       @default(0)
  totalSpent      Decimal   @default(0) @db.Decimal(12, 2)
  avgOrderValue   Decimal   @default(0) @db.Decimal(10, 2)
  lifetimeValue   Decimal   @default(0) @db.Decimal(12, 2)
  firstOrderAt    DateTime?
  lastOrderAt     DateTime?
  
  source          OrderSource @default(WEB)
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
  
  // Relations
  orders          Order[]
  conversations   Conversation[]
  interactions    Interaction[]
  
  @@unique([phone])
  @@index([email])
  @@index([segment])
}

enum CustomerSegment {
  NEW
  ACTIVE
  AT_RISK
  CHURNED
  VIP
}

model Conversation {
  id              String    @id @default(cuid())
  customerId      String
  channel         MessageChannel
  channelUserId   String    // WhatsApp number or Telegram ID
  isActive        Boolean   @default(true)
  lastMessageAt   DateTime?
  createdAt       DateTime  @default(now())
  
  // Relations
  customer        Customer  @relation(fields: [customerId], references: [id])
  messages        Message[]
  
  @@unique([channel, channelUserId])
  @@index([customerId])
}

model Message {
  id              String    @id @default(cuid())
  conversationId  String
  direction       MessageDirection
  content         String    @db.Text
  contentType     ContentType @default(TEXT)
  mediaUrl        String?
  isRead          Boolean   @default(false)
  metadata        Json?
  createdAt       DateTime  @default(now())
  
  // Relations
  conversation    Conversation @relation(fields: [conversationId], references: [id])
  
  @@index([conversationId])
  @@index([createdAt])
}

enum MessageChannel {
  WHATSAPP
  TELEGRAM
  EMAIL
  SMS
}

enum MessageDirection {
  INBOUND
  OUTBOUND
}

enum ContentType {
  TEXT
  IMAGE
  AUDIO
  VIDEO
  DOCUMENT
  LOCATION
}

model Interaction {
  id          String    @id @default(cuid())
  customerId  String
  type        InteractionType
  channel     MessageChannel?
  direction   MessageDirection?
  content     String?   @db.Text
  sentiment   Sentiment?
  createdBy   String?   // Staff ID or "SYSTEM"
  createdAt   DateTime  @default(now())
  
  // Relations
  customer    Customer  @relation(fields: [customerId], references: [id])
  
  @@index([customerId])
  @@index([createdAt])
}

enum InteractionType {
  MESSAGE
  CALL
  EMAIL
  ORDER
  NOTE
  FEEDBACK
}

enum Sentiment {
  POSITIVE
  NEUTRAL
  NEGATIVE
}

// ============================================
// SYSTEM & AUDIT
// ============================================

model ActivityLog {
  id          String    @id @default(cuid())
  userId      String
  action      String
  resource    String
  resourceId  String?
  changes     Json?     // Before/after for updates
  ipAddress   String?
  userAgent   String?
  metadata    Json?
  createdAt   DateTime  @default(now())
  
  // Relations
  user        User      @relation(fields: [userId], references: [id])
  
  @@index([userId])
  @@index([resource])
  @@index([createdAt])
}

model Setting {
  id          String    @id
  category    String
  value       Json
  updatedBy   String?
  updatedAt   DateTime  @updatedAt
  
  @@index([category])
}
```

### 4.2 Data Flow Patterns

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DATA FLOW PATTERNS                                   │
└─────────────────────────────────────────────────────────────────────────────┘

1. READ PATTERN (Server Components)
───────────────────────────────────
    Client Request
         │
         ▼
    Next.js Server Component
         │
         ▼
    Prisma Query (Supabase)
         │
         ▼
    Render HTML
         │
         ▼
    Send to Client


2. WRITE PATTERN (Server Actions / API Routes)
──────────────────────────────────────────────
    Client Form Submit
         │
         ▼
    Server Action / API Route
         │
         ├── Validate with Zod
         ├── Check Permissions
         ├── Prisma Mutation
         ├── Log Activity
         │
         ▼
    Return Response
         │
         ▼
    Revalidate Cache


3. REALTIME PATTERN (Supabase Realtime)
──────────────────────────────────────
    Database Change
         │
         ▼
    Supabase Realtime Channel
         │
         ▼
    Client Subscription
         │
         ▼
    Update UI State


4. AI INTERACTION PATTERN
─────────────────────────
    User Message (WhatsApp/Telegram)
         │
         ▼
    NiagaBot receives
         │
         ├── Load context from DB
         ├── Build prompt
         ├── Call O-Authorize → Gemini
         ├── Parse response
         ├── Execute actions (create order, etc.)
         ├── Save conversation
         │
         ▼
    Send response to user
```

---

## 5. SECURITY ARCHITECTURE

### 5.1 Authentication Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         AUTHENTICATION FLOW                                  │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌───────────────────────────────────────┐
                    │              LOGIN                    │
                    └─────────────────────────────────────┘
                                    │
                                    ▼
                    ┌───────────────────────────────────────┐
                    │    POST /api/auth/login               │
                    │    { email, password }                │
                    └─────────────┬─────────────────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────────────────┐
                    │    Validate credentials               │
                    │    • Find user by email               │
                    │    • bcrypt.compare(password, hash)   │
                    └─────────────┬─────────────────────────┘
                                  │
                    ┌─────────────┴─────────────┐
                    ▼                           ▼
               [SUCCESS]                    [FAILURE]
                    │                           │
                    ▼                           ▼
    ┌───────────────────────────┐   ┌───────────────────────────┐
    │ Generate JWT Tokens       │   │ Return 401 Unauthorized   │
    │ • accessToken (15 min)    │   │ Log failed attempt        │
    │ • refreshToken (7 days)   │   │ Rate limit check          │
    └───────────────────────────┘   └───────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────────┐
    │ Set cookies (HttpOnly, Secure)        │
    │ • accessToken                         │
    │ • refreshToken                        │
    │ Update lastLoginAt                    │
    └───────────────────────────────────────┘
                    │
                    ▼
    ┌───────────────────────────────────────┐
    │ Return user data (no password)        │
    │ Redirect to dashboard                 │
    └───────────────────────────────────────┘
```

### 5.2 Authorization (RBAC)

```typescript
// packages/auth/src/rbac.ts

export const PERMISSIONS = {
  // Products
  'products:create': ['SUPER_ADMIN', 'ADMIN', 'MANAGER'],
  'products:read': ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'MODERATOR', 'USER'],
  'products:update': ['SUPER_ADMIN', 'ADMIN', 'MANAGER'],
  'products:delete': ['SUPER_ADMIN', 'ADMIN'],

  // Orders
  'orders:create': ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'MODERATOR'],
  'orders:read': ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'MODERATOR', 'USER'],
  'orders:update': ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'MODERATOR'],
  'orders:delete': ['SUPER_ADMIN', 'ADMIN'],

  // Customers
  'customers:create': ['SUPER_ADMIN', 'ADMIN', 'MANAGER'],
  'customers:read': ['SUPER_ADMIN', 'ADMIN', 'MANAGER', 'MODERATOR'],
  'customers:update': ['SUPER_ADMIN', 'ADMIN', 'MANAGER'],
  'customers:delete': ['SUPER_ADMIN', 'ADMIN'],

  // Finance
  'finance:read': ['SUPER_ADMIN', 'ADMIN', 'MANAGER'],
  'finance:manage': ['SUPER_ADMIN', 'ADMIN'],

  // Settings
  'settings:read': ['SUPER_ADMIN', 'ADMIN'],
  'settings:manage': ['SUPER_ADMIN'],

  // Users
  'users:read': ['SUPER_ADMIN', 'ADMIN'],
  'users:manage': ['SUPER_ADMIN'],
} as const;

export function hasPermission(
  userRole: Role,
  resource: string,
  action: string
): boolean {
  const permission = `${resource}:${action}`;
  const allowedRoles = PERMISSIONS[permission];
  return allowedRoles?.includes(userRole) ?? false;
}
```

### 5.3 Security Headers

```typescript
// next.config.js

const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()'
  }
];
```

---

## 6. DEPLOYMENT ARCHITECTURE

### 6.1 Infrastructure Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DEPLOYMENT ARCHITECTURE                              │
└─────────────────────────────────────────────────────────────────────────────┘

                              INTERNET
                                 │
                                 ▼
                    ┌───────────────────────────┐
                    │    Cloudflare (CDN/WAF)   │
                    │    • DDoS Protection      │
                    │    • SSL Termination      │
                    │    • Edge Caching         │
                    └─────────────┬─────────────┘
                                  │
            ┌─────────────────────┼─────────────────────┐
            ▼                     ▼                     ▼
┌───────────────────┐  ┌───────────────────┐  ┌───────────────────┐
│   Vercel Edge     │  │    VPS (Ubuntu)   │  │   Supabase        │
│                   │  │                   │  │                   │
│ • TheFamousMarket │  │ • NiagaBot        │  │ • PostgreSQL      │
│ • NiagaCRM        │  │ • OpenClaw        │  │ • Auth            │
│ • API Routes      │  │ • PM2 Process     │  │ • Storage         │
│ • Edge Functions  │  │ • Redis (opt)     │  │ • Realtime        │
└───────────────────┘  └───────────────────┘  └───────────────────┘
         │                      │                      │
         └──────────────────────┼──────────────────────┘
                                │
                                ▼
                    ┌───────────────────────────┐
                    │   External Services       │
                    │                           │
                    │ • Stripe/ToyyibPay        │
                    │ • Gemini AI               │
                    │ • Resend Email            │
                    │ • Sentry Monitoring       │
                    └───────────────────────────┘
```

### 6.2 VPS Configuration (NiagaBot)

```yaml
# VPS Specs
Provider: Contabo / DigitalOcean / Vultr
OS: Ubuntu 24.04 LTS
vCPU: 2-4 cores
RAM: 4-8 GB
Storage: 50 GB SSD
Location: Singapore (closest to Malaysia)

# Services Running
- Node.js 24.x (NiagaBot worker)
- PM2 (Process manager)
- OpenClaw Gateway (Port 18789)
- Nginx (Reverse proxy, optional)
- Redis (Session cache, optional)

# Ports
- 22: SSH
- 18789: O-Authorize Gateway
- 3000: NiagaBot API (internal)
```

### 6.3 CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml

name: Deploy

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm lint
      - run: pnpm test
      - run: pnpm build

  deploy-web:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'

  deploy-bot:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /home/user/niagabot
            git pull origin main
            pnpm install
            pnpm build
            pm2 restart niagabot
```

---

## 7. MONITORING & OBSERVABILITY

### 7.1 Metrics & Logging

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         OBSERVABILITY STACK                                  │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌───────────────────────────────────────┐
                    │           APPLICATION                 │
                    │                                       │
                    │  NiagaBot │ TheFamousMarket │ APIs    │
                    └─────────────┬─────────────────────────┘
                                  │
          ┌───────────────────────┼───────────────────────┐
          ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│     ERRORS      │    │      LOGS       │    │    METRICS      │
│     Sentry      │    │    Console/     │    │   Vercel        │
│                 │    │   Structured    │    │   Analytics     │
│ • Exceptions    │    │                 │    │                 │
│ • Stack traces  │    │ • Request logs  │    │ • Response time│
│ • User context  │    │ • AI responses  │    │ • Error rate   │
│ • Breadcrumbs   │    │ • Order events  │    │ • Throughput   │
└─────────────────┘    └─────────────────┘    └─────────────────┘
          │                       │                       │
          └───────────────────────┼───────────────────────┘
                                  │
                                  ▼
                    ┌───────────────────────────────────────┐
                    │           ALERTING                    │
                    │                                       │
                    │ • Telegram alerts (via NiagaBot)      │
                    │ • Email notifications                 │
                    │ • Sentry issue assignments            │
                    └───────────────────────────────────────┘
```

### 7.2 Health Checks

```typescript
// API Health Check Endpoint
// GET /api/health

export async function GET() {
  const checks = {
    database: await checkDatabase(),
    redis: await checkRedis(),
    aiGateway: await checkAIGateway(),
    storage: await checkStorage(),
  };

  const allHealthy = Object.values(checks).every(c => c.status === 'healthy');

  return Response.json({
    status: allHealthy ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    version: process.env.APP_VERSION,
    checks,
  }, {
    status: allHealthy ? 200 : 503
  });
}
```

---

## 8. APPENDIX

### 8.1 Environment Variables

```bash
# .env.example

# Database
DATABASE_URL="postgresql://user:pass@host:5432/db?sslmode=require"
DIRECT_URL="postgresql://user:pass@host:5432/db"

# Auth
JWT_SECRET="your-jwt-secret-min-32-chars"
JWT_REFRESH_SECRET="your-refresh-secret"

# AI
OPENROUTER_API_KEY="sk-..."
GOOGLE_AI_KEY="..."
GEMINI_MODEL="gemini-2.5-flash"

# Messaging
TELEGRAM_BOT_TOKEN="123456:ABC..."
TELEGRAM_ADMIN_ID="123456789"

# Storage
SUPABASE_URL="https://xxx.supabase.co"
SUPABASE_ANON_KEY="eyJ..."
SUPABASE_SERVICE_KEY="eyJ..."

# Payments
STRIPE_SECRET_KEY="sk_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# App
NEXT_PUBLIC_APP_URL="https://thefamousmarket.com"
NODE_ENV="production"
```

### 8.2 Document References

- [PRD.md](./PRD.md) - Product Requirements
- [ERP.md](./ERP.md) - System Flows
- [SITEMAP.md](./SITEMAP.md) - App Structure
- [WIREFRAME.md](./WIREFRAME.md) - UI Wireframes
- [JOURNEY_MAP.md](./JOURNEY_MAP.md) - User Journeys

---

> **Document Control**  
> Version 1.0.0 | Created: 2026-02-04 | Author: AI Architect
