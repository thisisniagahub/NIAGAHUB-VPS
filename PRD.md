# 📋 PRODUCT REQUIREMENTS DOCUMENT (PRD)

> **Document Version**: 2.0.0  
> **Last Updated**: 2026-02-04  
> **Status**: Active Development  
> **Owner**: NiagaHub Consortium

---

## 1. EXECUTIVE SUMMARY

### 1.1 Product Vision

NiagaHub adalah **AI-powered business automation platform** untuk usahawan Malaysia. Platform ini menggabungkan chatbot AI, e-commerce dashboard, CRM, dan marketing tools dalam satu ecosystem yang unified.

### 1.2 Mission Statement
>
> "Membolehkan setiap usahawan Malaysia untuk scale bisnes mereka dengan kuasa AI, tanpa perlu technical expertise."

### 1.3 Success Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Monthly Active Users (MAU) | 10,000 | 0 (Pre-launch) |
| Messages Processed/Day | 50,000 | Testing phase |
| Customer Retention Rate | 80% | N/A |
| Response Time (AI) | <3 seconds | ~2 seconds |

---

## 2. PRODUCT OVERVIEW

### 2.1 Product Suite

```
┌─────────────────────────────────────────────────────────────────┐
│                      NIAGAHUB ECOSYSTEM                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐        │
│   │   NIAGABOT   │   │ THEFAMOUS    │   │   NIAGACRM   │        │
│   │              │   │   MARKET     │   │              │        │
│   │  AI Chatbot  │   │  E-commerce  │   │  Customer    │        │
│   │  Gateway     │   │  Dashboard   │   │  Management  │        │
│   └──────┬───────┘   └──────┬───────┘   └──────┬───────┘        │
│          │                  │                  │                 │
│   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐        │
│   │  NIAGAADS    │   │  NIAGAPAY    │   │  NIAGASTOCK  │        │
│   │              │   │              │   │              │        │
│   │  Marketing   │   │  Payment     │   │  Inventory   │        │
│   │  Analytics   │   │  Gateway     │   │  Management  │        │
│   └──────────────┘   └──────────────┘   └──────────────┘        │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                    SHARED CORE PACKAGES                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │
│  │  AI-     │  │  AUTH    │  │ DATABASE │  │    UI    │        │
│  │  ENGINE  │  │          │  │          │  │          │        │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │
└─────────────────────────────────────────────────────────────────┘
```

### 2.2 Product Descriptions

#### 2.2.1 NiagaBot (AI Gateway)

**Purpose**: AI chatbot yang handle customer inquiries via WhatsApp dan Telegram.

| Feature | Description | Priority |
|---------|-------------|----------|
| Auto-Reply | Jawab FAQ secara automatik | P0 - Critical |
| Order Taking | Terima order dari chat | P0 - Critical |
| Product Catalog | Share product info dengan gambar | P1 - High |
| Payment Links | Generate payment links | P1 - High |
| Multi-language | Support BM, English, Mandarin | P2 - Medium |
| Voice Messages | Transcribe dan reply voice notes | P3 - Low |

**Technical Specs**:

- Runtime: Node.js 20+ (pnpm workspace)
- AI Model: Gemini 2.5 Flash / Pro via OpenClaw
- Gateway: OpenClaw/Clawdbot (Port 18789)
- Channels: WhatsApp (Baileys), Telegram (grammY)
- Deployment: Docker on VPS

#### 2.2.2 TheFamousMarket (E-commerce Dashboard)

**Purpose**: Dashboard untuk manage products, orders, dan customers.

| Feature | Description | Priority |
|---------|-------------|----------|
| Product Management | CRUD products dengan gambar | P0 - Critical |
| Order Kanban | Visual order workflow | P0 - Critical |
| Customer List | View all customers | P0 - Critical |
| Analytics Dashboard | Sales charts, trends | P1 - High |
| Bulk Actions | Mass update products/orders | P1 - High |
| Export Reports | PDF/Excel export | P2 - Medium |
| Multi-store | Manage multiple stores | P3 - Low |

**Technical Specs**:

- Framework: Next.js 16 (App Router + Turbopack)
- Styling: TailwindCSS 4 + Framer Motion
- Components: shadcn/ui + Aurora Dark Design System
- State: React Query + Zustand
- Auth: JWT + RBAC (@packages/auth)

#### 2.2.3 NiagaCRM (Coming Soon)

