# 🦅 NIAGAHUB CONSORTIUM MASTER SOP (10/10)

Selamat datang ke **Korsotium NiagaHub**. Dokumen ini adalah "The Bible" untuk pembangunan 10-15 aplikasi di bawah satu payung infrastruktur.

---

## 1. STRUKTUR MONOREPO

Setiap aplikasi mesti duduk dalam folder `apps/` dan berkongsi logik utama dalam folder `packages/`.

```text
NIAGAHUB-VPS/
├── apps/                    # Production Applications
│   ├── thefamousmarket/     # E-commerce (Next.js 16) ✅ LIVE
│   └── niagabot/            # AI Worker Gateway (VPS) ✅ LIVE
│
├── packages/                # Shared Modules (6 packages)
│   ├── ui/                  # Aurora Dark Design System
│   ├── database/            # Prisma + Supabase
│   ├── ai-engine/           # OpenClaw/Gemini Client
│   ├── auth/                # JWT + RBAC
│   ├── utils/               # 30+ Utilities
│   └── factory-mcp/         # App Factory MCP Server
│
├── company/                 # Company-in-a-Box (67 files)
│   ├── 01-GETTING-STARTED/
│   ├── 02-LEGAL/
│   ├── 03-BUSINESS/ ... 13-EXIT-STRATEGY/
│
├── docs/                    # VPS Documentation
└── Root Docs                # PRD, ERP, ARCHITECTURE, etc.
```

---

## 2. STANDARD PEMBANGUNAN (GUIDELINE)

### **A. UI/UX Standard (Premium Glassmorphism)**

Semua interface MESTI menggunakan komponen dari `@packages/ui`.

- **Tema**: Aurora Dark Mode.
- **Micro-animations**: Wajib ada Framer Motion untuk setiap interaction.
- **Glassmorphism**: Guna `GlassCard` untuk semua content area.
- **Components**: Button, Card, Modal, Toast, DataTable dari shared package.

### **B. AI Standards**

- **Satu Engine**: Semua AI task wajib melalui `@packages/ai-engine`.
- **Zero Latency**: Gunakan streaming response untuk UX yang lebih "alive".
- **Real Data**: Diharamkan menggunakan "Mock Data" untuk production features.
- **OpenClaw Gateway**: Gunakan port 18789 untuk unified AI routing.

### **C. Database Standards**

- **Unified Schema**: Semua apps guna Prisma schema dari `@packages/database`.
- **12 Models**: User, Product, Order, Customer, Campaign, etc.
- **Supabase**: PostgreSQL hosted with real-time capabilities.

---

## 3. CURRENT PHASE STATUS

| Phase | Description | Status |
|-------|-------------|--------|
| **Phase 1-13** | Foundation to Real Data Engine | ✅ Complete |
| **Phase 14** | MCP App Factory | 🔄 **CURRENT** |
| **Phase 15** | StartupOS Integration | 📋 Planned |
| **Phase 16** | Labs Apps Merge | 📋 Planned |

---

## 4. PROSEDUR OPERASI STANDARD (SOP)

### **SOP-01: App Creation via Factory**

1. **Request**: User memohon app baru (e.g., NiagaCRM).
2. **Generation**: NiagaBot memanggil MCP Tool `generate_app`.
3. **Templates**: Pilih dari `list_templates` (e-commerce, dashboard, landing, etc).
4. **Deployment**: Repo dicipta di GitHub secara automatik.
5. **Verification**: 10/10 Check oleh AI Architect sebelum serahan.

### **SOP-02: Documenting New Features**

- Setiap feature baru wajib ada documentation.
- Update relevant files: PRD.md, ERP.md, or ARCHITECTURE.md
- Sertakan flow diagram (Mermaid) untuk feature yang kompleks.

### **SOP-03: VPS Gateway Management**

```bash
# Start Gateway
openclaw gateway --port 18789

# Health Check
openclaw doctor

# WhatsApp Pairing
openclaw channels login
```

---

## 5. DOCUMENTATION INDEX

| Document | Purpose |
|----------|---------|
| [README.md](./README.md) | Master overview |
| [PRD.md](./PRD.md) | Product requirements |
| [ERP.md](./ERP.md) | ERP modules |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Technical specs |
| [COMPANY_INDEX.md](./COMPANY_INDEX.md) | 67 business docs |
| [LABS_INDEX.md](./LABS_INDEX.md) | 36 AI apps |
| [OPENCLAW_DOCS.md](./OPENCLAW_DOCS.md) | VPS gateway |

---

> [!IMPORTANT]
> **QUALITY IS NON-NEGOTIABLE**. Jika app tidak mencecah markah 10/10 dari segi design dan logic, ia tidak akan dimasukkan ke dalam Korsotium.

**Revision 2.0.0** | *Updated: 2026-02-04 | Aligned with README.md*
