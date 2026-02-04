# 🔌 PANDUAN PLUGIN & INTEGRATION

**Payment Gateway, Accounting, CRM, E-Commerce & More**

---

## 💳 BAHAGIAN 1: PAYMENT GATEWAY MALAYSIA

### Perbandingan Payment Gateway

```
GATEWAY        │ FEE PER TRANS  │ SETUP FEE │ BEST FOR
───────────────┼────────────────┼───────────┼─────────────────
Billplz        │ 0.79% + RM0.15 │ FREE      │ SME, Online biz
ToyyibPay      │ 1.5%           │ FREE      │ Islamic, simple
Senangpay      │ 1.8-2.5%       │ FREE      │ Physical + online
iPay88         │ 2-3%           │ RM500+    │ Enterprise
Revenue Monster│ 1.5-2%         │ FREE      │ POS + online
Stripe         │ 2.5% + RM0.74  │ FREE      │ International
MOLPay (Razer)│ 2.5-3%         │ FREE      │ Gaming, digital
```

### Billplz Setup

```
CARA DAFTAR:

1. REGISTER
   ├── Go to billplz.com
   ├── Create account
   ├── Verify email
   └── Submit documents

2. DOCUMENTS NEEDED:
   ├── IC copy (front & back)
   ├── SSM certificate
   ├── Bank statement (3 months)
   └── Business address proof

3. INTEGRATION:
   ├── Get API keys from dashboard
   ├── Collection ID
   └── X-Signature key

PAYMENT METHODS SUPPORTED:
├── FPX (all local banks)
├── Credit/debit cards
├── E-wallets (DuitNow, etc.)
└── Direct debit
```

### Billplz Code Example

```javascript
// Node.js Example
const billplz = require('billplz');

// Create bill
const bill = await billplz.createBill({
  collection_id: 'YOUR_COLLECTION_ID',
  email: 'customer@email.com',
  mobile: '60123456789',
  name: 'Customer Name',
  amount: 10000, // RM100.00 in cents
  callback_url: 'https://yoursite.com/webhook',
  redirect_url: 'https://yoursite.com/thank-you',
  description: 'Product Purchase'
});

// Redirect to payment
const paymentUrl = bill.url;

// Handle webhook callback
app.post('/webhook', (req, res) => {
  const { id, paid, paid_at } = req.body;
  if (paid) {
    // Update order status in DB
    updateOrderStatus(id, 'paid');
  }
});
```

### ToyyibPay Setup

```
CARA DAFTAR:

1. Register at toyyibpay.com
2. Verify phone & email
3. Submit IC + SSM
4. Get API credentials

INTEGRATION:
const response = await fetch('https://toyyibpay.com/api/createBill', {
  method: 'POST',
  body: JSON.stringify({
    userSecretKey: 'YOUR_SECRET',
    categoryCode: 'CATEGORY_CODE',
    billName: 'Product Purchase',
    billAmount: 10000, // cents
    billReturnUrl: 'https://yoursite.com/return',
    billCallbackUrl: 'https://yoursite.com/callback',
    billPayorInfo: 1
  })
});

const { BillCode } = await response.json();
const paymentUrl = `https://toyyibpay.com/${BillCode}`;
```

---

## 📊 BAHAGIAN 2: ACCOUNTING SOFTWARE

### Perbandingan Software

```
SOFTWARE     │ PRICE/MONTH │ e-INVOICE  │ BEST FOR
─────────────┼─────────────┼────────────┼──────────────
Wave         │ FREE        │ No         │ Very small biz
SQL Account  │ RM99-299    │ YES ✅     │ Malaysian SME
AutoCount    │ RM150-400   │ YES ✅     │ Malaysian SME
Xero         │ RM90-200    │ Coming     │ Modern cloud
QuickBooks   │ RM120-300   │ Coming     │ International
Financio     │ FREE-RM200  │ YES ✅     │ Freelancers
```

### SQL Accounting (Popular in MY)

```
FEATURES:
├── SST/GST ready
├── e-Invoice compliant (LHDN)
├── Multi-currency
├── Inventory management
├── Bank reconciliation
├── Payroll module
└── Malaysian tax reports

