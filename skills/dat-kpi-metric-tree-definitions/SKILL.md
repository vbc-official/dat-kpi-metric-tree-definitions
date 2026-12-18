---
name: dat-kpi-metric-tree-definitions
description: >-
  Use when: Multiple teams report conflicting numbers for the same metric name (e.g., Active Users, Churn, or Gross Margin). Constructs mathematically sound KPI driver trees and standardized metric dictionaries so teams share exact definitions, grain, denominators, and ownership across BI tools. Produces: Visual/text KPI driver tree showing exact mathematical relationships from North-Star to L2 levers. | Kích hoạt khi cần: Thiết kế cây chỉ số KPI North-Star và từ điển thước đo chuẩn hóa - Xây dựng cây động lực KPI chặt chẽ về mặt toán học cùng từ điển chỉ số chuẩn để các đội ngũ dùng chung định nghĩa, độ chi tiết, mẫu số và quyền sở hữu trên mọi công cụ BI..
---

# Designing Unambiguous North-Star KPI Trees and Metric Dictionaries (Thiết kế cây chỉ số KPI North-Star và từ điển thước đo chuẩn hóa)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Data Analytics & Spreadsheets | **Repository:** `vbc-official/dat-kpi-metric-tree-definitions`
> **VI Summary:** Xây dựng cây động lực KPI chặt chẽ về mặt toán học cùng từ điển chỉ số chuẩn để các đội ngũ dùng chung định nghĩa, độ chi tiết, mẫu số và quyền sở hữu trên mọi công cụ BI.

## 1. When to Use / Khi nào kích hoạt
- Multiple teams report conflicting numbers for the same metric name (e.g., Active Users, Churn, or Gross Margin).
- Aligning product, growth, and finance teams around a North-Star metric and its decomposable operational levers.
- Establishing a governed metric catalog before building dbt models or executive dashboards.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Every node in a KPI tree must decompose mathematically (additive sums or multiplicative ratios) from parent to children.
- A metric definition is incomplete without numerator, denominator, grain, filters/exclusions, and time window.
- Pair every growth/efficiency metric with a counter-metric (guardrail) to prevent gaming.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Business Model & Goal** | Core value loop (e.g., B2B SaaS, marketplace, e-commerce) and primary North-Star objective. |
| **Existing Metric Conflicts** | Current KPIs with inconsistent definitions or unclear ownership. |
| **Available Data Entities** | Core tables/events available in the warehouse (users, orders, subscriptions, sessions). |
| **Stakeholder Teams** | Teams consuming the metrics (Product, Marketing, Finance, Ops). |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- E-commerce Revenue Tree: GMV = Traffic * Conversion_Rate * Orders_per_Buyer * AOV; Net_Revenue = GMV - Discounts - Refunds.
- SaaS ARR Tree: Ending_ARR = Starting_ARR + New_ARR + Expansion_ARR - Contraction_ARR - Churned_ARR.
- Every ratio metric MUST specify whether it is user-weighted or event-weighted.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Building a 'KPI tree' of loosely related metrics that do not mathematically roll up to the parent.
- [!] Leaving edge cases (tax, shipping, internal accounts, currency conversion) undocumented.
- [!] Tracking vanity cumulative totals ('total signups all-time') instead of active or retained cohort metrics.

### Verification Checklist
- [ ] Visual/text KPI driver tree showing exact mathematical relationships from North-Star to L2 levers.
- [ ] Complete Metric Dictionary table (Name, Formula, Grain, Source, Exclusions, Guardrail, Owner).
- [ ] Edge-case resolution log for refunds, trials, bots, and timezones.
- [ ] Reference reconciliation formula proving parent = f(children).
