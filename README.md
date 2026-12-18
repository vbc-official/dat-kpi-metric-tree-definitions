# Designing Unambiguous North-Star KPI Trees and Metric Dictionaries (Thiết kế cây chỉ số KPI North-Star và từ điển thước đo chuẩn hóa)

> **Category / Danh mục:** Data Analytics & Spreadsheets | **Repository:** `vbc-official/dat-kpi-metric-tree-definitions` | **License:** MIT

- **EN:** Constructs mathematically sound KPI driver trees and standardized metric dictionaries so teams share exact definitions, grain, denominators, and ownership across BI tools.
- **VI:** **Thiết kế cây chỉ số KPI North-Star và từ điển thước đo chuẩn hóa** - Xây dựng cây động lực KPI chặt chẽ về mặt toán học cùng từ điển chỉ số chuẩn để các đội ngũ dùng chung định nghĩa, độ chi tiết, mẫu số và quyền sở hữu trên mọi công cụ BI.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Designing Unambiguous North-Star KPI Trees and Metric Dictionaries** (**Thiết kế cây chỉ số KPI North-Star và từ điển thước đo chuẩn hóa**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Multiple teams report conflicting numbers for the same metric name (e.g., Active Users, Churn, or Gross Margin).
- Aligning product, growth, and finance teams around a North-Star metric and its decomposable operational levers.
- Establishing a governed metric catalog before building dbt models or executive dashboards.

**Sample Prompts (EN / VI):**
- *"Use `dat-kpi-metric-tree-definitions` to execute Designing Unambiguous North-Star KPI Trees and Metric Dictionaries for my current project."*
- *"Áp dụng skill `dat-kpi-metric-tree-definitions` (Thiết kế cây chỉ số KPI North-Star và từ điển thước đo chuẩn hóa) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Designing Unambiguous North-Star KPI Trees and Metric Dictionaries."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Every node in a KPI tree must decompose mathematically (additive sums or multiplicative ratios) from parent to children.
- A metric definition is incomplete without numerator, denominator, grain, filters/exclusions, and time window.
- Pair every growth/efficiency metric with a counter-metric (guardrail) to prevent gaming.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Business Model & Goal** | Core value loop (e.g., B2B SaaS, marketplace, e-commerce) and primary North-Star objective. |
| **Existing Metric Conflicts** | Current KPIs with inconsistent definitions or unclear ownership. |
| **Available Data Entities** | Core tables/events available in the warehouse (users, orders, subscriptions, sessions). |
| **Stakeholder Teams** | Teams consuming the metrics (Product, Marketing, Finance, Ops). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Business Model & Goal": "<Core value loop (e.g., B2B SaaS, marketplace, e->",
  "Existing Metric Conflicts": "<Current KPIs with inconsistent definitions or un>",
  "Available Data Entities": "<Core tables/events available in the warehouse (u>",
  "Stakeholder Teams": "<Teams consuming the metrics (Product, Marketing,>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Select and Bound the North-Star Metric
  - Choose a North-Star metric that captures delivered customer value and correlates with long-term revenue.
  - Define its exact unit, cadence (weekly/monthly), and exclusions (test accounts, refunded orders).

### Step 2: Decompose into Mathematical Driver Tree
  - Break the North-Star into multiplicative or additive Level-1 and Level-2 drivers (e.g., Revenue = Active Buyers * Orders/Buyer * AOV).
  - Verify every branch is mutually exclusive and collectively exhaustive (MECE) where additive.

### Step 3: Author Standardized Metric Dictionary
  - For each metric, document: Official Name, Formula, Numerator, Denominator, Grain, Source Table, Filters, and Owner.
  - Explicitly list edge cases (e.g., how partial refunds, free trials, or paused subscriptions are treated).

### Step 4: Assign Counter-Metrics and Guardrails
  - Pair volume/conversion targets with quality or margin guardrails (e.g., Conversion Rate paired with Refund Rate and CAC).
  - Define acceptable threshold bands for each guardrail.

### Step 5: Validate Against Sample Data
  - Write a reference SQL or formula check confirming child drivers multiply/sum to the parent North-Star.
  - Publish the dictionary for stakeholder sign-off.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- E-commerce Revenue Tree: GMV = Traffic * Conversion_Rate * Orders_per_Buyer * AOV; Net_Revenue = GMV - Discounts - Refunds.
- SaaS ARR Tree: Ending_ARR = Starting_ARR + New_ARR + Expansion_ARR - Contraction_ARR - Churned_ARR.
- Every ratio metric MUST specify whether it is user-weighted or event-weighted.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Building a 'KPI tree' of loosely related metrics that do not mathematically roll up to the parent.
- [!] Leaving edge cases (tax, shipping, internal accounts, currency conversion) undocumented.
- [!] Tracking vanity cumulative totals ('total signups all-time') instead of active or retained cohort metrics.

### Verification Checklist
- [ ] Visual/text KPI driver tree showing exact mathematical relationships from North-Star to L2 levers.
- [ ] Complete Metric Dictionary table (Name, Formula, Grain, Source, Exclusions, Guardrail, Owner).
- [ ] Edge-case resolution log for refunds, trials, bots, and timezones.
- [ ] Reference reconciliation formula proving parent = f(children).

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/dat-kpi-metric-tree-definitions.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\dat-kpi-metric-tree-definitions` (Windows) or `~/.gemini/config/plugins/dat-kpi-metric-tree-definitions` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/dat-kpi-metric-tree-definitions/` into `.agents/skills/dat-kpi-metric-tree-definitions` or `.claude/skills/dat-kpi-metric-tree-definitions`.

### Repository Layout / Cấu trúc tệp
```text
dat-kpi-metric-tree-definitions/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/dat-kpi-metric-tree-definitions/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
