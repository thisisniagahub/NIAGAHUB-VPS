# 🗺️ NIAGAHUB USER JOURNEY MAPS

> **Version**: 1.0.0 | **Updated**: 2026-02-04

---

## 1. CUSTOMER JOURNEY: ORDER VIA WHATSAPP

### Flow Diagram

```
START                                                                    END
  │                                                                       ▲
  ▼                                                                       │
┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐   ┌─────────┐
│ 1.AWARE │──▶│2.ENGAGE │──▶│3.BROWSE │──▶│ 4.ORDER │──▶│ 5.PAY   │──▶│6.RECEIVE│
└─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘   └─────────┘
  Friend        Send         Ask for       Confirm       Click         Track
  referral      "Hi" msg     products      details       payment       delivery
```

### Detailed Steps

| Stage | Action | System Response | Emotion |
|-------|--------|-----------------|---------|
| **1. Awareness** | Friend shares NiagaBot number | - | Curious 🤔 |
| **2. Engagement** | Sends "Hi" or "Assalamualaikum" | Warm greeting, introduction | Welcome 👋 |
| **3. Browse** | Asks "Apa produk ada?" | Product catalog with images | Interested 👀 |
| **4. Order** | "Nak order baju kurung merah" | Confirms item, asks address | Excited 🛒 |
| **5. Payment** | Receives payment link | ToyyibPay/FPX page | Trust 💳 |
| **6. Confirmation** | Payment complete | Order confirmed, receipt | Happy 😊 |
| **7. Updates** | Waits | Shipping notification | Anticipation 📦 |
| **8. Delivery** | Receives package | Feedback request | Satisfied ⭐ |

### Touchpoints

- **WhatsApp**: Primary channel
- **Payment Gateway**: ToyyibPay/Stripe
- **Courier**: JNT/PosLaju tracking link
- **Email** (optional): Receipt copy

---

## 2. SELLER JOURNEY: MANAGE ORDERS

### Flow Diagram

```
┌─────────────┐   ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
│   LOGIN     │──▶│  DASHBOARD  │──▶│ VIEW ORDERS │──▶│PROCESS ORDER│
└─────────────┘   └─────────────┘   └─────────────┘   └─────────────┘
      │                 │                  │                  │
      ▼                 ▼                  ▼                  ▼
   Email/Pass      See overview      Kanban board      Update status
                   Quick stats       Filter/search     Print label
```

### Daily Workflow

| Time | Task | Screen | Goal |
|------|------|--------|------|
| **9:00 AM** | Check dashboard | `/dashboard` | See overnight orders |
| **9:15 AM** | Review pending | `/orders` | Confirm new orders |
| **10:00 AM** | Process orders | `/orders/[id]` | Prepare shipments |
| **11:00 AM** | Update tracking | `/orders` | Add tracking numbers |
| **2:00 PM** | Check inventory | `/inventory` | Restock alerts |
| **4:00 PM** | View analytics | `/analytics` | Daily performance |

### Pain Points & Solutions

| Pain Point | Solution |
|------------|----------|
| Missing orders | Real-time notifications |
| Manual tracking entry | Bulk update feature |
| Lost customer info | Centralized customer profiles |
| No sales insights | Built-in analytics |

---

## 3. SELLER JOURNEY: ADD NEW PRODUCT

### Steps

```
1. Click "Add Product" button
           │
           ▼
2. Fill basic info (name, description, price)
           │
           ▼
3. Upload product images (drag & drop)
           │
           ▼
4. Set inventory (stock, SKU)
           │
           ▼
5. Configure variants (size, color) [optional]
           │
           ▼
6. Add SEO meta (title, description) [optional]
           │
           ▼
7. Click "Publish" → Product live!
```

### Form Sections

| Section | Fields | Required |
|---------|--------|----------|
| **Basic** | Name, Description, Category | ✅ |
| **Pricing** | Price, Compare Price, Cost | ✅ Price |
| **Media** | Images (up to 10), Thumbnail | ✅ Min 1 |
| **Inventory** | Stock, SKU, Barcode | ✅ Stock |
| **Variants** | Size, Color, Custom options | ❌ |
| **SEO** | Meta title, Meta description | ❌ |

