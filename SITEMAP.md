# 🗺️ NIAGAHUB SITEMAP

> **Version**: 1.0.0 | **Updated**: 2026-02-04

---

## 1. APPLICATION OVERVIEW

| App | Type | Base URL |
|-----|------|----------|
| NiagaBot | Chatbot | VPS (WhatsApp/Telegram) |
| TheFamousMarket | Web Dashboard | thefamousmarket.com |
| NiagaCRM | CRM (Coming) | niagacrm.com |

---

## 2. THEFAMOUSMARKET ROUTES

### Public Routes

```
/                       # Landing Page
/login                  # Login
/register               # Registration
/forgot-password        # Password Reset
```

### Dashboard Routes

```
/dashboard              # Main Dashboard
├── /products           # Product List
│   ├── /new            # Create Product
│   └── /[id]           # Product Detail
│       └── /edit       # Edit Product
├── /orders             # Kanban Board
│   ├── /list           # Table View
│   └── /[id]           # Order Detail
├── /customers          # Customer List
│   └── /[id]           # Customer Profile
├── /analytics          # Analytics Dashboard
│   ├── /sales          # Sales Reports
│   └── /products       # Product Performance
├── /inventory          # Stock Management
└── /settings           # Settings
    ├── /team           # Team Management
    ├── /payments       # Payment Config
    ├── /shipping       # Shipping Rules
    └── /profile        # User Profile
```

---

## 3. API ENDPOINTS

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/refresh` | Refresh token |
| GET | `/api/auth/me` | Current user |

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List (paginated) |
| POST | `/api/products` | Create |
| GET | `/api/products/:id` | Get one |
| PATCH | `/api/products/:id` | Update |
| DELETE | `/api/products/:id` | Delete |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/orders` | List orders |
| POST | `/api/orders` | Create |
| PATCH | `/api/orders/:id/status` | Update status |

### Customers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/customers` | List |
| GET | `/api/customers/:id` | Profile |
| GET | `/api/customers/:id/orders` | Order history |

---

## 4. NAVIGATION STRUCTURE

### Sidebar Menu

```
🏪 TheFamousMarket
├── 📊 Dashboard
├── 📦 Products
├── 🧾 Orders
├── 👥 Customers
├── 📈 Analytics
├── 📋 Inventory
└── ⚙️ Settings
```

### Mobile Bottom Nav

```
[🏠 Home] [📦 Products] [➕ New] [🧾 Orders] [👤 Profile]
```

---

## 5. NIAGABOT COMMANDS

### WhatsApp/Telegram

```
/start      - Initialize bot
/help       - Show commands
/catalog    - Browse products
/order      - Place order
/track      - Track order
/contact    - Human support
```

### Admin Commands

```
/status     - System status
/stats      - Usage statistics
/broadcast  - Send to all
/config     - View settings
```

---

> See [ARCHITECTURE.md](./ARCHITECTURE.md) for technical details
