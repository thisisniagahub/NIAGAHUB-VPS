# 🏭 NIAGAHUB ERP SYSTEM DOCUMENTATION

> **Document Version**: 2.0.0  
> **Last Updated**: 2026-02-04  
> **Status**: Active Development  
> **Aligned With**: [README.md](./README.md) | [PRD.md](./PRD.md)  
> **Future Integration**: [StartupOS 17-Module ERP](./LABS_INDEX.md#startupos---integrated-operating-system)

---

## 1. ERP OVERVIEW

### 1.1 What is NiagaHub ERP?

NiagaHub ERP adalah **integrated business management system** yang menggabungkan semua operasi bisnes dalam satu platform:

```
┌─────────────────────────────────────────────────────────────────┐
│                    NIAGAHUB ERP MODULES                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                    SALES MODULE                          │   │
│   │  Orders • Invoices • Quotations • Returns               │   │
│   └─────────────────────────────────────────────────────────┘   │
│                              │                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                  INVENTORY MODULE                        │   │
│   │  Products • Stock • Warehouses • Transfers              │   │
│   └─────────────────────────────────────────────────────────┘   │
│                              │                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                    CRM MODULE                            │   │
│   │  Customers • Leads • Segments • Campaigns               │   │
│   └─────────────────────────────────────────────────────────┘   │
│                              │                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                  FINANCE MODULE                          │   │
│   │  Payments • Expenses • Reports • Tax                    │   │
│   └─────────────────────────────────────────────────────────┘   │
│                              │                                   │
│   ┌─────────────────────────────────────────────────────────┐   │
│   │                    HR MODULE                             │   │
│   │  Staff • Roles • Permissions • Activity Logs            │   │
│   └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. MODULE SPECIFICATIONS

### 2.1 SALES MODULE

#### 2.1.1 Order Management

**Order Lifecycle**:

```
┌─────────┐    ┌───────────┐    ┌────────────┐    ┌─────────┐    ┌───────────┐
│ PENDING │───>│ CONFIRMED │───>│ PROCESSING │───>│ SHIPPED │───>│ DELIVERED │
└─────────┘    └───────────┘    └────────────┘    └─────────┘    └───────────┘
     │              │                  │               │               │
     │              │                  │               │               │
     ▼              ▼                  ▼               ▼               ▼
┌─────────┐    ┌───────────┐    ┌────────────┐    ┌─────────┐    ┌───────────┐
│CANCELLED│    │ CANCELLED │    │  CANCELLED │    │ RETURNED│    │  RETURN   │
└─────────┘    └───────────┘    └────────────┘    └─────────┘    │ REQUESTED │
                                                                  └───────────┘
```

**Order Status Definitions**:

| Status | Definition | Trigger | Actions |
|--------|------------|---------|---------|
| PENDING | Order baru diterima | Auto dari bot/web | Notify seller |
| CONFIRMED | Seller sahkan order | Manual/Auto | Update stock (reserve) |
| PROCESSING | Sedang prepare | Manual | Generate packing slip |
| SHIPPED | Dah hantar | Manual + tracking | Notify customer, release stock |
| DELIVERED | Customer terima | Manual/Auto | Close order, request review |
| CANCELLED | Dibatalkan | Manual | Restore stock, refund if paid |
| RETURNED | Customer return | Manual approval | Receive stock, process refund |

**Order Data Fields**:

```
Order
├── Basic Info
│   ├── orderNumber: String (auto: ORD-YYYYMMDD-XXXX)
│   ├── status: Enum
│   ├── paymentStatus: Enum [PENDING, PAID, PARTIAL, REFUNDED]
│   ├── source: Enum [WHATSAPP, TELEGRAM, WEB, MANUAL, SHOPEE, LAZADA]
│   └── createdAt: DateTime
│
├── Customer Info
│   ├── customerId: UUID
│   ├── customerName: String (snapshot)
│   ├── customerPhone: String (snapshot)
│   └── customerEmail: String? (snapshot)
│
├── Shipping Info
│   ├── shippingAddress: JSON
│   │   ├── line1: String
│   │   ├── line2: String?
│   │   ├── city: String
│   │   ├── state: String
│   │   ├── postcode: String
│   │   └── country: String
│   ├── shippingMethod: String
│   ├── shippingCost: Decimal
│   └── trackingNumber: String?
│
├── Items
│   └── OrderItem[]
│       ├── productId: UUID
│       ├── productName: String (snapshot)
│       ├── productSku: String (snapshot)
│       ├── quantity: Int
│       ├── unitPrice: Decimal
│       ├── discount: Decimal
│       └── totalPrice: Decimal
│
├── Financials
│   ├── subtotal: Decimal
│   ├── discountTotal: Decimal
│   ├── shippingTotal: Decimal
│   ├── taxTotal: Decimal
│   └── grandTotal: Decimal
│
└── Metadata
    ├── notes: String?
    ├── internalNotes: String?
    ├── tags: String[]
    ├── updatedAt: DateTime
    └── updatedBy: UUID
```

#### 2.1.2 Invoice Management

**Invoice Workflow**:

```
Order [CONFIRMED] ──> Generate Invoice ──> Send to Customer
                            │
                            ▼
                      Payment Received
                            │
                            ▼
                      Mark as PAID
                            │
                            ▼
                      Generate Receipt
```

**Invoice Fields**:

```
Invoice
├── invoiceNumber: String (auto: INV-YYYYMMDD-XXXX)
├── orderId: UUID (FK)
├── customerId: UUID (FK)
├── issueDate: DateTime
├── dueDate: DateTime
├── status: Enum [DRAFT, SENT, PAID, OVERDUE, CANCELLED]
├── items: InvoiceItem[]
├── subtotal: Decimal
├── tax: Decimal
├── total: Decimal
├── paidAmount: Decimal
├── paidAt: DateTime?
└── paymentMethod: String?
```

#### 2.1.3 Quotation Management

**Quotation Workflow**:

```
Customer Inquiry ──> Create Quotation ──> Send to Customer
                                               │
                          ┌────────────────────┼────────────────────┐
                          ▼                    ▼                    ▼
                     ACCEPTED              REJECTED             EXPIRED
                          │
                          ▼
                   Convert to Order
```

---

### 2.2 INVENTORY MODULE

#### 2.2.1 Product Management

**Product Hierarchy**:

```
Category
└── Subcategory
    └── Product
        └── Variant (Size, Color, etc.)
            └── SKU (Stock Keeping Unit)
```

**Product Fields**:

```
Product
├── Basic Info
│   ├── id: UUID
│   ├── name: String
│   ├── slug: String (URL-friendly)
│   ├── description: String (HTML)
│   ├── shortDescription: String
│   └── brand: String?
│
├── Categorization
│   ├── category: String
│   ├── subcategory: String?
│   ├── tags: String[]
│   └── collections: String[]
│
├── Pricing
│   ├── price: Decimal (selling price)
│   ├── compareAtPrice: Decimal? (original price)
│   ├── costPrice: Decimal (purchase price)
│   └── margin: Decimal (computed)
│
├── Inventory
│   ├── sku: String
│   ├── barcode: String?
│   ├── stock: Int
│   ├── reservedStock: Int
│   ├── availableStock: Int (computed)
│   ├── lowStockThreshold: Int
│   ├── trackInventory: Boolean
│   └── allowBackorder: Boolean
│
├── Variants
│   └── ProductVariant[]
│       ├── id: UUID
│       ├── name: String (e.g., "Red / XL")
│       ├── sku: String
│       ├── price: Decimal
│       ├── stock: Int
│       ├── options: JSON
│       │   ├── color: "Red"
│       │   └── size: "XL"
│       └── image: String?
│
├── Media
│   ├── images: String[]
│   ├── thumbnail: String
│   └── videos: String[]
│
├── SEO
│   ├── metaTitle: String?
│   ├── metaDescription: String?
│   └── metaKeywords: String[]
│
└── Status
    ├── isActive: Boolean
    ├── isVisible: Boolean
    ├── isFeatured: Boolean
    ├── createdAt: DateTime
    └── updatedAt: DateTime
```

#### 2.2.2 Stock Management

**Stock Movement Types**:

```
┌─────────────────────────────────────────────────────────────────┐
│                    STOCK MOVEMENTS                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   INBOUND                          OUTBOUND                      │
│   ────────                         ────────                      │
│   • Purchase Order                 • Sales Order                 │
│   • Stock Adjustment (+)           • Stock Adjustment (-)        │
│   • Return from Customer           • Return to Supplier          │
│   • Transfer In                    • Transfer Out                │
│   • Production Output              • Production Input            │
│                                                                  │
│                    INTERNAL                                      │
│                    ────────                                      │
│                    • Reserve (Order Pending)                     │
│                    • Release (Order Cancelled)                   │
│                    • Warehouse Transfer                          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

**Stock Ledger Entry**:

```
StockMovement
├── id: UUID
├── productId: UUID
├── variantId: UUID?
├── type: Enum [PURCHASE, SALE, ADJUSTMENT, TRANSFER, RETURN]
├── direction: Enum [IN, OUT]
├── quantity: Int
├── previousStock: Int
├── newStock: Int
├── referenceType: String (order, purchase, adjustment)
├── referenceId: UUID
├── notes: String?
├── createdBy: UUID
└── createdAt: DateTime
```

#### 2.2.3 Low Stock Alerts

**Alert Configuration**:

```
Product A: threshold = 10
  └── Current stock: 8
      └── ALERT: Low stock warning triggered
          └── Actions:
              ├── Dashboard notification
              ├── Email to admin
              ├── Telegram alert (via NiagaBot)
              └── Auto-create purchase suggestion
```

---

### 2.3 CRM MODULE

#### 2.3.1 Customer Management

**Customer Lifecycle**:

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│   LEAD   │───>│ PROSPECT │───>│ CUSTOMER │───>│  REPEAT  │───>│   VIP    │
└──────────┘    └──────────┘    └──────────┘    └──────────┘    └──────────┘
     │                                                │               │
     │                                                │               │
     └────────────────> CHURNED <─────────────────────┴───────────────┘
```

**Customer Segmentation Rules**:

| Segment | Criteria | Actions |
|---------|----------|---------|
| New | First order < 30 days | Welcome email, first-purchase discount |
| Active | Order in last 60 days | Regular promotions |
| At Risk | No order 60-90 days | Win-back campaign |
| Churned | No order > 90 days | Aggressive re-engagement |
| VIP | Total spent > RM 1000 OR Orders > 10 | Priority support, exclusive offers |

**Customer Data Fields**:

```
Customer
├── Identity
│   ├── id: UUID
│   ├── name: String
│   ├── email: String?
│   ├── phone: String
│   └── avatar: String?
│
├── Address
│   ├── defaultAddress: Address
│   └── addresses: Address[]
│
├── Communication
│   ├── preferredChannel: Enum [WHATSAPP, TELEGRAM, EMAIL, SMS]
│   ├── whatsappId: String?
│   ├── telegramId: String?
│   └── marketingConsent: Boolean
│
├── Analytics
│   ├── totalOrders: Int
│   ├── totalSpent: Decimal
│   ├── averageOrderValue: Decimal
│   ├── firstOrderAt: DateTime
│   ├── lastOrderAt: DateTime
│   ├── lifetimeValue: Decimal (CLV)
│   └── segment: Enum
│
├── Tags
│   ├── tags: String[]
│   └── notes: String?
│
└── Metadata
    ├── source: Enum [WHATSAPP, TELEGRAM, WEB, IMPORT]
    ├── createdAt: DateTime
    └── updatedAt: DateTime
```

#### 2.3.2 Customer Lifetime Value (CLV)

**CLV Calculation Formula**:

```
CLV = (Average Order Value) × (Purchase Frequency) × (Customer Lifespan)

Where:
- Average Order Value = Total Revenue / Total Orders
- Purchase Frequency = Total Orders / Active Months
- Customer Lifespan = Average months before churn
```

**CLV Tiers**:

| Tier | CLV Range | % of Customers | Strategy |
|------|-----------|----------------|----------|
| Platinum | > RM 5000 | 5% | VIP treatment, dedicated support |
| Gold | RM 2000-5000 | 15% | Early access, loyalty rewards |
| Silver | RM 500-2000 | 30% | Regular engagement |
| Bronze | < RM 500 | 50% | Nurture to upgrade |

#### 2.3.3 Communication History

**Interaction Log**:

```
Interaction
├── id: UUID
├── customerId: UUID
├── type: Enum [MESSAGE, CALL, EMAIL, ORDER, NOTE]
├── channel: Enum [WHATSAPP, TELEGRAM, EMAIL, PHONE, WEB]
├── direction: Enum [INBOUND, OUTBOUND]
├── content: String
├── attachments: String[]
├── sentiment: Enum [POSITIVE, NEUTRAL, NEGATIVE]?
├── createdBy: UUID (system or staff)
└── createdAt: DateTime
```

---

### 2.4 FINANCE MODULE

#### 2.4.1 Payment Processing

**Payment Flow**:

```
Order Created
     │
     ▼
Generate Payment Link
     │
     ├───────────────────────────────────────────┐
     ▼                                           ▼
[Online Payment]                          [Manual Payment]
     │                                           │
     ▼                                           ▼
Payment Gateway                           Bank Transfer
(Stripe/ToyyibPay)                        (Manual Verify)
     │                                           │
     ▼                                           ▼
Webhook Received                          Staff Confirms
     │                                           │
     └───────────────────────────────────────────┘
                         │
                         ▼
                  Update Order Status
                         │
                         ▼
                  Create Payment Record
                         │
                         ▼
                  Generate Receipt
                         │
                         ▼
                  Notify Customer
```

**Payment Record**:

```
Payment
├── id: UUID
├── orderId: UUID
├── invoiceId: UUID?
├── amount: Decimal
├── currency: String (default: MYR)
├── method: Enum [FPX, CARD, EWALLET, BANK_TRANSFER, CASH, COD]
├── gateway: String? (stripe, toyyibpay, billplz)
├── gatewayTransactionId: String?
├── status: Enum [PENDING, COMPLETED, FAILED, REFUNDED]
├── paidAt: DateTime?
├── refundedAt: DateTime?
├── refundAmount: Decimal?
├── metadata: JSON?
└── createdAt: DateTime
```

#### 2.4.2 Expense Tracking

**Expense Categories**:

```
Expenses
├── Cost of Goods Sold (COGS)
│   ├── Product purchases
│   ├── Shipping to warehouse
│   └── Packaging materials
│
├── Operating Expenses
│   ├── Platform fees (Shopee, Lazada)
│   ├── Payment gateway fees
│   ├── Shipping charges
│   └── Marketing/Ads
│
├── Overhead
│   ├── Software subscriptions
│   ├── Staff salaries
│   └── Office/Warehouse rent
│
└── One-time
    ├── Equipment
    └── Setup costs
```

#### 2.4.3 Financial Reports

**Available Reports**:

| Report | Description | Frequency |
|--------|-------------|-----------|
| Sales Summary | Total sales, orders, AOV | Daily/Weekly/Monthly |
| Revenue by Product | Top sellers, margins | Weekly |
| Revenue by Channel | WhatsApp vs Web vs Shopee | Weekly |
| Profit & Loss | Revenue - Expenses | Monthly |
| Cash Flow | Money in vs out | Monthly |
| Tax Report | SST if applicable | Quarterly |

---

### 2.5 HR MODULE (Staff Management)

#### 2.5.1 Role-Based Access Control (RBAC)

**Role Hierarchy**:

```
SUPER_ADMIN (Full access)
     │
     ▼
ADMIN (All except system settings)
     │
     ▼
MANAGER (Read all, write own department)
     │
     ▼
MODERATOR (Handle orders, customer service)
     │
     ▼
USER (View only, limited actions)
```

**Permission Matrix**:

| Resource | Super Admin | Admin | Manager | Moderator | User |
|----------|-------------|-------|---------|-----------|------|
| Products | CRUD | CRUD | CRUD | Read | Read |
| Orders | CRUD | CRUD | CRUD | Update | Read |
| Customers | CRUD | CRUD | Read | Read | - |
| Finance | CRUD | CRUD | Read | - | - |
| Staff | CRUD | Read | - | - | - |
| Settings | CRUD | Read | - | - | - |
| Reports | All | All | Limited | - | - |
| AI Settings | CRUD | Read | - | - | - |

#### 2.5.2 Activity Logging

**Audit Trail**:

```
ActivityLog
├── id: UUID
├── userId: UUID
├── action: String (CREATE, UPDATE, DELETE, VIEW, LOGIN, LOGOUT)
├── resource: String (product, order, customer, etc.)
├── resourceId: UUID?
├── changes: JSON? (before/after for updates)
├── ipAddress: String
├── userAgent: String
├── timestamp: DateTime
└── metadata: JSON?
```

---

## 3. INTEGRATION FLOWS

### 3.1 Order-to-Cash Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         ORDER-TO-CASH FLOW                                   │
└─────────────────────────────────────────────────────────────────────────────┘

Step 1: CUSTOMER INQUIRY
────────────────────────
Customer ──[WhatsApp]──> NiagaBot ──> AI processes query
                                           │
                                           ▼
                                    Query product DB
                                           │
                                           ▼
                               ┌───────────────────────┐
                               │  "Baju ABC size M     │
                               │   Price: RM 59        │
                               │   Stock: 15 available"│
                               └───────────────────────┘

Step 2: ORDER CREATION
──────────────────────
Customer: "Nak order 2"
       │
       ▼
NiagaBot ──> Create Order
              │
              ├── Reserve stock (2 units)
              ├── Generate payment link
              └── Send confirmation
       │
       ▼
Customer receives:
┌─────────────────────────────────┐
│ Order #ORD-20260204-0001        │
│ Item: Baju ABC x 2              │
│ Total: RM 118                   │
│ Pay here: https://pay.link/xyz  │
└─────────────────────────────────┘

Step 3: PAYMENT
───────────────
Customer clicks payment link
       │
       ▼
Payment Gateway (Stripe/ToyyibPay)
       │
       ▼
Payment successful
       │
       ├── Webhook to NiagaHub
       ▼
┌─────────────────────────────────┐
│ System Actions:                 │
│ • Update order: PAID            │
│ • Create payment record         │
│ • Generate invoice              │
│ • Notify seller (dashboard)     │
│ • Notify seller (Telegram)      │
│ • Confirm to customer           │
└─────────────────────────────────┘

Step 4: FULFILLMENT
───────────────────
Seller sees order in Dashboard
       │
       ▼
Seller updates status: PROCESSING
       │
       ├── Print packing slip
       ├── Prepare shipment
       ▼
Seller updates status: SHIPPED
       │
       ├── Enter tracking number
       ├── Deduct stock permanently
       ├── Auto-notify customer
       ▼
Customer receives:
┌─────────────────────────────────┐
│ "Your order has been shipped!   │
│  Tracking: EMS123456789         │
│  Track: https://track.link/..."│
└─────────────────────────────────┘

Step 5: DELIVERY
────────────────
Courier delivers
       │
       ▼
Seller marks: DELIVERED
       │
       ├── Order completed
       ├── Update customer stats
       ├── Request review (after 3 days)
       └── Order archived

Step 6: POST-DELIVERY
─────────────────────
3 days after delivery:
       │
       ▼
Auto-message: "How was your order? Rate us!"
       │
       ▼
Customer feedback ──> Update product ratings
                 ──> Identify promoters/detractors
```

### 3.2 Inventory Sync Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INVENTORY SYNC FLOW                                  │
└─────────────────────────────────────────────────────────────────────────────┘

Multiple Sales Channels:
                    ┌──────────────┐
                    │   NiagaHub   │
                    │   Master DB  │
                    └──────┬───────┘
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
    ┌──────────┐     ┌──────────┐     ┌──────────┐
    │ WhatsApp │     │   Web    │     │  Shopee  │
    │ (NiagaBot│     │Dashboard │     │  (Future)│
    └──────────┘     └──────────┘     └──────────┘

Stock Update Propagation:
─────────────────────────

1. Order placed on WhatsApp
   │
   ▼
2. Reserve stock in Master DB
   │
   ▼
3. Sync to all channels:
   ├── Web: Stock shown (Available - Reserved)
   └── Shopee: API update stock

4. Order paid & shipped
   │
   ▼
5. Deduct stock permanently
   │
   ▼
6. Sync to all channels

Low Stock Alert:
────────────────
Stock drops below threshold
   │
   ▼
┌─────────────────────────────────┐
│ Alert sent to:                  │
│ • Dashboard notification        │
│ • Telegram (seller)             │
│ • Email (if configured)         │
│ • Auto-pause listing (optional) │
└─────────────────────────────────┘
```

### 3.3 Customer Feedback Loop

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      CUSTOMER FEEDBACK LOOP                                  │
└─────────────────────────────────────────────────────────────────────────────┘

                    ┌──────────────────────────┐
                    │     Customer Journey     │
                    └────────────┬─────────────┘
                                 │
    ┌────────────────────────────┼────────────────────────────┐
    ▼                            ▼                            ▼
Inquiry                      Purchase                    Feedback
    │                            │                            │
    ▼                            ▼                            ▼
AI Response              Order Experience              Rating/Review
    │                            │                            │
    ▼                            ▼                            ▼
┌────────┐               ┌────────────────┐          ┌────────────────┐
│Quality │               │ Delivery Time  │          │ NPS Score      │
│Check   │               │ & Accuracy     │          │ Collection     │
└───┬────┘               └───────┬────────┘          └───────┬────────┘
    │                            │                            │
    └────────────────────────────┼────────────────────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │    Analytics & Insights  │
                    │                          │
                    │  • Response time trend   │
                    │  • Satisfaction score    │
                    │  • Common complaints     │
                    │  • Popular products      │
                    │  • Repeat purchase rate  │
                    └────────────┬─────────────┘
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │    Improvement Actions   │
                    │                          │
                    │  • Train AI responses    │
                    │  • Adjust pricing        │
                    │  • Improve delivery      │
                    │  • Update FAQs           │
                    └──────────────────────────┘
```

---

## 4. SYSTEM INTEGRATIONS

### 4.1 Integration Map

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INTEGRATION ECOSYSTEM                                │
└─────────────────────────────────────────────────────────────────────────────┘

                              NiagaHub Core
                                   │
        ┌──────────────────────────┼──────────────────────────┐
        │                          │                          │
   MESSAGING                   PAYMENTS                  PLATFORMS
        │                          │                          │
   ┌────┴────┐              ┌──────┴──────┐            ┌──────┴──────┐
   │WhatsApp │              │   Stripe    │            │   Shopee    │
   │(Baileys)│              │ ToyyibPay   │            │   Lazada    │
   │Telegram │              │  Billplz    │            │  TikTok Shop│
   └─────────┘              └─────────────┘            └─────────────┘
        │                          │                          │
        │                          │                          │
   ┌────┴────┐              ┌──────┴──────┐            ┌──────┴──────┐
   │  EMAIL  │              │  LOGISTICS  │            │  ANALYTICS  │
   │ Resend  │              │  J&T API    │            │   Mixpanel  │
   │SendGrid │              │  DHL API    │            │   GA4       │
   └─────────┘              │  Pos Laju   │            │   Sentry    │
                            └─────────────┘            └─────────────┘
        │                          │                          │
        │                          │                          │
   ┌────┴────┐              ┌──────┴──────┐            ┌──────┴──────┐
   │   AI    │              │   STORAGE   │            │  MARKETING  │
   │ Gemini  │              │  Supabase   │            │ Meta Pixel  │
   │OpenRouter│             │  S3/R2      │            │ Google Ads  │
   │Firecrawl│              │  Cloudflare │            │  TikTok Ads │
   └─────────┘              └─────────────┘            └─────────────┘
```

### 4.2 Integration Status

| Integration | Status | Priority | Notes |
|-------------|--------|----------|-------|
| WhatsApp (Baileys) | ✅ Live | P0 | Primary channel |
| Telegram Bot | ✅ Live | P0 | Secondary channel |
| Gemini AI | ✅ Live | P0 | Core AI engine |
| Stripe | 🔄 In Progress | P0 | International payments |
| ToyyibPay | 🔄 In Progress | P0 | FPX Malaysia |
| Supabase | ✅ Live | P0 | Database & Storage |
| Resend | ⏳ Pending | P1 | Email notifications |
| J&T API | ⏳ Pending | P1 | Auto-tracking |
| Shopee | 🚀 Planned | P2 | Multi-channel |
| Meta Pixel | ⏳ Pending | P2 | Marketing tracking |

---

## 5. DATA ARCHITECTURE

### 5.1 Database Schema Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DATABASE SCHEMA                                      │
└─────────────────────────────────────────────────────────────────────────────┘

AUTHENTICATION                 CATALOG                    SALES
─────────────                  ───────                    ─────
┌──────────┐                ┌──────────┐              ┌──────────┐
│   User   │                │ Product  │              │  Order   │
│──────────│                │──────────│              │──────────│
│ id       │                │ id       │              │ id       │
│ email    │                │ name     │◄─────────────│ items[]  │
│ password │                │ price    │              │ customerId◄─┐
│ role     │                │ stock    │              │ status   │  │
└──────────┘                │ variants │              │ total    │  │
                            └──────────┘              └──────────┘  │
                                  │                                  │
                                  ▼                                  │
                            ┌──────────┐              ┌──────────┐  │
                            │ Category │              │ Customer │──┘
                            │──────────│              │──────────│
                            │ id       │              │ id       │
                            │ name     │              │ name     │
                            │ parent   │              │ phone    │
                            └──────────┘              │ clv      │
                                                      └──────────┘
                                                           │
CRM                            FINANCE                     │
───                            ───────                     │
┌──────────┐                ┌──────────┐              ┌────┴─────┐
│Interaction│               │ Payment  │              │Conversation│
│──────────│                │──────────│              │──────────│
│ customerId│               │ orderId  │              │ customerId│
│ type     │                │ amount   │              │ channel  │
│ content  │                │ method   │              │ messages │
│ channel  │                │ status   │              └──────────┘
└──────────┘                └──────────┘

INVENTORY                      AUDIT                    SETTINGS
─────────                      ─────                    ────────
┌──────────┐                ┌──────────┐              ┌──────────┐
│StockMove │                │ActivityLog│             │ AISetting│
│──────────│                │──────────│              │──────────│
│ productId│                │ userId   │              │ model    │
│ type     │                │ action   │              │ prompt   │
│ quantity │                │ resource │              │ rules    │
│ reference│                │ changes  │              │ config   │
└──────────┘                └──────────┘              └──────────┘
```

### 5.2 Data Flow

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         DATA FLOW ARCHITECTURE                               │
└─────────────────────────────────────────────────────────────────────────────┘

                         ┌─────────────────────────────┐
                         │       Data Sources          │
                         │  WhatsApp │ Web │ API │ CSV │
                         └─────────────┬───────────────┘
                                       │
                                       ▼
                         ┌─────────────────────────────┐
                         │       Ingestion Layer       │
                         │   Validation │ Transform    │
                         └─────────────┬───────────────┘
                                       │
                                       ▼
                         ┌─────────────────────────────┐
                         │     PostgreSQL (Supabase)   │
                         │   Primary Database          │
                         └─────────────┬───────────────┘
                                       │
              ┌────────────────────────┼────────────────────────┐
              ▼                        ▼                        ▼
       ┌────────────┐          ┌────────────┐          ┌────────────┐
       │   Cache    │          │   Search   │          │ Analytics  │
       │   Redis    │          │ (Future)   │          │  Supabase  │
       └────────────┘          └────────────┘          │  Dashboard │
                                                       └────────────┘
```

---

## 6. APPENDIX

### 6.1 Status Codes Reference

| Code | Meaning |
|------|---------|
| ORD-PENDING | Order awaiting confirmation |
| ORD-CONFIRMED | Order confirmed by seller |
| ORD-PROCESSING | Order being prepared |
| ORD-SHIPPED | Order handed to courier |
| ORD-DELIVERED | Order received by customer |
| ORD-CANCELLED | Order cancelled |
| PAY-PENDING | Awaiting payment |
| PAY-PAID | Payment completed |
| PAY-REFUNDED | Money returned |
| STOCK-LOW | Below threshold |
| STOCK-OUT | Zero stock |

### 6.2 Document References

- [PRD.md](./PRD.md) - Product Requirements
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical Architecture
- [SITEMAP.md](./SITEMAP.md) - Application Structure
- [JOURNEY_MAP.md](./JOURNEY_MAP.md) - User Journeys

---

> **Document Control**  
> Version 1.0.0 | Created: 2026-02-04 | Author: AI Architect