**Purpose**: Track customer relationships dan lifetime value.

| Feature | Description | Priority |
|---------|-------------|----------|
| Customer Profiles | Full customer history | P0 - Critical |
| Lifetime Value Calc | Auto-calculate CLV | P1 - High |
| Segmentation | Group customers by behavior | P1 - High |
| Communication Log | Track all interactions | P1 - High |
| Loyalty Program | Points, tiers, rewards | P2 - Medium |

#### 2.2.4 NiagaAds (Coming Soon)

**Purpose**: AI-driven marketing dan targeting.

| Feature | Description | Priority |
|---------|-------------|----------|
| Campaign Manager | Create/manage ad campaigns | P0 - Critical |
| Audience Builder | AI-suggested audiences | P1 - High |
| A/B Testing | Test ad variations | P1 - High |
| ROI Tracking | Track ad performance | P1 - High |
| Auto-optimization | AI adjusts targeting | P2 - Medium |

---

## 3. USER PERSONAS

### 3.1 Primary Persona: Ali (SME Owner)

```
┌─────────────────────────────────────────────────────┐
│  PERSONA: ALI                                        │
├─────────────────────────────────────────────────────┤
│  Age: 35                                            │
│  Business: Online clothing store (Instagram/Shopee) │
│  Revenue: RM 15,000/month                           │
│  Team Size: 1 (solo)                                │
├─────────────────────────────────────────────────────┤
│  PAIN POINTS:                                       │
│  • Reply customer WhatsApp sampai malam             │
│  • Track order pakai Excel, selalu silap           │
│  • Tak tahu customer mana yang VIP                  │
│  • Marketing costly, tak targeted                   │
├─────────────────────────────────────────────────────┤
│  GOALS:                                             │
│  • Automate customer replies                        │
│  • Proper order management system                   │
│  • Identify profitable customers                    │
│  • Scale without hiring                             │
├─────────────────────────────────────────────────────┤
│  TECH COMFORT: Low-Medium                           │
│  Devices: Smartphone (primary), Laptop (secondary)  │
└─────────────────────────────────────────────────────┘
```

### 3.2 Secondary Persona: Sarah (Agency Owner)

```
┌─────────────────────────────────────────────────────┐
│  PERSONA: SARAH                                      │
├─────────────────────────────────────────────────────┤
│  Age: 28                                            │
│  Business: Digital marketing agency                 │
│  Clients: 15 SME clients                            │
│  Team Size: 5                                       │
├─────────────────────────────────────────────────────┤
│  PAIN POINTS:                                       │
│  • Manage multiple client accounts                  │
│  • Generate reports for each client                 │
│  • Consistent branding across clients               │
│  • Time spent on repetitive tasks                   │
├─────────────────────────────────────────────────────┤
│  GOALS:                                             │
│  • One dashboard for all clients                    │
│  • Automated reporting                              │
│  • White-label solution                             │
│  • Scalable operations                              │
├─────────────────────────────────────────────────────┤
│  TECH COMFORT: High                                 │
│  Devices: MacBook (primary), iPad (secondary)       │
└─────────────────────────────────────────────────────┘
```

### 3.3 Tertiary Persona: Ahmad (Dropshipper)

```
┌─────────────────────────────────────────────────────┐
│  PERSONA: AHMAD                                      │
├─────────────────────────────────────────────────────┤
│  Age: 22                                            │
│  Business: Dropshipping (fashion, gadgets)          │
│  Revenue: RM 5,000/month                            │
│  Team Size: 1 (solo, part-time)                     │
├─────────────────────────────────────────────────────┤
│  PAIN POINTS:                                       │
│  • Manual order forwarding to suppliers             │
│  • Price calculation errors                         │
│  • Tracking multiple orders                         │
│  • Competing with established sellers               │
├─────────────────────────────────────────────────────┤
│  GOALS:                                             │
│  • Automate supplier orders                         │
│  • Accurate pricing with margins                    │
│  • Order tracking for customers                     │
│  • Look professional (like big brands)              │
├─────────────────────────────────────────────────────┤
│  TECH COMFORT: Medium                               │
│  Devices: Smartphone only                           │
└─────────────────────────────────────────────────────┘
```

---

## 4. FUNCTIONAL REQUIREMENTS

### 4.1 NiagaBot Requirements

#### FR-BOT-001: Message Reception

