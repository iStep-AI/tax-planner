<p align="center">
  <img src="assets/banner.png" alt="iStep Tax Planner: see your tax refund before you file" width="100%">
</p>

<p align="center">
  <a href="https://istep-ai.github.io/tax-planner/"><b>Try the live demo</b></a> ·
  <a href="#install">Install</a> ·
  <a href="#the-levers">The levers</a> ·
  <a href="#how-accurate-is-it">Accuracy</a> ·
  <a href="https://istep.dev">iStep</a>
</p>

<p align="center">
  <a href="https://github.com/iStep-AI/tax-planner/actions/workflows/test.yml"><img src="https://github.com/iStep-AI/tax-planner/actions/workflows/test.yml/badge.svg" alt="tests"></a>
  <img src="https://img.shields.io/badge/tax%20years-2025%20%7C%202026-C6FF3D?labelColor=07080B" alt="tax years 2025 and 2026">
  <img src="https://img.shields.io/badge/Claude-skill-C6FF3D?labelColor=07080B" alt="Claude skill">
  <img src="https://img.shields.io/badge/OpenClaw-ClawHub-C6FF3D?labelColor=07080B" alt="OpenClaw ClawHub">
  <img src="https://img.shields.io/badge/license-MIT-C6FF3D?labelColor=07080B" alt="MIT license">
</p>

# iStep Tax Planner

**Know your refund before you file, and see what moves it.**

Give Claude last year's tax return and answer a few questions about this year. You get a one-page calculator for your 2026 federal and state refund, with levers you can drag: put more in your 401(k), fund your HSA, spend on your business, convert to a Roth, sell some stock. The refund updates as you move them. It also shows your tax bracket, what it would take to drop one, and what that would really cost you.

<p align="center">
  <img src="assets/demo.gif" alt="Dragging the 401(k), HSA, business spending and Roth conversion levers updates the refund and the tax bracket" width="88%">
</p>

## How it works

1. **Share last year's return.** A PDF from your tax software or preparer, or photos. Claude reads the numbers.
2. **Claude proves the math first.** It re-creates last year's return and checks it against what you actually filed, line by line. If it doesn't match, it finds out why before going further.
3. **Answer a few questions about this year.** Pay, kids, retirement savings, side business, big one-offs. "Same as last year" works.
4. **Play with the levers.** You get one page that works on a phone, tablet or laptop, even offline.

## The levers

| Lever | What it shows you |
|---|---|
| Extra 401(k) / 403(b) | How much a bigger pre-tax contribution cuts your tax (up to the 2026 limit, with catch-up for 50+) |
| Extra HSA | The family or self-only room you have left, fundable until the April deadline |
| Deductible IRA | What a traditional IRA contribution would save, if you qualify |
| Extra business spending | What spending more on your side business saves, and what it still costs you |
| Business miles | Mileage at the 2026 IRS rate |
| Roth conversion | How much a conversion adds to this year's tax |
| Sell investments | A gain or a harvested loss, taxed at the right capital-gain rate |
| Extra charity | Itemizing or the new non-itemizer deduction, with the 2026 rules |
| Change in pay | A raise, bonus or lost hours, with withholding that follows it |

Plus a **bracket ladder** that shows where you sit, a **"Show me that"** button that jumps to the amount that drops you a bracket, and every assumption editable on the page.

<p align="center"><img src="assets/iphone.png" alt="The estimator on an iPhone" width="300"></p>

## Install

