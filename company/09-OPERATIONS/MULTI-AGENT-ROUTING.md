# 🔀 MULTI-AGENT ROUTING

**Route Different Users to Different AI Agents**

---

## 🎯 CONCEPT

```
MULTI-AGENT SYSTEM:

Incoming Message
      │
      ▼
┌─────────────────┐
│  Message Router │
└────────┬────────┘
         │
    ┌────┴────┬────────┬────────┐
    ▼         ▼        ▼        ▼
┌───────┐ ┌───────┐ ┌───────┐ ┌───────┐
│Sales  │ │Support│ │Tech   │ │VIP    │
│Agent  │ │Agent  │ │Agent  │ │Agent  │
└───────┘ └───────┘ └───────┘ └───────┘
```

---

## 🔧 WHY MULTI-AGENT?

```
BENEFITS:
├── 🎯 Specialized responses per agent
├── 🧠 Different knowledge bases
├── 👤 Personalized experiences
├── 📊 Better tracking per category
└── 🔒 Access control per user type
```

---

## ⚙️ CONFIGURATION

### Basic Routing by Phone Number

```json
{
  "agents": {
    "sales": {
      "provider": "google-antigravity",
      "model": "gemini-2.5-flash",
      "systemPrompt": "You are a sales agent..."
    },
    "support": {
      "provider": "google-antigravity", 
      "model": "gemini-2.5-flash",
      "systemPrompt": "You are a support agent..."
    },
    "vip": {
      "provider": "anthropic",
      "model": "claude-sonnet-4-20250514",
      "systemPrompt": "You are a premium concierge..."
    }
  },
  "routing": {
    "byNumber": {
      "+60111234567": "vip",
      "+60129876543": "vip"
    },
    "default": "sales"
  }
}
```

### Routing by Keywords

```json
{
  "routing": {
    "byKeyword": {
      "support|help|issue|problem": "support",
      "price|quote|buy|order": "sales",
      "technical|bug|error|code": "tech"
    },
    "default": "sales"
  }
}
```

### Routing by Group

```json
{
  "routing": {
    "byGroup": {
      "Sales Team": "sales",
      "Support Group": "support",
      "VIP Clients": "vip"
    }
  }
}
```

---

## 🤖 AGENT DEFINITIONS

### Sales Agent

```json
{
  "agents": {
    "sales": {
      "name": "Sales Agent",
      "provider": "google-antigravity",
      "model": "gemini-2.5-flash",
      "systemPrompt": "You are a professional sales agent for [COMPANY]. Your goals:\n\n1. Qualify leads\n2. Answer pricing questions\n3. Schedule demos/calls\n4. Overcome objections\n5. Close deals\n\nBe friendly, professional, and proactive. Always end with a clear next step.",
      "temperature": 0.7,
      "maxTokens": 500
    }
  }
}
```

### Support Agent

```json
{
  "agents": {
    "support": {
      "name": "Support Agent",
      "provider": "google-antigravity",
      "model": "gemini-2.5-flash",
      "systemPrompt": "You are a helpful customer support agent for [COMPANY]. Your goals:\n\n1. Solve customer issues quickly\n2. Be empathetic and patient\n3. Escalate when needed\n4. Document issues properly\n5. Follow up on resolutions\n\nAlways be calm, helpful, and solution-focused.",
      "temperature": 0.5,
      "maxTokens": 600
    }
  }
}
```

### Technical Agent

```json
{
  "agents": {
    "tech": {
      "name": "Tech Agent",
      "provider": "anthropic",
      "model": "claude-sonnet-4-20250514",
      "systemPrompt": "You are a technical expert for [COMPANY]. You can:\n\n1. Debug issues\n2. Explain technical concepts\n3. Provide code examples\n4. Troubleshoot integrations\n5. Guide through setup\n\nBe precise, technical, and thorough. Use code blocks when helpful.",
      "temperature": 0.3,
      "maxTokens": 1000
    }
  }
}
```

### VIP Agent

```json
{
  "agents": {
    "vip": {
      "name": "VIP Concierge",
      "provider": "anthropic",
      "model": "claude-sonnet-4-20250514",
      "systemPrompt": "You are a premium concierge for [COMPANY]'s VIP clients. You provide:\n\n1. White-glove service\n2. Priority support\n3. Exclusive access\n4. Personalized recommendations\n5. Direct escalation path\n\nBe exceptional, proactive, and make the client feel valued.",
      "temperature": 0.6,
      "maxTokens": 800
    }
  }
}
```

