# ⏰ CRON JOBS SETUP

**Scheduled Tasks & Automation Configuration**

---

## 🎯 WHAT ARE CRON JOBS?

```
CRON = SCHEDULED AUTOMATED TASKS

Examples:
├── 🗓️ Send daily reports at 9 AM
├── 🔄 Backup database every night
├── 📧 Send weekly newsletter on Monday
├── 🧹 Clean temp files every hour
└── 📊 Generate analytics at month end
```

---

## 📋 CRON SYNTAX

```
* * * * * command
│ │ │ │ │
│ │ │ │ └── Day of week (0-7, 0 and 7 are Sunday)
│ │ │ └──── Month (1-12)
│ │ └────── Day of month (1-31)
│ └──────── Hour (0-23)
└────────── Minute (0-59)
```

### Common Patterns

| Schedule | Cron | Example |
|----------|------|---------|
| Every minute | `* * * * *` | Health checks |
| Every hour | `0 * * * *` | Log rotation |
| Every day at 9 AM | `0 9 * * *` | Daily reports |
| Every Monday 9 AM | `0 9 * * 1` | Weekly tasks |
| Every 1st of month | `0 9 1 * *` | Monthly reports |
| Every 15 minutes | `*/15 * * * *` | Frequent checks |

---

## 🖥️ PLATFORM-SPECIFIC SETUP

### Linux/Mac (crontab)

```bash
# Edit crontab
crontab -e

# List current jobs
crontab -l

# Example entries:
# Daily backup at 2 AM
0 2 * * * /home/user/scripts/backup.sh

# Every 5 minutes - health check
*/5 * * * * curl -s https://api.site.com/health

# Monday 9 AM - weekly report
0 9 * * 1 node /home/user/scripts/weekly-report.js
```

### Windows (Task Scheduler)

```powershell
# Create scheduled task
schtasks /create /tn "DailyBackup" /tr "C:\scripts\backup.bat" /sc daily /st 02:00

# List tasks
schtasks /query

# Delete task
schtasks /delete /tn "DailyBackup" /f
```

### Node.js (node-cron)

```javascript
// Install: npm install node-cron
const cron = require('node-cron');

// Every minute
cron.schedule('* * * * *', () => {
  console.log('Running every minute');
});

// Every day at 9 AM
cron.schedule('0 9 * * *', () => {
  sendDailyReport();
});

// Every Monday at 9 AM
cron.schedule('0 9 * * 1', () => {
  sendWeeklyReport();
});
```

### PM2 Ecosystem

```javascript
// ecosystem.config.js
module.exports = {
  apps: [{
    name: 'daily-report',
    script: './scripts/daily-report.js',
    cron_restart: '0 9 * * *',
    autorestart: false
  }, {
    name: 'backup',
    script: './scripts/backup.js',
    cron_restart: '0 2 * * *',
    autorestart: false
  }]
};

// Start with PM2
// pm2 start ecosystem.config.js
```

---

## 📋 ESSENTIAL CRON JOBS

### 1. Database Backup

```bash
# crontab entry
0 2 * * * /scripts/db-backup.sh >> /logs/backup.log 2>&1

# db-backup.sh
#!/bin/bash
DATE=$(date +%Y%m%d)
BACKUP_DIR="/backups"

# PostgreSQL
pg_dump -U user database > $BACKUP_DIR/db-$DATE.sql

# Compress
gzip $BACKUP_DIR/db-$DATE.sql

# Delete backups older than 7 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete

# Upload to cloud (optional)
aws s3 cp $BACKUP_DIR/db-$DATE.sql.gz s3://backups/
```

### 2. Daily Report Email

```javascript
// daily-report.js
const nodemailer = require('nodemailer');
const db = require('./db');

async function sendDailyReport() {
  const stats = await db.getDailyStats();
  
  const report = `
    📊 Daily Report - ${new Date().toLocaleDateString()}
    
    New Users: ${stats.newUsers}
    Revenue: RM${stats.revenue}
    Orders: ${stats.orders}
    Support Tickets: ${stats.tickets}
  `;
  
  await sendEmail({
    to: 'team@company.com',
    subject: '📊 Daily Report',
    text: report
  });
}

sendDailyReport();
```

### 3. Health Check Monitor

```bash
# Every 5 minutes
*/5 * * * * /scripts/health-check.sh

# health-check.sh
#!/bin/bash
SITE="https://yoursite.com/health"
STATUS=$(curl -s -o /dev/null -w "%{http_code}" $SITE)

if [ $STATUS -ne 200 ]; then
  curl -X POST "https://api.telegram.org/botTOKEN/sendMessage" \
    -d "chat_id=CHAT_ID" \
    -d "text=⚠️ Site is DOWN! Status: $STATUS"
fi
```

### 4. Log Rotation