INTEGRATION OPTIONS:
├── Billplz plugin
├── Shopee connector
├── POS integration
├── Custom API
└── Excel import/export

PRICING:
├── BASIC: RM99/month (1 user)
├── STANDARD: RM199/month (3 users)
└── ENTERPRISE: RM299/month (unlimited)
```

### AutoCount Setup

```
e-INVOICE SETUP:

1. Update to latest version
2. Go to Tools > e-Invoice Settings
3. Enter TIN number
4. Configure MyInvois credentials
5. Test submission
6. Enable auto-submit

INTEGRATION APIS:
├── REST API available
├── Web services
├── Webhook notifications
└── Third-party plugins
```

---

## 🤝 BAHAGIAN 3: CRM (Customer Relationship Management)

### CRM Options

```
CRM          │ PRICE/USER  │ FREE TIER  │ BEST FOR
─────────────┼─────────────┼────────────┼──────────────
HubSpot      │ FREE-RM800  │ YES ✅     │ Marketing focus
Pipedrive    │ RM60-200    │ Trial only │ Sales focus
Bigin (Zoho)│ FREE-RM50   │ YES ✅     │ Small teams
Monday.com   │ RM40-100    │ YES ✅     │ Project + CRM
Notion       │ FREE        │ YES ✅     │ Simple CRM
Airtable     │ FREE-RM100  │ YES ✅     │ Custom CRM
```

### HubSpot Free CRM

```
FREE FEATURES:
├── Contact management (1M contacts!)
├── Deal pipeline
├── Email tracking
├── Forms & landing pages
├── Meeting scheduler
├── Live chat widget
└── Basic reporting

INTEGRATIONS:
├── Gmail/Outlook
├── WhatsApp Business
├── Slack
├── Zoom
├── Shopify
├── WordPress
└── 500+ apps

SETUP:
1. Sign up at hubspot.com
2. Import contacts (CSV/Excel)
3. Create deal pipeline
4. Install tracking code on website
5. Connect email
6. Start using!
```

### Simple CRM in Notion/Airtable

```
CUSTOM CRM TEMPLATE:

TABLE: Contacts
├── Name
├── Email
├── Phone
├── Company
├── Status (Lead/Customer/Churned)
├── Source (Referral/Ad/Website)
├── Last Contact Date
└── Notes

TABLE: Deals
├── Deal Name
├── Contact (linked)
├── Value
├── Stage (Prospect/Proposal/Negotiation/Won/Lost)
├── Expected Close Date
├── Assigned To
└── Notes

AUTOMATIONS:
├── Auto-assign new leads
├── Reminder for follow-up
├── Notify on deal won
└── Weekly pipeline report
```

---

## 🛒 BAHAGIAN 4: E-COMMERCE PLATFORMS

### Platform Comparison

```
PLATFORM       │ PRICE/MONTH │ TRANS FEE │ BEST FOR
───────────────┼─────────────┼───────────┼─────────────
Shopify        │ RM150-600   │ 2%        │ Serious stores
WooCommerce    │ FREE*       │ 0%        │ WordPress users
EasyStore (MY) │ FREE-RM300  │ 0-2%      │ Malaysian SME
Lelong         │ FREE        │ 3%        │ Marketplace
*hosting extra
```

### EasyStore (Malaysian Platform)

```
FEATURES:
├── Malaysian payment gateways built-in
├── Pos Malaysia/J&T integration
├── SST/GST compliant
├── Multi-channel (FB, IG, Shopee)
├── Bahasa Malaysia support
└── Local customer service

INTEGRATIONS:
├── Billplz
├── Senangpay
├── iPay88
├── Pos Laju
├── J&T Express
├── Shopee
├── Lazada
└── Facebook/Instagram Shop