| ID | FR-BOT-001 |
|----|------------|
| **Title** | Receive and process incoming messages |
| **Description** | System must receive messages from WhatsApp and Telegram, parse content, and route to AI engine |
| **Acceptance Criteria** | 1. Messages received within 1 second of send<br>2. Text, images, voice notes supported<br>3. Message logged with timestamp and sender ID |
| **Priority** | P0 - Critical |
| **Status** | ✅ Implemented |

#### FR-BOT-002: AI Response Generation

| ID | FR-BOT-002 |
|----|------------|
| **Title** | Generate contextual AI responses |
| **Description** | System must use Gemini AI to generate relevant responses based on message context and business data |
| **Acceptance Criteria** | 1. Response generated within 3 seconds<br>2. Response considers conversation history<br>3. Response follows business tone/rules |
| **Priority** | P0 - Critical |
| **Status** | ✅ Implemented |

#### FR-BOT-003: Order Creation

| ID | FR-BOT-003 |
|----|------------|
| **Title** | Create orders from chat conversations |
| **Description** | AI must identify purchase intent and create order in database |
| **Acceptance Criteria** | 1. Order created with correct items<br>2. Customer info captured<br>3. Confirmation sent to customer |
| **Priority** | P0 - Critical |
| **Status** | 🔄 In Progress |

#### FR-BOT-004: Product Catalog Query

| ID | FR-BOT-004 |
|----|------------|
| **Title** | Answer product-related questions |
| **Description** | AI must access product database to answer questions about availability, price, specs |
| **Acceptance Criteria** | 1. Accurate product info returned<br>2. Images attached when relevant<br>3. Stock status shown |
| **Priority** | P1 - High |
| **Status** | ⏳ Pending |

#### FR-BOT-005: Multi-Channel Support

| ID | FR-BOT-005 |
|----|------------|
| **Title** | Support multiple messaging platforms |
| **Description** | Same AI logic works across WhatsApp and Telegram |
| **Acceptance Criteria** | 1. Consistent responses across channels<br>2. Platform-specific features utilized<br>3. Unified conversation history |
| **Priority** | P1 - High |
| **Status** | ✅ Implemented |

#### FR-BOT-006: Allowlist/Blocklist

| ID | FR-BOT-006 |
|----|------------|
| **Title** | Control who can interact with bot |
| **Description** | Admin can whitelist/blacklist specific phone numbers |
| **Acceptance Criteria** | 1. Blocked users receive no response<br>2. Admin can manage list via config<br>3. Reason logged for blocks |
| **Priority** | P1 - High |
| **Status** | ✅ Implemented |

### 4.2 TheFamousMarket Requirements

#### FR-TFM-001: User Authentication

| ID | FR-TFM-001 |
|----|------------|
| **Title** | Secure user login and registration |
| **Description** | Users can register, login, and access their dashboard securely |
| **Acceptance Criteria** | 1. Email/password login<br>2. JWT token with 24h expiry<br>3. Password hashed with bcrypt<br>4. Refresh token rotation |
| **Priority** | P0 - Critical |
| **Status** | ✅ Implemented |

#### FR-TFM-002: Product CRUD

| ID | FR-TFM-002 |
|----|------------|
| **Title** | Create, Read, Update, Delete products |
| **Description** | Full product management with images, variants, pricing |
| **Acceptance Criteria** | 1. Add product with name, price, description, images<br>2. Edit existing products<br>3. Delete with confirmation<br>4. Support product variants (size, color) |
| **Priority** | P0 - Critical |
| **Status** | ✅ Implemented |

#### FR-TFM-003: Order Management

| ID | FR-TFM-003 |
|----|------------|
| **Title** | Manage customer orders |
| **Description** | View, update, and track orders through workflow |
| **Acceptance Criteria** | 1. View all orders with filters<br>2. Update order status<br>3. Kanban view for visual workflow<br>4. Order detail modal |
| **Priority** | P0 - Critical |
| **Status** | ✅ Implemented |

#### FR-TFM-004: Customer Directory

| ID | FR-TFM-004 |
|----|------------|
| **Title** | View and manage customers |
| **Description** | Access customer information and order history |
| **Acceptance Criteria** | 1. List all customers<br>2. Search and filter<br>3. View order history per customer<br>4. Calculate total spent |
| **Priority** | P0 - Critical |
| **Status** | ✅ Implemented |

#### FR-TFM-005: Analytics Dashboard

