<#
.SYNOPSIS
PowerShell runner for standalone skill repository dat-kpi-metric-tree-definitions.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/dat-kpi-metric-tree-definitions'
)

$ErrorActionPreference = 'Stop'
$SkillId = '207'
$SkillSlug = 'dat-kpi-metric-tree-definitions'
$RepoUrl = 'https://github.com/vbc-official/dat-kpi-metric-tree-definitions.git'

$RequiredInputs = @(
    @{ Field = 'Business Model & Goal'; Detail = 'Core value loop (e.g., B2B SaaS, marketplace, e-commerce) and primary North-Star objective.' },
    @{ Field = 'Existing Metric Conflicts'; Detail = 'Current KPIs with inconsistent definitions or unclear ownership.' },
    @{ Field = 'Available Data Entities'; Detail = 'Core tables/events available in the warehouse (users, orders, subscriptions, sessions).' },
    @{ Field = 'Stakeholder Teams'; Detail = 'Teams consuming the metrics (Product, Marketing, Finance, Ops).' }
)
$Checklist = @(
    'Visual/text KPI driver tree showing exact mathematical relationships from North-Star to L2 levers.',
    'Complete Metric Dictionary table (Name, Formula, Grain, Source, Exclusions, Guardrail, Owner).',
    'Edge-case resolution log for refunds, trials, bots, and timezones.',
    'Reference reconciliation formula proving parent = f(children).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing Unambiguous North-Star KPI Trees and Metric Dictionaries'
            Category = 'Data Analytics & Spreadsheets'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