---

## 4. CUSTOMER SUPPORT JOURNEY

### Escalation Flow

```
Customer Issue
      │
      ▼
┌───────────────┐
│ AI Bot Tries  │ ← 80% resolved here
│ to Resolve    │
└───────────────┘
      │ (fails)
      ▼
┌───────────────┐
│ Bot Escalates │ ← Notifies seller
│ to Human      │
└───────────────┘
      │
      ▼
┌───────────────┐
│ Seller Takes  │ ← Manual response
│ Over Chat     │
└───────────────┘
      │
      ▼
┌───────────────┐
│ Resolution    │ ← Customer happy
│ & Follow-up   │
└───────────────┘
```

### Common Issues

| Issue | Bot Action | Human Action |
|-------|------------|--------------|
| Where is my order? | Show tracking link | Contact courier |
| Wrong item received | Apologize, create return | Process refund |
| Product question | Answer from catalog | Custom response |
| Payment failed | Retry link | Manual verification |

---

## 5. NEW SELLER ONBOARDING

### 7-Day Journey

```
DAY 1: SIGNUP
├── Register account
├── Verify email
└── Complete profile

DAY 2: SETUP STORE
├── Add first product
├── Configure payment
└── Connect WhatsApp

DAY 3-4: FIRST SALE
├── Share store link
├── Receive order via bot
└── Process & ship

DAY 5-7: OPTIMIZE
├── Review analytics
├── Add more products
└── Enable automation
```

### Onboarding Checklist

| Step | Status | Reward |
|------|--------|--------|
| Complete profile | 🟢 | Access dashboard |
| Add first product | 🟢 | Feature unlock |
| Connect payment | 🟢 | Can receive orders |
| First sale | 🎉 | Celebration badge |
| 10 orders | 🏆 | "Active Seller" status |

---

## 6. VIP CUSTOMER JOURNEY

### Segment Criteria

- **Total Spent**: > RM 1,000
- **Orders**: > 10 orders
- **Frequency**: Active in last 30 days

### VIP Experience

```
Standard Customer          VIP Customer
─────────────────          ────────────
Regular response           Priority response
Standard greeting          Personalized greeting
No discounts               Exclusive offers
General catalog            Early access to new items
```

### VIP Touchpoints

| Touchpoint | Standard | VIP |
|------------|----------|-----|
| Response time | < 1 min | < 30 sec |
| Greeting | "Hi! How can I help?" | "Hi Sarah! 🌟 Great to see you!" |
| Promotions | General broadcast | Personalized offers |
| Support | Bot first | Direct to human option |

---

## 7. ANALYTICS REVIEW JOURNEY

### Weekly Report Flow

```
SELLER OPENS ANALYTICS
        │
        ▼
┌───────────────────────────────────────────────────┐
│ OVERVIEW TAB                                      │
│ ─────────────────────────────────────────────────│
│ Revenue: RM 12,450 (▲ 12%)                       │
│ Orders: 156 (▲ 8%)                               │
│ Customers: 89 (▲ 15%)                            │
│ Conversion: 3.2%                                 │
└───────────────────────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────────────────────┐
│ SALES TAB                                         │
│ • Best day: Saturday (RM 2,100)                  │
│ • Top product: Baju Kurung (45 sold)             │
│ • Top source: WhatsApp (78%)                     │
└───────────────────────────────────────────────────┘
        │
        ▼
┌───────────────────────────────────────────────────┐
│ INSIGHTS                                          │
│ 💡 Tip: Your WhatsApp traffic is growing.        │
│    Consider adding more products to catalog.     │
└───────────────────────────────────────────────────┘
```

---

## 8. JOURNEY MAP LEGEND

### Symbols

```
😊 Happy moment         😟 Frustration point
💡 Insight opportunity  ⚡ Quick action
🎯 Key decision point   📊 Analytics trigger
```

### Emotional Curve

```
Positive  ┌─────╮     ╭───────────╮
          │     │     │           │
Neutral ──┼─────┼─────┼───────────┼──
          │     │     │           │
Negative  │     ╰─────╯           │
          │                       │
          START               SUCCESS
```

---

> See [WIREFRAME.md](./WIREFRAME.md) for screen designs