| ID | FR-TFM-005 |
|----|------------|
| **Title** | Business analytics and insights |
| **Description** | Charts and metrics showing business performance |
| **Acceptance Criteria** | 1. Revenue chart (daily/weekly/monthly)<br>2. Top products sold<br>3. Customer acquisition trend<br>4. Order status breakdown |
| **Priority** | P1 - High |
| **Status** | 🔄 In Progress |

#### FR-TFM-006: Responsive Design

| ID | FR-TFM-006 |
|----|------------|
| **Title** | Mobile-friendly interface |
| **Description** | Dashboard works on mobile, tablet, and desktop |
| **Acceptance Criteria** | 1. Usable on 375px width screens<br>2. Touch-friendly interactions<br>3. Collapsible sidebar on mobile |
| **Priority** | P1 - High |
| **Status** | ✅ Implemented |

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### 5.1 Performance

| ID | Requirement | Target | Measurement |
|----|-------------|--------|-------------|
| NFR-PERF-001 | Page Load Time | <2 seconds | Lighthouse |
| NFR-PERF-002 | API Response Time | <500ms | Server logs |
| NFR-PERF-003 | AI Response Time | <3 seconds | End-to-end |
| NFR-PERF-004 | Concurrent Users | 1000 | Load testing |
| NFR-PERF-005 | Uptime | 99.9% | Monitoring |

### 5.2 Security

| ID | Requirement | Implementation |
|----|-------------|----------------|
| NFR-SEC-001 | Password Hashing | bcrypt with cost factor 12 |
| NFR-SEC-002 | Token Security | JWT with RS256, 24h expiry |
| NFR-SEC-003 | Data Encryption | TLS 1.3 in transit |
| NFR-SEC-004 | Input Validation | Zod schemas on all inputs |
| NFR-SEC-005 | Rate Limiting | 100 requests/minute per IP |
| NFR-SEC-006 | CORS Policy | Whitelist specific origins |

### 5.3 Scalability

| ID | Requirement | Strategy |
|----|-------------|----------|
| NFR-SCALE-001 | Horizontal Scaling | Stateless services, Redis sessions |
| NFR-SCALE-002 | Database Scaling | Supabase with connection pooling |
| NFR-SCALE-003 | File Storage | Supabase Storage / S3 compatible |
| NFR-SCALE-004 | CDN | Vercel Edge Network |

### 5.4 Accessibility

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-A11Y-001 | WCAG Compliance | Level AA |
| NFR-A11Y-002 | Screen Reader | Full support |
| NFR-A11Y-003 | Keyboard Navigation | All features accessible |
| NFR-A11Y-004 | Color Contrast | 4.5:1 minimum |

---

## 6. USER FLOWS

### 6.1 Customer Order Flow (via NiagaBot)

```
┌─────────────────────────────────────────────────────────────────┐
│                    CUSTOMER ORDER FLOW                           │
└─────────────────────────────────────────────────────────────────┘

Customer                 NiagaBot                    System
   │                        │                           │
   │  "Hi, nak tanya       │                           │
   │   baju size M ada?"   │                           │
   │───────────────────────>│                           │
   │                        │                           │
   │                        │  Query product DB         │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  Product found: Baju XYZ  │
   │                        │  Size M: 5 in stock       │
   │                        │<──────────────────────────│
   │                        │                           │
   │  "Ada! Baju XYZ size M │                           │
   │   RM 59. Nak order?"   │                           │
   │<───────────────────────│                           │
   │                        │                           │
   │  "Nak order 2"         │                           │
   │───────────────────────>│                           │
   │                        │                           │
   │                        │  Create order:            │
   │                        │  - Item: Baju XYZ         │
   │                        │  - Qty: 2                 │
   │                        │  - Total: RM 118          │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  Order #12345 created     │
   │                        │<──────────────────────────│
   │                        │                           │
   │  "Order confirmed!     │                           │
   │   Total: RM 118        │                           │
   │   Payment link: ..."   │                           │
   │<───────────────────────│                           │
   │                        │                           │
   │  [Makes payment]       │                           │
   │                        │                           │
   │                        │  Payment webhook          │
   │                        │<──────────────────────────│
   │                        │                           │
   │  "Payment received!    │                           │
   │   Order akan dihantar  │                           │
   │   dalam 2-3 hari."     │                           │
   │<───────────────────────│                           │
   │                        │                           │
```