PRICING:
├── LITE: FREE (3% fee)
├── STANDARD: RM99/mo (0% fee)
└── BUSINESS: RM299/mo (advanced)
```

### WooCommerce + WordPress

```
REQUIRED PLUGINS:

PAYMENT:
├── Billplz for WooCommerce (FREE)
├── ToyyibPay for WooCommerce (FREE)
└── Senangpay for WooCommerce (FREE)

SHIPPING:
├── WooCommerce Pos Laju
├── J&T Express Plugin
├── EasyParcel (multi-courier)
└── Delyva integration

SST/TAX:
├── WooCommerce Tax (basic)
├── Taxjar (advanced)
└── Custom tax rules

e-INVOICE:
├── Custom development needed
├── Or use accounting software sync
└── API integration with SQL/AutoCount

RECOMMENDED PLUGINS:
├── WooCommerce PDF Invoices (invoices)
├── CartFlows (funnels)
├── Elementor (page builder)
├── WPForms (contact forms)
├── Yoast SEO (optimization)
└── Jetpack (security + backup)
```

---

## 📱 BAHAGIAN 5: WHATSAPP BUSINESS API

### Options untuk WhatsApp Integration

```
PROVIDER        │ PRICE/MONTH  │ FEATURES
────────────────┼──────────────┼──────────────────
WhatsApp Business App │ FREE   │ Basic, manual
WATI           │ RM200+       │ Team inbox, bots
360Dialog      │ Pay-per-msg  │ Enterprise API
Twilio         │ Pay-per-msg  │ Developer friendly
Respond.io     │ RM60+        │ Multi-channel
Interakt       │ RM100+       │ E-commerce focus
```

### WATI Setup (Popular in MY)

```
FEATURES:
├── Team inbox (multiple agents)
├── Chatbot builder (no-code)
├── Broadcast messages
├── Template messages
├── CRM integration
├── Shopify/WooCommerce sync
├── Analytics & reports
└── Green tick verification

INTEGRATION:
├── Shopify plugin
├── WooCommerce plugin
├── HubSpot integration
├── Zapier connection
├── REST API available
└── Webhook notifications

PRICING:
├── STARTER: $49/mo (5 users)
├── PRO: $99/mo (unlimited users)
└── BUSINESS: Custom
```

### WhatsApp Business API Code

```javascript
// Send Template Message via 360Dialog
const sendMessage = async (phone, template, params) => {
  const response = await fetch('https://waba.360dialog.io/v1/messages', {
    method: 'POST',
    headers: {
      'D360-API-KEY': 'YOUR_API_KEY',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: phone,
      type: 'template',
      template: {
        name: template,
        language: { code: 'ms' },
        components: [{
          type: 'body',
          parameters: params.map(p => ({ type: 'text', text: p }))
        }]
      }
    })
  });
  return response.json();
};

// Usage
await sendMessage('60123456789', 'order_confirmation', ['John', 'ORD-001', 'RM150']);
```

---

## 📧 BAHAGIAN 6: EMAIL MARKETING

### Platform Options

```
PLATFORM     │ FREE TIER     │ PAID/MONTH │ BEST FOR
─────────────┼───────────────┼────────────┼─────────────
Mailchimp    │ 500 contacts  │ RM50+      │ Beginners
Brevo(Sendinblue) │ 300/day │ RM80+      │ Transactional
MailerLite   │ 1,000 contacts│ RM40+      │ Creators
ConvertKit   │ 1,000 contacts│ RM120+     │ Creators
Loops        │ 1,000 contacts│ RM60+      │ SaaS/startups
Resend       │ 3,000/month   │ RM100+     │ Developers
```

### MailerLite Setup

```
FREE FEATURES:
├── 1,000 subscribers
├── 12,000 emails/month
├── Landing pages
├── Pop-up forms
├── Automation
├── A/B testing
└── Surveys