**Claude.ai** (Pro, Max, Team, Enterprise; code execution on)
1. Download `tax-refund-estimator.zip` from the [latest release](https://github.com/iStep-AI/tax-planner/releases/latest).
2. Go to **Settings → Capabilities → Skills → Upload skill** and pick the zip.
3. Start a chat: attach your return and say *"Here's my 2025 return. How much will I get back for 2026?"*

**Claude Code**
```
/plugin marketplace add iStep-AI/tax-planner
/plugin install istep-tax-planner@istep-tax
```

**OpenClaw** (from [ClawHub](https://clawhub.ai))
```
openclaw skills install @istep/tax-refund-estimator
```

**Any agent that reads skills** ([skills.sh](https://skills.sh))
```
npx skills add iStep-AI/tax-planner
```

Needs Node.js and Python 3 where the skill runs (Claude.ai's code execution has both).

## How accurate is it?

- **It checks itself.** Before forecasting, it re-runs your last return under last year's law and shows the comparison on the page. On a real 2025 joint return with wages, tips, overtime, dividends, a property sale, a K-1 loss, a side business and South Carolina tax, it matched the filed federal tax within $1 (IRS rounding) and the state tax exactly.
- **The tax law comes from the IRS.** 2025 and 2026 brackets, standard deductions, capital-gain thresholds, AMT, contribution limits and credits are taken from IRS Rev. Proc. 2024-40 and 2025-32, including the 2025 law changes (no tax on tips and overtime, the senior deduction, car-loan interest, the $40,000 SALT cap, the 2026 charity rules).
- **It's tested.** 34 hand-worked checks (single, married, head of household, self-employed, seniors, kids, dividends, tips, phase-outs, withholding) run on every change, plus a build test. See [`tests/`](tests).

### What's covered
All filing statuses · wages, tips, overtime · interest, dividends, capital gains (with the 25% rate on unrecaptured 1250 gain) · retirement income and Social Security taxability · rental and K-1 income · Schedule C businesses with home office and mileage · self-employment tax · QBI deduction · standard or itemized deductions (medical, SALT, mortgage, charity) · child tax credit · 0.9% Medicare and 3.8% investment income taxes · simplified AMT · one state per household, set up for your state's current law (South Carolina and North Carolina are worked out; for other states Claude asks you for the figures from your own state return).

### Not covered (yet)
Earned Income Credit (the page warns families who may qualify) · education and energy credits · multi-state and part-year returns · estimated-tax penalties · the 2026 itemized-deduction cap for the 37% bracket · specialized-business QBI rules above the income threshold. For those, the estimate is a starting point and a tax preparer has the final word.

## Privacy

Everything runs in your own Claude or OpenClaw session. The calculator is a single HTML file with no network calls, no analytics and nothing loaded from the internet; your numbers stay in your browser. The skill never repeats Social Security or account numbers. See [SECURITY.md](SECURITY.md).

## FAQ

**Is this tax advice?** No. It's an estimate to plan with. A tax professional makes the final call on your return.

**Should I spend money to drop a bracket?** Usually not. Spending $1 to save 22 to 37 cents still costs you money. The tool shows the real out-of-pocket cost so you can decide; the best moves are often the ones that need no spending, like unused 401(k) or HSA room.

**I don't have last year's return.** Claude can build it from a few answers (wages, withholding, filing status, kids, big deductions). It's rougher, and the page says so.

**My state isn't worked out.** Claude asks you for the figures from your own state return (it never browses the web). Without them, the state line is a clearly labeled rough estimate. If something's off, [open a state request](https://github.com/iStep-AI/tax-planner/issues/new?template=state-request.md).

## What's in the repo

```
plugins/istep-tax-planner/   the plugin (this folder is what Claude installs)
  .claude-plugin/plugin.json
  skills/tax-refund-estimator/
    SKILL.md                 how Claude runs it, step by step
    assets/engine.js         the tax math (federal 2025/2026 + generic state)
    assets/template.html     the calculator page (iStep look)
    scripts/check.js         re-creates last year and prints the forecast
    scripts/build.py         builds the one-file page
    references/              data schema, form-by-form extraction guide, state guide
    examples/                a made-up household
tests/                     engine checks + build test
evals/                     Claude skill evals
docs/                      the live demo (GitHub Pages)
```

## Contributing

State rules, credits and fixes are welcome. Run `node tests/engine.test.js && bash tests/build.test.sh` before opening a pull request, and never include real tax data.

---

<p align="center">
  <a href="https://istep.dev"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/istep-wordmark-on-dark.svg"><img src="assets/istep-wordmark-on-light.svg" alt="iStep" height="32"></picture></a><br>
  <sub><b>Innovative solutions to everyday problems.</b><br>Built by <a href="https://istep.dev">iStep</a> in Charleston, SC. MIT licensed.</sub>
</p>