### 6.2 Seller Dashboard Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    SELLER DASHBOARD FLOW                         │
└─────────────────────────────────────────────────────────────────┘

Seller                   Dashboard                   System
   │                        │                           │
   │  Login                 │                           │
   │───────────────────────>│                           │
   │                        │  Verify credentials       │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  JWT token returned       │
   │                        │<──────────────────────────│
   │                        │                           │
   │  Dashboard loaded      │                           │
   │<───────────────────────│                           │
   │                        │                           │
   │  Click "Orders"        │                           │
   │───────────────────────>│                           │
   │                        │  Fetch orders             │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  Return order list        │
   │                        │<──────────────────────────│
   │                        │                           │
   │  Order list displayed  │                           │
   │  (Kanban view)         │                           │
   │<───────────────────────│                           │
   │                        │                           │
   │  Drag order to         │                           │
   │  "Shipped" column      │                           │
   │───────────────────────>│                           │
   │                        │  Update order status      │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  Status updated           │
   │                        │  Notify customer (bot)    │
   │                        │<──────────────────────────│
   │                        │                           │
   │  "Order updated"       │                           │
   │  toast notification    │                           │
   │<───────────────────────│                           │
   │                        │                           │
```

### 6.3 Product Management Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    PRODUCT MANAGEMENT FLOW                       │
└─────────────────────────────────────────────────────────────────┘

Seller                   Dashboard                   System
   │                        │                           │
   │  Click "Add Product"   │                           │
   │───────────────────────>│                           │
   │                        │                           │
   │  Product form          │                           │
   │  displayed             │                           │
   │<───────────────────────│                           │
   │                        │                           │
   │  Fill form:            │                           │
   │  - Name: "Baju ABC"    │                           │
   │  - Price: RM 59        │                           │
   │  - Desc: "Premium..."  │                           │
   │  - Upload 3 images     │                           │
   │───────────────────────>│                           │
   │                        │                           │
   │                        │  Upload images to         │
   │                        │  storage bucket           │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  Image URLs returned      │
   │                        │<──────────────────────────│
   │                        │                           │
   │                        │  Create product record    │
   │                        │  with image URLs          │
   │                        │──────────────────────────>│
   │                        │                           │
   │                        │  Product created          │
   │                        │<──────────────────────────│
   │                        │                           │
   │  "Product added!"      │                           │
   │  Redirect to list      │                           │
   │<───────────────────────│                           │
   │                        │                           │
```

---

## 7. DATA REQUIREMENTS

### 7.1 Core Entities

#### User

```
User {
  id: UUID (PK)
  email: String (unique)
  passwordHash: String
  name: String
  role: Enum [SUPER_ADMIN, ADMIN, MODERATOR, USER]
  avatar: String?
  phone: String?
  createdAt: DateTime
  updatedAt: DateTime
  lastLoginAt: DateTime?
}
```

#### Product