INTEGRATIONS:
├── Shopify
├── WooCommerce
├── WordPress
├── Stripe
├── Zapier (500+ apps)
├── API available
└── Webhooks

AUTOMATION EXAMPLES:
├── Welcome sequence (5 emails)
├── Abandoned cart recovery
├── Purchase follow-up
├── Re-engagement campaign
└── Birthday/anniversary
```

---

## 🔄 BAHAGIAN 7: AUTOMATION (No-Code)

### Automation Platforms

```
PLATFORM    │ FREE TIER      │ PAID/MONTH │ BEST FOR
────────────┼────────────────┼────────────┼──────────────
Zapier      │ 100 tasks/mo   │ RM70+      │ Most popular
Make        │ 1,000 ops/mo   │ RM40+      │ Complex flows
n8n         │ Self-host FREE │ RM80+      │ Technical
Pabbly      │ None           │ RM50+      │ Lifetime deal
Integrately │ 100 tasks/mo   │ RM30+      │ Budget option
```

### Popular Integration Recipes

#### 1. New Order → WhatsApp Notification

```
TRIGGER: New WooCommerce order
→ ACTION: Send WhatsApp via WATI

Setup:
1. Connect WooCommerce to Zapier
2. Connect WATI to Zapier
3. Map order details to message
4. Test & activate
```

#### 2. Form Submission → CRM + Email

```
TRIGGER: New form submission (Typeform/Google Forms)
→ ACTION 1: Add to HubSpot CRM
→ ACTION 2: Send welcome email (MailerLite)
→ ACTION 3: Notify team (Slack/WhatsApp)
```

#### 3. Payment Received → Accounting

```
TRIGGER: Billplz payment success
→ ACTION 1: Create invoice in QuickBooks
→ ACTION 2: Update Google Sheet
→ ACTION 3: Send receipt via email
```

#### 4. E-commerce Sync

```
TRIGGER: New Shopee order
→ ACTION 1: Create in WooCommerce
→ ACTION 2: Update inventory
→ ACTION 3: Generate shipping label
→ ACTION 4: Notify warehouse
```

---

## 📊 BAHAGIAN 8: ANALYTICS & TRACKING

### Essential Tracking

```
TOOL           │ PRICE   │ USE FOR
───────────────┼─────────┼────────────────────
Google Analytics│ FREE   │ Website traffic
Facebook Pixel │ FREE    │ Ad tracking
TikTok Pixel   │ FREE    │ TikTok ads
Hotjar         │ FREE*   │ Heatmaps, recordings
Mixpanel       │ FREE*   │ Product analytics
Plausible      │ RM40+   │ Privacy-friendly

*generous free tier
```

### Google Analytics 4 Setup

```html
<!-- Add to website <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Facebook Pixel Setup

```html
<!-- Add to website <head> -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>

<!-- Track Purchase -->
<script>
fbq('track', 'Purchase', {
  value: 100.00,
  currency: 'MYR'
});
</script>
```

---

## ✅ INTEGRATION CHECKLIST

```
ESSENTIAL (Start Here):
├── [ ] Payment gateway (Billplz/ToyyibPay)
├── [ ] Accounting software (with e-Invoice)
├── [ ] Email marketing (MailerLite/Brevo)
├── [ ] Analytics (Google Analytics)
└── [ ] WhatsApp Business

GROWTH STAGE:
├── [ ] CRM system
├── [ ] Automation (Zapier/Make)
├── [ ] E-commerce multi-channel
├── [ ] Ad tracking pixels
└── [ ] Helpdesk system

SCALE STAGE:
├── [ ] Custom API integrations
├── [ ] Advanced analytics
├── [ ] Team collaboration tools
├── [ ] ERP integration
└── [ ] Data warehouse
```

---

**INTEGRATE SMART. AUTOMATE EVERYTHING. SCALE FAST.**
