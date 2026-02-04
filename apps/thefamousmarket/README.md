# TheFMSMKT 🍜

> **F&B Affiliate Research Platform** - Powered by NIAGAHUB  
> Version: 1.5 (Premium Edition) | Last Updated: 2026-02-03

---

## Table of Contents

1. [Overview](#overview)
2. [Premium Features](#premium-features)
3. [Architecture](#architecture)
4. [Tech Stack](#tech-stack)
5. [Pages & Features](#pages--features)
6. [Database Schema](#database-schema)
7. [API Reference](#api-reference)
8. [Quick Start](#quick-start)
9. [Configuration](#configuration)
10. [Project Structure](#project-structure)
11. [Deployment](#deployment)
12. [AI Integration](#ai-integration)
13. [Roadmap](#roadmap)

---

## Overview

### What is TheFamousMarket?

TheFamousMarket adalah platform untuk **research dan analyze F&B content creators** seperti Khairul Aming untuk affiliate marketing. Platform ini membantu:

- 📊 **Analyze** successful F&B influencers
- 📈 **Track** trending content dan engagement metrics
- 💰 **Manage** affiliate links dan revenue
- 📅 **Plan** content calendar berdasarkan insights
- 🎯 **Target** audience dengan data-driven strategies

### Business Model

```
┌─────────────────────────────────────────────────────────────────────┐
│                     THEFAMOUSMARKET BUSINESS MODEL                   │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    RESEARCH ENGINE                           │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │    │
│  │  │ Scrape  │→ │ Analyze │→ │ Insight │→ │ Action  │        │    │
│  │  │ Posts   │  │ Metrics │  │ Extract │  │ Items   │        │    │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘        │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
│                              ▼                                       │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    CONTENT CREATION                          │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │    │
│  │  │ Copy    │→ │ Create  │→ │ Schedule│→ │ Publish │        │    │
│  │  │ Formula │  │ Content │  │ Posts   │  │ & Track │        │    │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘        │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
│                              ▼                                       │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    MONETIZATION                              │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │    │
│  │  │Affiliate│→ │ Track   │→ │ Optimize│→ │ Revenue │        │    │
│  │  │ Links   │  │ Clicks  │  │ CR%     │  │ Reports │        │    │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘        │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Key Features

| Feature | Description | Status |
|---------|-------------|--------|
| **Khairul Aming Research** | Deep analysis of content patterns | ✅ Mock Data |
| **Content Library** | Track all your content | ✅ Ready |
| **Affiliate Manager** | Manage affiliate links | ✅ Ready |
| **Content Calendar** | Schedule content | ✅ Ready |
| **Audience Analytics** | Demographics & behavior | ✅ Ready |
| **AI Research Agent** | Automated scraping + analysis | ⏸️ Pending |

---

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT (BROWSER)                             │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                      NEXT.JS FRONTEND                        │    │
│  │                                                               │    │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │    │
│  │  │ Landing │  │Dashboard│  │Research │  │Settings │        │    │
│  │  │  Page   │  │  Page   │  │  Page   │  │  Page   │        │    │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘        │    │
│  │                                                               │    │
│  │  ┌─────────────────────────────────────────────────────────┐│    │
│  │  │                   SHARED COMPONENTS                      ││    │
│  │  │  Sidebar │ StatCard │ Charts │ Tables │ Forms          ││    │
│  │  └─────────────────────────────────────────────────────────┘│    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
└──────────────────────────────┼──────────────────────────────────────┘
                               │ HTTP / Server Actions
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        NEXT.JS SERVER                                │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                      API ROUTES                              │    │
│  │  /api/research  │  /api/affiliates  │  /api/analytics       │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    SERVER ACTIONS                            │    │
│  │  createContent() │ updateAffiliate() │ getAnalytics()       │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
│  ┌─────────────────────────────────────────────────────────────┐    │
│  │                    NEXTAUTH.JS                               │    │
│  │  Google OAuth │ Session Management │ Route Protection       │    │
│  └─────────────────────────────────────────────────────────────┘    │
│                              │                                       │
└──────────────────────────────┼──────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                    │
│                                                                      │
│  ┌──────────────────┐    ┌──────────────────┐                       │
│  │   PRISMA ORM     │    │   SQLITE DB      │                       │
│  │                  │───▶│   (dev.db)       │                       │
│  │  Type-safe       │    │                  │                       │
│  │  Auto-complete   │    │  9 Tables        │                       │
│  └──────────────────┘    │  251 Schema LOC  │                       │
│                          └──────────────────┘                       │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     EXTERNAL SERVICES                                │
│                                                                      │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐               │
│  │Firecrawl│  │ Apify   │  │ Gemini  │  │ NiagaBot│               │
│  │ Scraper │  │ Actors  │  │   AI    │  │ Gateway │               │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘               │
│   (Pending)    (Pending)    (Pending)    (Pending)                  │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Component Architecture

```
src/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Landing Page (/)
│   ├── layout.tsx                # Root Layout
│   ├── globals.css               # Global Styles (Tailwind)
│   │
│   ├── dashboard/                # Dashboard (/dashboard)
│   │   └── page.tsx              # Main dashboard with stats
│   │
│   ├── research/                 # Research (/research)
│   │   ├── page.tsx              # Khairul Aming analysis
│   │   └── [subject]/            # Dynamic subject routes
│   │
│   ├── content/                  # Content Library (/content)
│   │   ├── page.tsx              # Content list & filters
│   │   └── [id]/                 # Content details
│   │
│   ├── affiliates/               # Affiliates (/affiliates)
│   │   ├── page.tsx              # Affiliate links management
│   │   └── create/               # Create new affiliate
│   │
│   ├── calendar/                 # Calendar (/calendar)
│   │   └── page.tsx              # Content calendar view
│   │
│   ├── audience/                 # Audience (/audience)
│   │   └── page.tsx              # Demographics & analytics
│   │
│   ├── settings/                 # Settings (/settings)
│   │   └── page.tsx              # 5 tab settings panel
│   │
│   ├── go/                       # Redirect (/go/[shortCode])
│   │   └── [shortCode]/          # Affiliate redirect handler
│   │
│   └── api/                      # API Routes
│       ├── research/             # Research endpoints
│       ├── affiliates/           # Affiliate endpoints
│       ├── analytics/            # Analytics endpoints
│       └── auth/                 # NextAuth endpoints
│
├── components/                   # Shared components
│   ├── ui/                       # Base UI components
│   └── shared/                   # App-specific components
│
├── lib/                          # Utilities
│   ├── prisma.ts                 # Prisma client
│   ├── auth.ts                   # NextAuth config
│   └── utils.ts                  # Helper functions
│
└── prisma/                       # Database
    ├── schema.prisma             # Database schema
    ├── seed.ts                   # Seed data
    └── dev.db                    # SQLite database
```

---

## Tech Stack

### Core Technologies

| Category | Technology | Version | Purpose |
|----------|------------|---------|---------|
| **Framework** | Next.js | 16.1.6 | Full-stack React framework |
| **Language** | TypeScript | 5.x | Type safety |
| **Runtime** | React | 19.2.3 | UI library |
| **Styling** | Tailwind CSS | 4.x | Utility-first CSS |
| **Database** | SQLite + Prisma | 5.22.0 | Local development |
| **Auth** | NextAuth.js | 5.0.0-beta.30 | OAuth authentication |

### UI Libraries

| Library | Version | Purpose |
|---------|---------|---------|
| Lucide React | 0.563.0 | Icon library |
| Recharts | 3.7.0 | Charts & graphs |
| class-variance-authority | 0.7.1 | Component variants |
| clsx + tailwind-merge | 2.1.1 / 3.4.0 | Class utilities |
| date-fns | 4.1.0 | Date formatting |

### AI & Integration

| Service | Package | Purpose |
|---------|---------|---------|
| Google Gemini | @google/generative-ai | AI analysis |
| Firecrawl | @mendable/firecrawl-js | Web scraping |
| Apify | (planned) | Social media scraping |
| NiagaBot | (planned) | AI agent gateway |

---

## Pages & Features

### 1. Landing Page (`/`)

**Premium marketing page dengan:**

```
┌─────────────────────────────────────────────────────────────────────┐
│ ╔═══════════════════════════════════════════════════════════════╗  │
│ ║  🍜 THEFAMOUSMARKET                              [Sign In]    ║  │
│ ╠═══════════════════════════════════════════════════════════════╣  │
│ ║                                                               ║  │
│ ║         Discover the Secrets Behind                           ║  │
│ ║         F&B Viral Content                                     ║  │
│ ║                                                               ║  │
│ ║         [ Aurora Background Animation ]                       ║  │
│ ║         [ Gradient Text + Shimmer Effect ]                    ║  │
│ ║                                                               ║  │
│ ║         [🚀 Start Researching]  [📚 Learn More]              ║  │
│ ║                                                               ║  │
│ ╠═══════════════════════════════════════════════════════════════╣  │
│ ║  FEATURES                                                     ║  │
│ ║  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         ║  │
│ ║  │ AI      │  │ Content │  │ Revenue │  │ Calendar│         ║  │
│ ║  │Research │  │ Library │  │ Tracking│  │ Planner │         ║  │
│ ║  └─────────┘  └─────────┘  └─────────┘  └─────────┘         ║  │
│ ╠═══════════════════════════════════════════════════════════════╣  │
│ ║  TESTIMONIALS                                                 ║  │
│ ║  "Finally I understand why Khairul Aming's videos work!"     ║  │
│ ╚═══════════════════════════════════════════════════════════════╝  │
└─────────────────────────────────────────────────────────────────────┘
```

**Key Elements:**

- Aurora background dengan CSS animations
- Gradient text dengan shimmer effect
- Glass morphism cards
- Responsive design (mobile-first)

---

### 2. Dashboard (`/dashboard`)

**Central command center dengan:**

```
┌─────────────────────────────────────────────────────────────────────┐
│ ┌────────────┐                                                      │
│ │            │  DASHBOARD                                           │
│ │  SIDEBAR   │ ─────────────────────────────────────────────────── │
│ │            │                                                      │
│ │ 📊 Dash    │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│ │ 🔬 Research│  │ Views   │ │ Revenue │ │ Links   │ │ Conv %  │  │
│ │ 📚 Content │  │ 1.2M    │ │ RM15.2K │ │ 45      │ │ 3.2%    │  │
│ │ 🔗 Affil   │  │ ▲ 12%   │ │ ▲ 8%    │ │ ▲ 5     │ │ ▲ 0.5%  │  │
│ │ 📅 Calendar│  └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
│ │ 👥 Audience│                                                      │
│ │ ⚙️ Settings│  ┌────────────────────────────────────────────────┐ │
│ │            │  │          REVENUE CHART (AREA)                   │ │
│ │            │  │  ▃▅▆█▇▅▆██▇▆▅▄▃▄▅▆▇█▇▆▅▄▅▆▆▇█▇              │ │
│ │            │  │  Jan  Feb  Mar  Apr  May  Jun  Jul              │ │
│ │            │  └────────────────────────────────────────────────┘ │
│ │            │                                                      │
│ │            │  ┌──────────────────┐ ┌──────────────────┐         │
│ │            │  │ TOP AFFILIATES   │ │ RECENT CONTENT   │         │
│ │            │  │ 1. Sambal Nyet   │ │ • TikTok #234    │         │
│ │            │  │ 2. Rendang       │ │ • IG Reel #12    │         │
│ │            │  │ 3. Kuah Kacang   │ │ • YouTube #5     │         │
│ │            │  └──────────────────┘ └──────────────────┘         │
│ └────────────┘                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

**Components:**

- Animated stat cards dengan hover effects
- Area chart for revenue trends (Recharts)
- Top affiliates ranking
- Recent content list
- Glass sidebar navigation

---

### 3. Research (`/research`)

**AI-powered analysis page:**

```
┌─────────────────────────────────────────────────────────────────────┐
│  KHAIRUL AMING RESEARCH                                             │
│ ─────────────────────────────────────────────────────────────────── │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ PROFILE OVERVIEW                                             │   │
│  │ ┌─────┐                                                      │   │
│  │ │ 📷  │  Khairul Aming                                      │   │
│  │ │ IMG │  @khaborneo (IG) • @khairulaming (TikTok)          │   │
│  │ └─────┘  2.1M Followers (IG) • 3.5M Followers (TikTok)     │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ JOURNEY TIMELINE                                             │   │
│  │                                                               │   │
│  │  2020 ─●─ Started cooking videos                            │   │
│  │          │                                                    │   │
│  │  2021 ─●─ Sambal Nyet viral (10M views)                     │   │
│  │          │ RM1M first year                                   │   │
│  │          │                                                    │   │
│  │  2022 ─●─ 1M followers milestone                            │   │
│  │          │ Factory established                               │   │
│  │          │                                                    │   │
│  │  2023 ─●─ RM50M revenue                                     │   │
│  │          │ International expansion                           │   │
│  │          │                                                    │   │
│  │  2024 ─●─ 5M total followers                                │   │
│  │          │ Book launch                                       │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ CONTENT ANALYSIS                                             │   │
│  │                                                               │   │
│  │  Best performing content types:                              │   │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐           │   │
│  │  │ Recipe  │ │ Behind  │ │ Mukbang │ │ Collab  │           │   │
│  │  │ 45%     │ │ Scenes  │ │ 15%     │ │ 10%     │           │   │
│  │  │ ████    │ │ 30%     │ │ ██      │ │ █       │           │   │
│  │  └─────────┘ │ ███     │ └─────────┘ └─────────┘           │   │
│  │              └─────────┘                                     │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │ ACTIONABLE INSIGHTS                                          │   │
│  │                                                               │   │
│  │  ✓ Post between 7-9 PM for max engagement                   │   │
│  │  ✓ Use "sedap gila" in first 3 seconds                      │   │
│  │  ✓ Show final dish close-up at 0:02                         │   │
│  │  ✓ Add RM price to build trust                              │   │
│  │  ✓ Reply to comments within 1 hour                          │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

**Data Sources (Planned):**

- Instagram: Apify Instagram Scraper
- TikTok: Apify TikTok Scraper
- YouTube: YouTube Data API
- Analysis: Gemini AI Agent

---

### 4. Content Library (`/content`)

**Content management dengan:**

- Filter by platform (TikTok, IG, YouTube)
- Filter by status (Draft, Scheduled, Published)
- Engagement metrics per content
- Bulk actions

---

### 5. Affiliates (`/affiliates`)

**Affiliate link manager:**

- Create short links (`/go/xxx`)
- Track clicks & conversions
- Revenue per link
- Platform breakdown (Shopee, TikTok Shop, Lazada)

---

### 6. Calendar (`/calendar`)

**Content planning:**

- Monthly calendar view
- Drag & drop scheduling
- Color coding by platform
- Best posting times

---

### 7. Audience (`/audience`)

**Demographics & Analytics:**

- Age distribution
- Gender breakdown
- Location heatmap
- Interest categories

---

### 8. Settings (`/settings`)

**5-tab settings panel:**

1. **Profile** - Name, email, avatar
2. **Account** - Subscription, billing
3. **Integrations** - API keys, webhooks
4. **Notifications** - Email, push settings
5. **Security** - Password, 2FA

---

## Database Schema

### Entity Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                      DATABASE SCHEMA (SQLite)                        │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────────┐         ┌──────────────┐         ┌─────────────┐ │
│  │    User      │         │   Content    │         │AffiliateLink│ │
│  ├──────────────┤         ├──────────────┤         ├─────────────┤ │
│  │ id           │◄────────┤ userId       │         │ id          │ │
│  │ name         │         │ title        │         │ name        │ │
│  │ email        │         │ type         │         │ platform    │ │
│  │ role         │◄───┐    │ status       │     ┌──▶│ shortCode   │ │
│  └──────────────┘    │    │ views, likes │     │   │ clicks      │ │
│         │            │    └──────────────┘     │   │ revenue     │ │
│         │            │           │             │   └─────────────┘ │
│         ▼            │           │             │          │        │
│  ┌──────────────┐    │           ▼             │          │        │
│  │   Account    │    │  ┌──────────────────┐   │          ▼        │
│  ├──────────────┤    │  │ContentAffiliate  │   │   ┌─────────────┐ │
│  │ provider     │    │  ├──────────────────┤   │   │  ClickLog   │ │
│  │ access_token │    │  │ contentId ───────┼───┘   ├─────────────┤ │
│  └──────────────┘    │  │ affiliateId ─────┼───────┤ affiliateId │ │
│                      │  └──────────────────┘       │ timestamp   │ │
│                      │                             │ referrer    │ │
│                      │                             │ converted   │ │
│                      │                             └─────────────┘ │
│                      │                                              │
│                      │  ┌──────────────┐                           │
│                      │  │ResearchSubject│                          │
│                      │  ├──────────────┤                           │
│                      │  │ name         │◄──────────┐               │
│                      │  │ instagram    │           │               │
│                      │  │ tiktok       │           │               │
│                      │  └──────────────┘           │               │
│                      │         │                   │               │
│                      │         ▼                   ▼               │
│                      │  ┌──────────────┐   ┌──────────────┐       │
│                      │  │ ResearchPost │   │ResearchInsight│       │
│                      │  ├──────────────┤   ├──────────────┤       │
│                      │  │ platform     │   │ category     │       │
│                      │  │ views, likes │   │ title        │       │
│                      │  │ postedAt     │   │ actionable   │       │
│                      │  └──────────────┘   └──────────────┘       │
│                      │                                              │
│  ┌──────────────┐    │                             ┌─────────────┐ │
│  │ DailyMetric  │    │                             │    Goal     │ │
│  ├──────────────┤    └─────────────────────────────├─────────────┤ │
│  │ date         │                                  │ name        │ │
│  │ followers    │                                  │ target      │ │
│  │ revenue      │                                  │ current     │ │
│  └──────────────┘                                  │ status      │ │
│                                                    └─────────────┘ │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Tables Summary

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `User` | User accounts | email, role |
| `Account` | OAuth providers | provider, tokens |
| `Session` | User sessions | sessionToken, expires |
| `Content` | User's content | title, type, status, metrics |
| `ContentAnalytics` | Daily breakdown | date, views, clicks |
| `AffiliateLink` | Affiliate URLs | shortCode, commission, revenue |
| `ContentAffiliate` | Link content ↔ affiliate | many-to-many |
| `ClickLog` | Click tracking | timestamp, referrer, converted |
| `ResearchSubject` | Research target | name, social links |
| `ResearchPost` | Scraped posts | platform, metrics |
| `ResearchMilestone` | Timeline events | date, achievement |
| `ResearchInsight` | AI insights | category, actionable |
| `DailyMetric` | Aggregated KPIs | date, revenue |
| `Goal` | User goals | target, current, status |

---

## API Reference

### Research Endpoints

```typescript
// POST /api/research/analyze
// Start AI research on a subject
{
  "subject": "khairul_aming",
  "platforms": ["instagram", "tiktok"],
  "dateRange": "last_30_days"
}

// Response
{
  "taskId": "task_xxx",
  "status": "processing",
  "estimatedTime": 120  // seconds
}
```

### Affiliate Endpoints

```typescript
// POST /api/affiliates
// Create new affiliate link
{
  "name": "Sambal Nyet Ikan Bilis",
  "platform": "shopee",
  "productUrl": "https://shopee.com.my/...",
  "commission": 8.5
}

// Response
{
  "id": "aff_xxx",
  "shortCode": "sn123",
  "affiliateUrl": "/go/sn123"
}

// GET /api/affiliates/:id/stats
// Get affiliate statistics
{
  "totalClicks": 1234,
  "uniqueClicks": 890,
  "conversions": 45,
  "revenue": 2340.50,
  "conversionRate": 5.05
}
```

### Analytics Endpoints

```typescript
// GET /api/analytics/overview
// Get dashboard overview
{
  "totalViews": 1234567,
  "totalRevenue": 15234.50,
  "activeLinks": 45,
  "avgConversion": 3.2,
  "topAffiliates": [...],
  "recentContent": [...]
}

// GET /api/analytics/daily?from=2026-01-01&to=2026-01-31
// Get daily metrics
{
  "data": [
    { "date": "2026-01-01", "views": 1234, "revenue": 234.50 },
    ...
  ]
}
```

---

## Quick Start

### Prerequisites

- Node.js 22+
- pnpm (or npm)
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/thisisniagahub/thefamousmarket-app.git
cd thefamousmarket-app

# Install dependencies
pnpm install

# Setup environment
cp .env.example .env
# Edit .env with your values

# Generate Prisma client
pnpm prisma generate

# Run database migrations
pnpm prisma migrate dev --name init

# Seed database with sample data
pnpm run db:seed

# Start development server
pnpm dev
```

### Access

- **Local**: <http://localhost:3000>
- **Live**: <https://thefamousmarket-app.vercel.app>

---

## Configuration

### Environment Variables

```env
# ═══════════════════════════════════════════
# DATABASE
# ═══════════════════════════════════════════
DATABASE_URL="file:./dev.db"

# ═══════════════════════════════════════════
# NEXTAUTH
# ═══════════════════════════════════════════
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-min-32-chars"

# ═══════════════════════════════════════════
# GOOGLE OAUTH (Optional)
# ═══════════════════════════════════════════
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# ═══════════════════════════════════════════
# AI SERVICES (Optional)
# ═══════════════════════════════════════════
GEMINI_API_KEY=""

# ═══════════════════════════════════════════
# SCRAPING SERVICES (Optional)
# ═══════════════════════════════════════════
FIRECRAWL_API_KEY=""
APIFY_TOKEN=""

# ═══════════════════════════════════════════
# NIAGABOT INTEGRATION (Optional)
# ═══════════════════════════════════════════
NIAGABOT_GATEWAY_URL="ws://localhost:18789"
```

---

## Project Structure

```
thefamousmarket-app/
├── .env                      # Environment variables
├── .gitignore                # Git ignore rules
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies & scripts
├── tailwind.config.js        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
│
├── prisma/
│   ├── schema.prisma         # Database schema (251 LOC)
│   ├── seed.ts               # Seed data script
│   └── dev.db                # SQLite database file
│
├── public/
│   └── favicon.ico           # App icon
│
└── src/
    └── app/
        ├── page.tsx          # Landing page (14K bytes)
        ├── layout.tsx        # Root layout
        ├── globals.css       # Global styles (11K bytes)
        │
        ├── dashboard/
        │   └── page.tsx      # Dashboard page
        │
        ├── research/
        │   └── page.tsx      # Research page
        │
        ├── content/
        │   └── page.tsx      # Content library
        │
        ├── affiliates/
        │   └── page.tsx      # Affiliate manager
        │
        ├── calendar/
        │   └── page.tsx      # Content calendar
        │
        ├── audience/
        │   └── page.tsx      # Audience analytics
        │
        ├── settings/
        │   └── page.tsx      # Settings (5 tabs)
        │
        ├── go/
        │   └── [shortCode]/  # Affiliate redirect
        │
        └── api/
            ├── research/     # Research endpoints
            ├── affiliates/   # Affiliate endpoints
            ├── analytics/    # Analytics endpoints
            └── auth/         # NextAuth endpoints
```

---

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod --yes
```

### Manual Deploy

```bash
# Build production bundle
pnpm build

# Start production server
pnpm start
```

### Live Deployment

| Environment | URL | Status |
|-------------|-----|--------|
| **Production** | <https://thefamousmarket-app.vercel.app> | ✅ Live |
| **GitHub** | <https://github.com/thisisniagahub/thefamousmarket-app> | ✅ |
| **Local Dev** | <http://localhost:3000> | 🔄 Running |

---

## AI Agent Integration

### Current Status

| Feature | Status | Notes |
|---------|--------|-------|
| Mock Data Display | ✅ | Static Khairul Aming data |
| Gemini Integration | ⏸️ | Code ready, needs API key |
| Firecrawl Scraping | ⏸️ | Installed, needs API key |
| Apify Actors | ⏸️ | Not installed yet |
| NiagaBot Gateway | ⏸️ | Architecture designed |

### Planned Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│                     AI AGENT RESEARCH FLOW                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  1. USER triggers research                                          │
│     │                                                                │
│     ▼                                                                │
│  2. TheFamousMarket → NiagaBot Gateway                              │
│     │  (WebSocket request)                                          │
│     ▼                                                                │
│  3. NiagaBot Agent receives task                                    │
│     │                                                                │
│     ├──▶ Scrape Instagram (Apify)                                   │
│     │    └─▶ Get posts, reels, stories                              │
│     │                                                                │
│     ├──▶ Scrape TikTok (Apify)                                      │
│     │    └─▶ Get videos, sounds, hashtags                           │
│     │                                                                │
│     └──▶ Analyze with Gemini                                        │
│          └─▶ Extract patterns, generate insights                    │
│                                                                      │
│  4. Agent stores results in database                                │
│     │  (Prisma → SQLite)                                            │
│     ▼                                                                │
│  5. TheFamousMarket displays results                                │
│     └─▶ Real-time updates via WebSocket                             │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Roadmap

### Phase 1: Foundation ✅

- [x] Landing page with premium UI
- [x] Dashboard with stat cards
- [x] Research page (mock data)
- [x] Content library
- [x] Affiliate manager
- [x] Content calendar
- [x] Audience analytics
- [x] Settings panel
- [x] Prisma database schema
- [x] Seed data
- [x] Vercel deployment

### Phase 2: AI Integration ⏸️

- [ ] Connect Gemini API
- [ ] Setup Apify actors
- [ ] Implement real scraping
- [ ] NiagaBot gateway integration
- [ ] Real-time updates

### Phase 3: Monetization 📋

- [ ] Subscription tiers
- [ ] Stripe payment integration
- [ ] Usage limits per tier
- [ ] Premium features gate

### Phase 4: Scale 📋

- [ ] PostgreSQL migration
- [ ] Redis caching
- [ ] Background job queue
- [ ] Multi-tenant support

---

## Related Projects

- **[NiagaBot](../docs/niagabot_research.md)** - AI Assistant Gateway
- **[NIAGAHUB-VPS](../../README.md)** - Deployment Package
- **[NIAGAHUB-COMPANY](...)** - Business Starter Kit

---

## Support

- **GitHub Issues**: [Report bugs](https://github.com/thisisniagahub/thefamousmarket-app/issues)
- **Discord**: NIAGAHUB Community
- **Email**: <support@niagahub.com>

---

*TheFamousMarket - F&B Affiliate Research Platform*  
*Powered by NIAGAHUB*  
*Last Updated: 2026-02-02*