```
Product {
  id: UUID (PK)
  name: String
  slug: String (unique)
  description: String?
  price: Decimal
  compareAtPrice: Decimal?
  costPrice: Decimal?
  sku: String?
  barcode: String?
  stock: Int (default: 0)
  lowStockThreshold: Int (default: 5)
  category: String?
  tags: String[]
  images: String[]
  isActive: Boolean (default: true)
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### Order

```
Order {
  id: UUID (PK)
  orderNumber: String (unique, auto-generated)
  customerId: UUID (FK -> Customer)
  status: Enum [PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED]
  paymentStatus: Enum [PENDING, PAID, REFUNDED]
  paymentMethod: String?
  subtotal: Decimal
  discount: Decimal (default: 0)
  shipping: Decimal (default: 0)
  tax: Decimal (default: 0)
  total: Decimal
  notes: String?
  shippingAddress: JSON
  trackingNumber: String?
  source: Enum [WHATSAPP, TELEGRAM, WEB, MANUAL]
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### OrderItem

```
OrderItem {
  id: UUID (PK)
  orderId: UUID (FK -> Order)
  productId: UUID (FK -> Product)
  name: String (snapshot)
  price: Decimal (snapshot)
  quantity: Int
  total: Decimal
}
```

#### Customer

```
Customer {
  id: UUID (PK)
  name: String
  email: String?
  phone: String
  address: String?
  city: String?
  state: String?
  postcode: String?
  country: String (default: "Malaysia")
  notes: String?
  tags: String[]
  totalOrders: Int (computed)
  totalSpent: Decimal (computed)
  lastOrderAt: DateTime?
  source: Enum [WHATSAPP, TELEGRAM, WEB, MANUAL]
  createdAt: DateTime
  updatedAt: DateTime
}
```

#### Conversation

```
Conversation {
  id: UUID (PK)
  customerId: UUID (FK -> Customer)
  channel: Enum [WHATSAPP, TELEGRAM]
  channelUserId: String
  lastMessageAt: DateTime
  isActive: Boolean
  createdAt: DateTime
}
```

#### Message

```
Message {
  id: UUID (PK)
  conversationId: UUID (FK -> Conversation)
  direction: Enum [INBOUND, OUTBOUND]
  content: String
  contentType: Enum [TEXT, IMAGE, AUDIO, VIDEO, DOCUMENT]
  mediaUrl: String?
  isRead: Boolean (default: false)
  metadata: JSON?
  createdAt: DateTime
}
```

### 7.2 Entity Relationships

```
┌─────────────────────────────────────────────────────────────────┐
│                    ENTITY RELATIONSHIP DIAGRAM                   │
└─────────────────────────────────────────────────────────────────┘

    ┌──────────┐          ┌──────────┐
    │   User   │          │ Product  │
    └────┬─────┘          └────┬─────┘
         │                     │
         │ manages             │ contains
         ▼                     ▼
    ┌──────────┐          ┌──────────┐
    │  Store   │◄─────────│OrderItem │
    └────┬─────┘          └────┬─────┘
         │                     │
         │ receives            │ belongs_to
         ▼                     ▼
    ┌──────────┐          ┌──────────┐
    │  Order   │◄─────────│ Customer │
    └────┬─────┘          └────┬─────┘
         │                     │
         │ triggers            │ has_many
         ▼                     ▼
    ┌────────────┐       ┌──────────────┐
    │Notification│       │ Conversation │
    └────────────┘       └──────┬───────┘
                               │
                               │ contains
                               ▼
                         ┌──────────┐
                         │ Message  │
                         └──────────┘
```

---

## 8. API SPECIFICATIONS

### 8.1 Authentication APIs

#### POST /api/auth/register

```
Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "name": "John Doe"
}

Response (201):
{
  "success": true,
  "data": {
    "user": { "id": "...", "email": "...", "name": "..." },
    "tokens": {
      "accessToken": "eyJ...",
      "refreshToken": "eyJ..."
    }
  }
}

Errors:
- 400: Validation error
- 409: Email already exists
```

#### POST /api/auth/login

```
Request:
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response (200):
{
  "success": true,
  "data": {
    "user": { "id": "...", "email": "...", "name": "...", "role": "..." },
    "tokens": {
      "accessToken": "eyJ...",
      "refreshToken": "eyJ..."
    }
  }
}

Errors:
- 401: Invalid credentials
- 429: Too many attempts
```

### 8.2 Product APIs

#### GET /api/products

```
Query Params:
- page: number (default: 1)
- limit: number (default: 20, max: 100)
- search: string (optional)
- category: string (optional)
- isActive: boolean (optional)
- sortBy: string (default: "createdAt")
- sortOrder: "asc" | "desc" (default: "desc")

Response (200):
{
  "success": true,
  "data": {
    "products": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```

#### POST /api/products

```
Request:
{
  "name": "Premium T-Shirt",
  "description": "High quality cotton t-shirt",
  "price": 59.90,
  "stock": 100,
  "category": "Apparel",
  "images": ["https://...", "https://..."]
}

Response (201):
{
  "success": true,
  "data": {
    "product": { ... }
  }
}

Errors:
- 400: Validation error
- 401: Unauthorized
```

### 8.3 Order APIs

#### GET /api/orders

```
Query Params:
- page: number
- limit: number
- status: string (optional)
- customerId: string (optional)
- dateFrom: ISO date (optional)
- dateTo: ISO date (optional)

Response (200):
{
  "success": true,
  "data": {
    "orders": [...],
    "pagination": { ... }
  }
}
```

#### PATCH /api/orders/:id/status

```
Request:
{
  "status": "SHIPPED",
  "trackingNumber": "EMS123456789"
}

Response (200):
{
  "success": true,
  "data": {
    "order": { ... }
  }
}
```

---

## 9. INTEGRATION SPECIFICATIONS

### 9.1 AI Engine Integration

```
┌─────────────────────────────────────────────────────────────────┐
│                    AI ENGINE FLOW                                │
└─────────────────────────────────────────────────────────────────┘

    ┌──────────┐        ┌──────────────┐        ┌──────────────┐
    │ NiagaBot │───────>│  AI Engine   │───────>│   Gemini     │
    │          │        │  (Package)   │        │   API        │
    └──────────┘        └──────────────┘        └──────────────┘
         │                     │                       │
         │                     │                       │
         │                     ▼                       │
         │              ┌──────────────┐              │
         │              │   Context    │              │
         │              │   Builder    │              │
         │              │              │              │
         │              │ - Chat history              │
         │              │ - Product data              │
         │              │ - Business rules            │
         │              └──────────────┘              │
         │                     │                       │
         │                     ▼                       │
         │              ┌──────────────┐              │
         │              │   Response   │<─────────────┘
         │              │   Parser     │
         │              └──────────────┘
         │                     │
         ▼                     │
    ┌──────────┐              │
    │ Customer │<─────────────┘
    │          │
    └──────────┘
```

**Context Building Rules**:

1. Last 10 messages included for context
2. Relevant product data fetched on-demand
3. Business rules injected via system prompt
4. Customer profile included if available

### 9.2 Payment Gateway Integration

**Supported Gateways**:

- Stripe (Primary)
- ToyyibPay (Malaysian FPX)
- Billplz (Alternative)

**Webhook Events**:

```
payment.success -> Update order status to PAID
payment.failed  -> Log failure, notify admin
refund.created  -> Update order status, adjust inventory
```

### 9.3 Notification Integration

**Channels**:

- WhatsApp (via NiagaBot)
- Telegram (via NiagaBot)
- Email (Resend/SendGrid)
- Push Notifications (Future)

**Trigger Events**:

```
order.created    -> Confirm to customer
order.shipped    -> Notify with tracking
payment.received -> Receipt to customer
low_stock        -> Alert to seller
```

---

## 10. TESTING REQUIREMENTS

### 10.1 Unit Testing

| Package | Framework | Coverage Target |
|---------|-----------|-----------------|
| @packages/utils | Vitest | 90% |
| @packages/auth | Vitest | 90% |
| @packages/ai-engine | Vitest | 80% |
| @packages/database | Vitest | 70% |

### 10.2 Integration Testing

| Area | Test Cases |
|------|------------|
| Auth Flow | Register, login, refresh token, logout |
| Order Flow | Create, update status, cancel |
| Product Flow | CRUD with images |
| AI Response | Context building, response parsing |

### 10.3 E2E Testing

| Flow | Tool | Priority |
|------|------|----------|
| Complete order journey | Playwright | P0 |
| Dashboard CRUD operations | Playwright | P0 |
| Mobile responsive tests | Playwright | P1 |
| Multi-language support | Playwright | P2 |

---

## 11. LAUNCH CHECKLIST

### 11.1 Pre-Launch (Alpha)

- [ ] Core authentication working
- [ ] Basic product CRUD
- [ ] Order management MVP
- [ ] NiagaBot basic responses
- [ ] Unit tests passing (80%+)

### 11.2 Beta Launch

- [ ] Full AI conversation flow
- [ ] Payment integration
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Mobile responsive
- [ ] Performance optimization

### 11.3 Production Launch

- [ ] Security audit complete
- [ ] Load testing passed
- [ ] Monitoring setup (Sentry, logs)
- [ ] Backup strategy implemented
- [ ] Documentation complete
- [ ] Customer support channel ready

---

## 12. APPENDIX

### 12.1 Glossary

| Term | Definition |
|------|------------|
| **NiagaBot** | AI chatbot gateway handling WhatsApp/Telegram |
| **TheFamousMarket** | E-commerce dashboard application |
| **Consortium** | The unified monorepo ecosystem |
| **O-Authorize** | AI routing gateway (OpenClaw) |
| **MCP** | Model Context Protocol for AI tools |

### 12.2 References

- [Consortium Master SOP](./CONSORTIUM_MASTER_SOP.md)
- [Architecture Document](./ARCHITECTURE.md)
- [ERP System Flows](./ERP.md)
- [Project Overview](./PROJECT_OVERVIEW.md)

---

> **Document Control**  
> Version 2.0.0 | Created: 2026-02-04 | Author: AI Architect
