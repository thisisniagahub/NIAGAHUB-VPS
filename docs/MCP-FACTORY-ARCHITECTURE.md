# 🏗️ MCP App Factory Architecture - NiagaHub Consortium

> **Master Technical Blueprint for Autonomous App Generation**

---

## 📊 Overview

**NiagaHub App Factory** adalah sistem automasi yang membolehkan pusingan pembangunan dari idea ke production berlaku dalam beberapa minit. Ia menggunakan NiagaBot sebagai "Foreman" yang mengawal tools MCP untuk membina, mengurus, dan deploy aplikasi baru ke dalam ekosistem monorepo.

---

## 🚜 The "Plug-and-Play" Mechanism

Visi: **"Letak ja folder terus jadi MCP"**

Untuk mencapai visi ini, kita memperkenalkan **Niaga App Manifest (`niaga-app.json`)**. Sebarang folder dalam `apps/` yang mempunyai manifest ini akan dikesan secara automatik oleh Factory Manager.

### Standard Manifest (`niaga-app.json`)

```json
{
  "name": "NiagaCRM",
  "version": "1.0.0",
  "type": "web-nextjs",
  "features": ["auth", "database", "ai-search"],
  "deployment": {
    "provider": "vercel",
    "vps_bridge": true
  },
  "mcp_enabled": true
}
```

---

## 🏗️ Layered Architecture

```mermaid
graph TD
    User[Megat/User] -->|Voice/Text Request| Bot[NiagaBot Gateway]
    Bot -->|Calls MCP| Factory[Niaga-Factory-MCP]
    
    subgraph "App Factory Core"
        Factory -->|Scaffold| Templates[@packages/templates]
        Factory -->|GitHub Ops| GH[GitHub API tool]
        Factory -->|Deploy| Vercel[Vercel/Docker tool]
        Factory -->|Config| DB[Database Provisioner]
    end
    
    subgraph "Monorepo Structure"
        Templates -->|Generate| NewApp[apps/new-app]
        NewApp -->|Link| Core[@packages/shared-core]
    end
```

---

## 🛠️ MCP Factory Tools

Sistem ini akan mempunyai set tools khusus:

| Tool Name | Action | Description |
|-----------|--------|-------------|
| `generate_app` | `Scaffolding` | Clone template dari `@packages/templates` ke `apps/<name>`. |
| `setup_pipeline` | `CI/CD` | Cipta GitHub Repo, Configure Actions & Vercel Project. |
| `inject_core` | `Integration` | Link apps dengan shared DB, UI, dan Auth packages. |
| `audit_app` | `Quality Control` | Pastikan app mencecah markah 10/10 sebelum live. |

---

## 🚀 Execution Flow

1. **Phase 1: Standardized Templates**
   - Bina boilerplate dalam `/packages/templates`.
   - Setup `next-starter`, `bot-starter`, `mcp-starter`.

2. **Phase 2: The Factory Server**
   - Implement `niaga-factory-mcp` (Node.js).
   - Integrate dengan `octokit` (GitHub) dan `vercel-api`.

3. **Phase 3: Autonomous Registration**
   - NiagaBot mengesan aplikasi baru dan mendaftarkannya dalam `CONSORTIUM_DASHBOARD`.

---

## 🔐 Security & Standards

- **Isolation**: Setiap aplikasi berjalan dalam container Docker atau Vercel Project yang berasingan.
- **Unified Auth**: Menggunakan `@packages/auth` (NextAuth v5) untuk seluruh ekosistem.
- **Centralized Ops**: Monitoring dipusatkan ke `NiagaBot VPS` via Redis.

---

> [!IMPORTANT]
> **GOAL**: "Idea to Launch in 5 Minutes".
> Sistem ini MESTI robust dan tidak memerlukan campur tangan manual pada konfigurasi asas.

**Revision 1.0.0** | *Consortium AI Architect*
