# 🔄 AUTOMATION WORKFLOWS

**Complete n8n/Make Workflow Templates**

---

## 🎯 WHAT IS WORKFLOW AUTOMATION?

```
BEFORE AUTOMATION:
Manual task → Manual task → Manual task → Done
⏱️ 2 hours

AFTER AUTOMATION:
Trigger → Auto → Auto → Auto → Done
⏱️ 0 minutes (runs by itself!)
```

---

## 🛠️ TOOLS

| Tool | Best For | Cost |
|------|----------|------|
| n8n | Self-hosted, developer-friendly | Free (self-host) |
| Make.com | Visual, no-code | Free tier available |
| Zapier | Most integrations | Free tier available |
| Power Automate | Microsoft ecosystem | Included in M365 |

---

## 📋 ESSENTIAL WORKFLOWS

### 1. New Lead → WhatsApp Notification

```
TRIGGER: New form submission

FLOW:
1. Form submitted (Google Forms/Typeform)
2. Add to Google Sheets
3. Add to CRM (HubSpot/Notion)
4. Send WhatsApp notification to sales
5. Send auto-reply email to lead

NOTIFICATIONS:
WhatsApp: "🔔 New Lead!
Name: {{name}}
Email: {{email}}
Phone: {{phone}}
Interest: {{interest}}"
```

### 2. Invoice → Auto Payment Reminder

```
TRIGGER: Invoice due in 3 days

FLOW:
1. Check unpaid invoices
2. Filter: due_date = 3 days from now
3. Send WhatsApp reminder
4. If still unpaid at due date, send email
5. If 7 days overdue, notify sales team

MESSAGE:
"Hi {{name}}, friendly reminder - Invoice #{{invoice_id}} for RM{{amount}} is due on {{due_date}}.

Pay here: {{payment_link}}

Thanks! 🙏"
```

### 3. Social Media Auto-Post

```
TRIGGER: Schedule (daily 9AM, 2PM, 7PM)

FLOW:
1. Get content from Content Calendar (Notion/Sheets)
2. Filter: scheduled_date = today
3. Format for each platform
4. Post to:
   - Twitter/X
   - LinkedIn
   - Facebook
   - Instagram
5. Update status to "Posted"

CONTENT SOURCES:
├── Notion database
├── Google Sheets
├── Airtable
└── Buffer/Hootsuite
```

### 4. Customer Onboarding Sequence

```
TRIGGER: New customer signup

FLOW:
Day 0:
├── Add to customer database
├── Send welcome email
├── Send WhatsApp welcome
└── Assign to success manager

Day 1:
└── Send getting started guide

Day 3:
└── Check usage, send tips

Day 7:
└── Ask for feedback

Day 14:
└── NPS survey

Day 30:
└── Check-in email
```

### 5. Content Repurposing Pipeline

```
TRIGGER: New blog post published

FLOW:
1. Extract blog content
2. Generate tweet thread (AI)
3. Generate LinkedIn post (AI)
4. Generate Instagram caption (AI)
5. Create carousel slides (Canva)
6. Schedule all posts
7. Add to content tracker

OUTPUT:
1 blog → 
├── 1 Twitter thread
├── 1 LinkedIn post
├── 1 Instagram post
├── 1 Facebook post
└── 5-8 carousel slides
```

### 6. Weekly Report Generator

```
TRIGGER: Every Friday 5PM

FLOW:
1. Collect data:
   - Sales numbers (CRM)
   - Website traffic (Analytics)
   - Social stats (Buffer)
   - Support tickets (Zendesk)
2. Generate report (template)
3. Create charts
4. Send to team (Email/Slack)

REPORT INCLUDES:
├── Revenue this week
├── New leads
├── Conversion rate
├── Top traffic sources
├── Support ticket summary
└── Key wins/challenges
```

### 7. Review Request Automation

```
TRIGGER: Order delivered (status change)

FLOW:
1. Wait 3 days after delivery
2. Send WhatsApp: "Happy with order?"
3. If reply = positive:
   └── Send review link (Google/FB)
4. If reply = negative:
   └── Escalate to support
5. Add to review tracker

MESSAGE:
"Hi {{name}}! 

Harap barang dah sampai dengan selamat 📦

Kalau satisfied, appreciate sangat kalau boleh tinggalkan review:
👉 {{review_link}}

Terima kasih! 🙏"
```

### 8. Competitor Monitoring

```
TRIGGER: Daily 8AM

FLOW:
1. Check competitor websites (changes)
2. Check competitor social (new posts)
3. Check competitor pricing
4. Check Google Alerts
5. Compile digest
6. Send to strategy team

MONITOR:
├── Pricing changes
├── New features
├── Blog posts
├── Social campaigns
├── Job postings (growth signals)
└── Press mentions
```

---

## 🔧 n8n WORKFLOW TEMPLATES

### Installation

```bash
# Docker (Recommended)
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n

# npm
npm install n8n -g
n8n start
```

### Basic Workflow Structure

```json
{
  "name": "Lead Notification",
  "nodes": [
    {
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "position": [250, 300],
      "parameters": {
        "httpMethod": "POST",
        "path": "new-lead"
      }
    },
    {
      "name": "Google Sheets",
      "type": "n8n-nodes-base.googleSheets",
      "position": [450, 300],
      "parameters": {
        "operation": "append",
        "sheetId": "YOUR_SHEET_ID"
      }
    },
    {
      "name": "WhatsApp",
      "type": "n8n-nodes-base.openClaw",
      "position": [650, 300],
      "parameters": {
        "message": "New lead: {{$json.name}}"
      }
    }
  ]
}
```

---

## 📊 WORKFLOW METRICS

| Workflow | Runs/Week | Time Saved | Value |
|----------|-----------|------------|-------|
| Lead notification | 50 | 2 min/lead | 100 min |
| Payment reminders | 20 | 5 min/invoice | 100 min |
| Social posting | 21 | 10 min/post | 210 min |
| Onboarding emails | 10 | 15 min/customer | 150 min |
| Reports | 1 | 2 hours | 120 min |
| **TOTAL** | | | **680 min/week** |

**= 11+ hours saved per week! 🎉**

---

## 🚨 ERROR HANDLING

### Retry Logic

```
ON ERROR:
├── Retry 1: Wait 1 minute
├── Retry 2: Wait 5 minutes
├── Retry 3: Wait 15 minutes
└── After 3 fails: Notify admin
```

### Alert System

```
CRITICAL ERRORS:
├── Payment workflow fails
├── Customer data not syncing
└── Website monitoring down

Send to:
├── WhatsApp (urgent)
├── Email (backup)
└── Slack #alerts
```

---

## ✅ AUTOMATION CHECKLIST

```
WEEK 1 - FOUNDATION:
[ ] Set up n8n/Make account
[ ] Connect Google Sheets
[ ] Connect email
[ ] First test workflow

WEEK 2 - CORE WORKFLOWS:
[ ] Lead notification
[ ] Payment reminders
[ ] Email sequences

WEEK 3 - MARKETING:
[ ] Social media posting
[ ] Content repurposing
[ ] Review requests

WEEK 4 - OPERATIONS:
[ ] Weekly reports
[ ] Customer onboarding
[ ] Error monitoring
```

---

**AUTOMATE ONCE, BENEFIT FOREVER! 🤖**
