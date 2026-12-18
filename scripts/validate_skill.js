#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
