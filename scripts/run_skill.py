#!/usr/bin/env python3
"""Python runner and input validator for dat-kpi-metric-tree-definitions."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "207",
  "slug": "dat-kpi-metric-tree-definitions",
  "title": "Designing Unambiguous North-Star KPI Trees and Metric Dictionaries",
  "description": "Constructs mathematically sound KPI driver trees and standardized metric dictionaries so teams share exact definitions, grain, denominators, and ownership across BI tools.",
  "category": "Data Analytics & Spreadsheets",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Business Model & Goal",
      "detail": "Core value loop (e.g., B2B SaaS, marketplace, e-commerce) and primary North-Star objective."
    },
    {
      "field": "Existing Metric Conflicts",
      "detail": "Current KPIs with inconsistent definitions or unclear ownership."
    },
    {
      "field": "Available Data Entities",
      "detail": "Core tables/events available in the warehouse (users, orders, subscriptions, sessions)."
    },
    {
      "field": "Stakeholder Teams",
      "detail": "Teams consuming the metrics (Product, Marketing, Finance, Ops)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Select and Bound the North-Star Metric",
      "actions": [
        "Choose a North-Star metric that captures delivered customer value and correlates with long-term revenue.",
        "Define its exact unit, cadence (weekly/monthly), and exclusions (test accounts, refunded orders)."
      ]
    },
    {
      "stepTitle": "Decompose into Mathematical Driver Tree",
      "actions": [
        "Break the North-Star into multiplicative or additive Level-1 and Level-2 drivers (e.g., Revenue = Active Buyers * Orders/Buyer * AOV).",
        "Verify every branch is mutually exclusive and collectively exhaustive (MECE) where additive."
      ]
    },
    {
      "stepTitle": "Author Standardized Metric Dictionary",
      "actions": [
        "For each metric, document: Official Name, Formula, Numerator, Denominator, Grain, Source Table, Filters, and Owner.",
        "Explicitly list edge cases (e.g., how partial refunds, free trials, or paused subscriptions are treated)."
      ]
    },
    {
      "stepTitle": "Assign Counter-Metrics and Guardrails",
      "actions": [
        "Pair volume/conversion targets with quality or margin guardrails (e.g., Conversion Rate paired with Refund Rate and CAC).",
        "Define acceptable threshold bands for each guardrail."
      ]
    },
    {
      "stepTitle": "Validate Against Sample Data",
      "actions": [
        "Write a reference SQL or formula check confirming child drivers multiply/sum to the parent North-Star.",
        "Publish the dictionary for stakeholder sign-off."
      ]
    }
  ],
  "rules": [
    "E-commerce Revenue Tree: GMV = Traffic * Conversion_Rate * Orders_per_Buyer * AOV; Net_Revenue = GMV - Discounts - Refunds.",
    "SaaS ARR Tree: Ending_ARR = Starting_ARR + New_ARR + Expansion_ARR - Contraction_ARR - Churned_ARR.",
    "Every ratio metric MUST specify whether it is user-weighted or event-weighted."
  ],
  "pitfalls": [
    "Building a 'KPI tree' of loosely related metrics that do not mathematically roll up to the parent.",
    "Leaving edge cases (tax, shipping, internal accounts, currency conversion) undocumented.",
    "Tracking vanity cumulative totals ('total signups all-time') instead of active or retained cohort metrics."
  ],
  "checklist": [
    "Visual/text KPI driver tree showing exact mathematical relationships from North-Star to L2 levers.",
    "Complete Metric Dictionary table (Name, Formula, Grain, Source, Exclusions, Guardrail, Owner).",
    "Edge-case resolution log for refunds, trials, bots, and timezones.",
    "Reference reconciliation formula proving parent = f(children)."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