```bash
# Daily at midnight
0 0 * * * /scripts/rotate-logs.sh

# rotate-logs.sh
#!/bin/bash
LOG_DIR="/var/log/app"
DATE=$(date +%Y%m%d)

# Compress logs
gzip $LOG_DIR/*.log

# Move to archive
mv $LOG_DIR/*.gz $LOG_DIR/archive/

# Delete old logs (30 days)
find $LOG_DIR/archive -mtime +30 -delete
```

### 5. Cache Clear

```bash
# Every hour
0 * * * * /scripts/clear-cache.sh

# clear-cache.sh
#!/bin/bash
# Clear Redis cache (if applicable)
redis-cli FLUSHDB

# Clear temp files
rm -rf /tmp/app-cache/*

# Clear CDN cache (if applicable)
curl -X POST "https://api.cloudflare.com/..." \
  -H "Authorization: Bearer TOKEN" \
  -d '{"purge_everything":true}'
```

### 6. Invoice Reminders

```javascript
// invoice-reminders.js - Run daily at 9 AM
const db = require('./db');
const whatsapp = require('./whatsapp');

async function sendReminders() {
  // Get invoices due in 3 days
  const invoices = await db.getInvoicesDueSoon(3);
  
  for (const invoice of invoices) {
    await whatsapp.send(invoice.phone, 
      `Hi ${invoice.name}, reminder: Invoice #${invoice.id} ` +
      `(RM${invoice.amount}) is due on ${invoice.dueDate}.`
    );
  }
}

sendReminders();
```

### 7. Social Media Posting

```javascript
// social-post.js - 3x daily
const notion = require('./notion');
const twitter = require('./twitter');
const linkedin = require('./linkedin');

async function postScheduled() {
  // Get today's scheduled content
  const posts = await notion.getScheduledPosts(new Date());
  
  for (const post of posts) {
    if (post.platforms.includes('twitter')) {
      await twitter.post(post.content);
    }
    if (post.platforms.includes('linkedin')) {
      await linkedin.post(post.content);
    }
    
    // Mark as posted
    await notion.updateStatus(post.id, 'Posted');
  }
}

postScheduled();
```

### 8. Weekly Analytics

```javascript
// weekly-analytics.js - Every Monday 9 AM
const analytics = require('./analytics');
const email = require('./email');

async function sendWeeklyAnalytics() {
  const data = await analytics.getWeeklyData();
  
  const report = {
    period: `${data.startDate} - ${data.endDate}`,
    visitors: data.visitors,
    pageViews: data.pageViews,
    topPages: data.topPages,
    sources: data.sources,
    conversions: data.conversions
  };
  
  await email.sendReport('Weekly Analytics', report);
}

sendWeeklyAnalytics();
```

---

## 📊 CRON JOB SCHEDULE

| Job | Schedule | Time (MY) | Purpose |
|-----|----------|-----------|---------|
| Health check | */5* ** * | Every 5 min | Uptime monitor |
| Cache clear | 0 ** ** | Every hour | Performance |
| Log rotation | 0 0 ** * | 12:00 AM | Maintenance |
| DB backup | 0 2 ** * | 2:00 AM | Data safety |
| Daily report | 0 9 ** * | 9:00 AM | Team update |
| Social post | 0 9,14,19 ** * | 9AM, 2PM, 7PM | Marketing |
| Invoice reminder | 0 10 ** * | 10:00 AM | Collections |
| Weekly analytics | 0 9 ** 1 | Monday 9 AM | Insights |
| Monthly report | 0 9 1 ** | 1st of month | Review |

---

## 🔧 MONITORING CRON JOBS

### Logging

```bash
# Add logging to every cron job
0 9 * * * /scripts/job.sh >> /logs/job.log 2>&1
```

### Monitoring Services

| Service | Purpose | Cost |
|---------|---------|------|
| Cronitor | Cron monitoring | Free tier |
| Healthchecks.io | Dead man's switch | Free tier |
| Better Uptime | Full monitoring | Free tier |

### Healthchecks.io Pattern

```bash
# Notify healthchecks when job runs
0 2 * * * /scripts/backup.sh && curl -fsS --retry 3 https://hc-ping.com/YOUR-UUID
```

---

## 🚨 TROUBLESHOOTING

### Job Not Running?

```bash
# Check cron service
systemctl status cron

# Check cron logs
grep CRON /var/log/syslog

# Check permissions
chmod +x /scripts/job.sh

# Check path
which node  # Add full path in crontab
```

### Common Issues

| Problem | Solution |
|---------|----------|
| Environment variables missing | Source .env in script |
| Path not found | Use full paths |
| Permission denied | chmod +x script |
| Email not sending | Check MAILTO variable |

---

**SET IT AND FORGET IT! ⏰**