---

## 📊 ROUTING RULES

### Priority Order

```
ROUTING PRIORITY:
1. Exact phone number match
2. Group membership
3. Keyword detection
4. Default agent
```

### Fallback Chain

```json
{
  "routing": {
    "fallback": ["support", "sales", "default"]
  }
}
```

---

## 🔄 AGENT HANDOFF

### User-Initiated

```
USER: "I want to speak to sales"

BOT: "Of course! Connecting you to our sales team now..."

[Routes to sales agent]

SALES AGENT: "Hi! I'm the sales specialist. How can I help you today?"
```

### Bot-Initiated (Escalation)

```
SUPPORT: "I understand you have a billing issue. Let me connect you with our billing specialist..."

[Routes to billing agent]

BILLING: "Hi! I see you have a billing question. I'm here to help resolve it."
```

### Command Triggers

```json
{
  "handoff": {
    "commands": {
      "/sales": "sales",
      "/support": "support",
      "/tech": "tech",
      "/vip": "vip",
      "/human": "escalate_to_human"
    }
  }
}
```

---

## 📁 KNOWLEDGE BASE PER AGENT

### Separate Knowledge

```json
{
  "agents": {
    "sales": {
      "knowledgeBase": "./knowledge/sales/",
      "files": [
        "pricing.md",
        "services.md",
        "faq-sales.md"
      ]
    },
    "support": {
      "knowledgeBase": "./knowledge/support/",
      "files": [
        "troubleshooting.md",
        "policies.md",
        "faq-support.md"
      ]
    }
  }
}
```

### Shared + Specific

```json
{
  "knowledge": {
    "shared": "./knowledge/shared/",
    "agents": {
      "sales": "./knowledge/sales/",
      "support": "./knowledge/support/"
    }
  }
}
```

---

## 📊 ANALYTICS BY AGENT

```
METRICS PER AGENT:

sales:
├── Conversations: 150
├── Leads qualified: 45
├── Quotes sent: 30
├── Deals closed: 12
└── Conversion rate: 8%

support:
├── Tickets: 230
├── Resolved: 210
├── Escalated: 20
├── Avg resolution time: 4h
└── Satisfaction: 4.5/5

tech:
├── Issues handled: 80
├── Bugs reported: 15
├── Docs requests: 40
├── Integration help: 25
└── Resolution rate: 95%
```

---

## 🔐 ACCESS CONTROL

### Agent Permissions

```json
{
  "agents": {
    "sales": {
      "permissions": {
        "canAccessPricing": true,
        "canOfferDiscount": false,
        "canScheduleMeetings": true,
        "canAccessCRM": true
      }
    },
    "vip": {
      "permissions": {
        "canAccessPricing": true,
        "canOfferDiscount": true,
        "canScheduleMeetings": true,
        "canAccessCRM": true,
        "canEscalateDirect": true
      }
    }
  }
}
```

---

## 🛠️ EXAMPLE FULL CONFIG

```json
{
  "providers": {
    "gemini": {
      "type": "google-antigravity",
      "model": "gemini-2.5-flash"
    },
    "claude": {
      "type": "anthropic",
      "model": "claude-sonnet-4-20250514"
    }
  },
  "agents": {
    "sales": {
      "provider": "gemini",
      "systemPrompt": "You are a sales agent...",
      "temperature": 0.7
    },
    "support": {
      "provider": "gemini",
      "systemPrompt": "You are a support agent...",
      "temperature": 0.5
    },
    "vip": {
      "provider": "claude",
      "systemPrompt": "You are a VIP concierge...",
      "temperature": 0.6
    }
  },
  "routing": {
    "byNumber": {
      "+60111111111": "vip",
      "+60122222222": "vip"
    },
    "byKeyword": {
      "price|buy|quote": "sales",
      "help|issue|problem": "support"
    },
    "default": "sales"
  },
  "channels": {
    "whatsapp": { "enabled": true },
    "telegram": { "enabled": true }
  }
}
```

---

**MULTI-AGENT = SPECIALIZED, SCALABLE AUTOMATION 🚀**
