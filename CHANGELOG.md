# Changelog

## 0.1.2 (2026-12-27)
- Renamed internal variables the Claude directory scanner misread as a credential (`key` → `leverName`, `$()` money helper → `money()`). No change to the math.

## 0.1.1 (2026-12-27)
- Plugin moved to `plugins/istep-tax-planner/` and renamed `istep-tax-planner` for the Claude plugin directory. Install with `/plugin install istep-tax-planner@istep-tax`.
- Skill settings (frontmatter) rewritten as plain quoted lines.

## 0.1.0 (2026-12-27)
- First release: the `tax-refund-estimator` skill.
- Federal engine for tax years 2025 and 2026 (IRS Rev. Proc. 2024-40 and 2025-32), all filing statuses, including the 2025 tax law changes: tips, overtime, senior and car-loan deductions, the $40,000 SALT cap, the 2026 charity rules.
- Capital gains and qualified dividends (with 25% unrecaptured section 1250 gain), self-employment tax, QBI deduction, 0.9% Medicare and 3.8% investment income taxes, child tax credit, simplified AMT, Social Security taxability.
- Generic state model, with South Carolina (2025 and the new 2026 law) and North Carolina worked out.
- Self-check: re-creates last year's return before forecasting.
- One-page iStep-styled calculator with nine levers, the bracket ladder and "what it takes to drop a bracket".
