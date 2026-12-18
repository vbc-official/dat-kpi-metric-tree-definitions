#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="207"
SKILL_SLUG="dat-kpi-metric-tree-definitions"
REPO_URL="https://github.com/vbc-official/dat-kpi-metric-tree-definitions.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Business Model & Goal" "Core value loop (e.g., B2B SaaS, marketplace, e-commerce) and primary North-Star objective."
  printf '  - %s: %s\n' "Existing Metric Conflicts" "Current KPIs with inconsistent definitions or unclear ownership."
  printf '  - %s: %s\n' "Available Data Entities" "Core tables/events available in the warehouse (users, orders, subscriptions, sessions)."
  printf '  - %s: %s\n' "Stakeholder Teams" "Teams consuming the metrics (Product, Marketing, Finance, Ops)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Visual/text KPI driver tree showing exact mathematical relationships from North-Star to L2 levers."
  printf '%s\n' "2. [ ] Complete Metric Dictionary table (Name, Formula, Grain, Source, Exclusions, Guardrail, Owner)."
  printf '%s\n' "3. [ ] Edge-case resolution log for refunds, trials, bots, and timezones."
  printf '%s\n' "4. [ ] Reference reconciliation formula proving parent = f(children)."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
