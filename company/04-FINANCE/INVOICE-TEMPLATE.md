# 🧾 PROFESSIONAL INVOICE TEMPLATES

**Template Invoice Lengkap Untuk Bisnes Malaysia**

---

## 📝 STANDARD INVOICE TEMPLATE

### Template 1: Basic Invoice

```
┌─────────────────────────────────────────────────────────────┐
│                         INVOICE                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  [YOUR COMPANY LOGO]                                        │
│                                                              │
│  NIAGAHUB DIGITAL SDN BHD                                   │
│  SSM No: 12345678-X                                         │
│  No. 123, Jalan Bisnes 1                                    │
│  Taman Usahawan, 43000 Kajang                               │
│  Selangor, Malaysia                                         │
│  Tel: 03-1234 5678                                          │
│  Email: invoice@niagahub.com                                │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  INVOICE TO:                         INVOICE #: INV-2026-001│
│  ─────────────                       DATE: 02/02/2026       │
│  Client Name                         DUE DATE: 16/02/2026   │
│  Company Name                                                │
│  Address Line 1                      PAYMENT TERMS: 14 Days │
│  Address Line 2                                              │
│  Phone: 012-345 6789                                        │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  NO │ DESCRIPTION              │ QTY │ UNIT PRICE │  AMOUNT │
│  ───┼──────────────────────────┼─────┼────────────┼─────────│
│  1  │ Website Development      │  1  │ RM 5,000   │ RM 5,000│
│  2  │ Logo Design              │  1  │ RM 1,500   │ RM 1,500│
│  3  │ Social Media Setup       │  3  │ RM   500   │ RM 1,500│
│  4  │ Monthly Maintenance      │  1  │ RM   500   │ RM   500│
│  ───┼──────────────────────────┼─────┼────────────┼─────────│
│                                                              │
│                                        SUBTOTAL: RM 8,500.00│
│                                        SST (6%):  RM   510.00│
│                                        ──────────────────────│
│                                        TOTAL:    RM 9,010.00│
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  PAYMENT DETAILS:                                           │
│  ─────────────────                                          │
│  Bank: Maybank                                              │
│  Account Name: NiagaHub Digital Sdn Bhd                     │
│  Account Number: 1234 5678 9012                             │
│                                                              │
│  OR                                                          │
│                                                              │
│  QR Code:  [DUITNOW QR]                                     │
│  DuitNow ID: niagahub@duitnow                               │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  TERMS & CONDITIONS:                                        │
│  1. Payment due within 14 days from invoice date            │
│  2. Late payment subject to 1.5% monthly interest           │
│  3. Bank charges (if any) to be borne by client             │
│                                                              │
│  Thank you for your business! 🙏                            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 📄 HTML INVOICE TEMPLATE

### Copy-Paste Ready

```html
<!DOCTYPE html>
<html lang="ms">
<head>
    <meta charset="UTF-8">
    <title>Invoice - NiagaHub</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Segoe UI', Tahoma, sans-serif;
            font-size: 14px;
            color: #333;
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
        }
        .invoice-header {
            display: flex;
            justify-content: space-between;
            margin-bottom: 40px;
            padding-bottom: 20px;
            border-bottom: 3px solid #2563eb;
        }
        .company-info h1 {
            color: #2563eb;
            font-size: 28px;
            margin-bottom: 10px;
        }
        .company-info p {
            color: #666;
            line-height: 1.6;
        }
        .invoice-details {
            text-align: right;
        }
        .invoice-details h2 {
            font-size: 32px;
            color: #2563eb;
            margin-bottom: 10px;
        }
        .invoice-meta {
            display: flex;
            justify-content: space-between;
            margin-bottom: 30px;
        }
        .bill-to h3 {
            color: #2563eb;
            margin-bottom: 10px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        th {
            background: #2563eb;
            color: white;
            padding: 12px;
            text-align: left;
        }
        td {
            padding: 12px;
            border-bottom: 1px solid #eee;
        }
        tr:nth-child(even) {
            background: #f9fafb;
        }
        .amount {
            text-align: right;
        }
        .totals {
            width: 300px;
            margin-left: auto;
        }
        .totals tr td {
            padding: 8px 12px;
        }
        .totals .total-row {
            font-size: 18px;
            font-weight: bold;
            background: #2563eb;
            color: white;
        }
        .payment-info {
            background: #f0f9ff;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 20px;
        }
        .payment-info h3 {
            color: #2563eb;
            margin-bottom: 10px;
        }
        .footer {
            text-align: center;
            color: #666;
            padding-top: 20px;
            border-top: 1px solid #eee;
        }
        @media print {
            body { padding: 20px; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>
    <div class="invoice-header">
        <div class="company-info">
            <h1>NIAGAHUB DIGITAL</h1>
            <p>
                SSM: 12345678-X<br>
                No. 123, Jalan Bisnes 1<br>
                43000 Kajang, Selangor<br>
                Tel: 03-1234 5678<br>
                Email: invoice@niagahub.com
            </p>
        </div>
        <div class="invoice-details">
            <h2>INVOICE</h2>
            <p><strong>Invoice #:</strong> INV-2026-001</p>
            <p><strong>Date:</strong> 02 February 2026</p>
            <p><strong>Due Date:</strong> 16 February 2026</p>
        </div>
    </div>

    <div class="invoice-meta">
        <div class="bill-to">
            <h3>BILL TO:</h3>
            <p>
                <strong>Client Name</strong><br>
                Company Sdn Bhd<br>
                Address Line 1<br>
                Address Line 2<br>
                Tel: 012-345 6789
            </p>
        </div>
    </div>

    <table>
        <thead>
            <tr>
                <th>No</th>
                <th>Description</th>
                <th>Qty</th>
                <th class="amount">Unit Price</th>
                <th class="amount">Amount</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>Website Development</td>
                <td>1</td>
                <td class="amount">RM 5,000.00</td>
                <td class="amount">RM 5,000.00</td>
            </tr>
            <tr>
                <td>2</td>
                <td>Logo Design</td>
                <td>1</td>
                <td class="amount">RM 1,500.00</td>
                <td class="amount">RM 1,500.00</td>
            </tr>
            <tr>
                <td>3</td>
                <td>Social Media Setup</td>
                <td>3</td>
                <td class="amount">RM 500.00</td>
                <td class="amount">RM 1,500.00</td>
            </tr>
        </tbody>
    </table>

    <table class="totals">
        <tr>
            <td>Subtotal:</td>
            <td class="amount">RM 8,000.00</td>
        </tr>
        <tr>
            <td>SST (6%):</td>
            <td class="amount">RM 480.00</td>
        </tr>
        <tr class="total-row">
            <td>TOTAL:</td>
            <td class="amount">RM 8,480.00</td>
        </tr>
    </table>

    <div class="payment-info">
        <h3>💳 Payment Details:</h3>
        <p>
            <strong>Bank:</strong> Maybank<br>
            <strong>Account Name:</strong> NiagaHub Digital Sdn Bhd<br>
            <strong>Account Number:</strong> 1234 5678 9012<br><br>
            <strong>DuitNow ID:</strong> niagahub@duitnow
        </p>
    </div>

    <div class="footer">
        <p>Thank you for your business! 🙏</p>
        <p style="font-size: 12px; margin-top: 10px;">
            Payment due within 14 days. Late payment subject to 1.5% monthly interest.
        </p>
    </div>
</body>
</html>
```

---

## 📱 WHATSAPP INVOICE FORMAT

### Quick Text Invoice

```
*INVOICE - NIAGAHUB DIGITAL*
━━━━━━━━━━━━━━━━━━━━━

📋 *Invoice #:* INV-2026-001
📅 *Date:* 02/02/2026
💳 *Due:* 16/02/2026 (14 days)

━━━━━━━━━━━━━━━━━━━━━

*BILL TO:*
[Client Name]
[Company]

━━━━━━━━━━━━━━━━━━━━━

*ITEMS:*

1️⃣ Website Development
   RM 5,000.00

2️⃣ Logo Design
   RM 1,500.00

3️⃣ Social Media Setup (x3)
   RM 1,500.00

━━━━━━━━━━━━━━━━━━━━━

Subtotal: RM 8,000.00
SST (6%): RM 480.00
━━━━━━━━━━━━━━━━━━━━━
*TOTAL: RM 8,480.00*

━━━━━━━━━━━━━━━━━━━━━

*PAYMENT:*
🏦 Maybank
👤 NiagaHub Digital Sdn Bhd
💳 1234 5678 9012

atau

📱 DuitNow: niagahub@duitnow

━━━━━━━━━━━━━━━━━━━━━

Terima kasih atas kepercayaan anda! 🙏

Sila screenshot payment slip dan reply ke chat ini.
```

---

## 🔢 INVOICE NUMBERING SYSTEM

### Professional System

```
FORMAT: [PREFIX]-[YEAR]-[SEQUENCE]

EXAMPLES:
├── INV-2026-001 (Standard invoice)
├── PRO-2026-001 (Proforma invoice)
├── QUO-2026-001 (Quotation)
├── REC-2026-001 (Receipt)
└── CN-2026-001  (Credit note)

YEARLY RESET:
├── January 1: Restart from 001
├── Continue sequence through year
└── Archive previous year records
```

---

## ✅ INVOICE CHECKLIST

### Before Sending

```
WAJIB ADA:
├── [ ] Company name & SSM
├── [ ] Full address
├── [ ] Invoice number (unique)
├── [ ] Invoice date
├── [ ] Due date
├── [ ] Client details
├── [ ] Item descriptions
├── [ ] Quantities & prices
├── [ ] Subtotal
├── [ ] SST (if registered)
├── [ ] Total amount
├── [ ] Payment details
└── [ ] Terms & conditions

OPTIONAL:
├── [ ] Company logo
├── [ ] QR code payment
├── [ ] Notes/messages
└── [ ] Authorized signature
```

---

## 📊 INVOICE TRACKING

### Simple Spreadsheet

```
COLUMNS NEEDED:
├── Invoice # 
├── Date
├── Client Name
├── Amount
├── Status (Pending/Paid/Overdue)
├── Due Date
├── Payment Date
├── Payment Method
└── Notes

STATUS COLORS:
├── 🟢 Paid
├── 🟡 Pending
├── 🔴 Overdue
└── 🔵 Partial
```

---

**PROFESSIONAL INVOICE = PROFESSIONAL BUSINESS**
