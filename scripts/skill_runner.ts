import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
