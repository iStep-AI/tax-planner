// Engine tests: synthetic households worked by hand from the IRS 2025/2026 tables (Rev. Proc. 2024-40 / 2025-32).
// Run: node tests/engine.test.js
const E = require('../plugins/istep-tax-planner/skills/tax-refund-estimator/assets/engine.js');
let fail = 0, pass = 0;
const eq = (name, got, want, tol = 1) => {
  if (Math.abs(got - want) <= tol) { pass++; } else { fail++; console.log('FAIL', name, 'got', got, 'want', want); }
};
const w2 = (box1, extra = {}) => Object.assign({ who: 'primary', box1, box3: box1, box5: box1, fedWithheld: 0, stateWithheld: 0 }, extra);

// 1. Single, $80,000 wages, 2026. TI 63,900; tax 5,800 + 22% x 13,500 = 8,770
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 40 }, income: { w2: [w2(80000, { fedWithheld: 9000 })] } }, 2026);
  eq('single TI', r.taxableIncome, 63900); eq('single tax', r.regTax, 8770); eq('single refund', r.fedRefund, 230); eq('single bracket', r.bracket.rate, 0.22, 0);
}
// 2. MFJ, $150,000 wages, 2 kids, 2026. TI 117,800; tax 11,600 + 22% x 17,000 = 15,340; CTC 4,400 -> 10,940
{
  const r = E.compute({ filingStatus: 'mfj', primary: { age: 40 }, spouse: { age: 40 }, dependents: { ctcChildren: 2 }, income: { w2: [w2(150000)] } }, 2026);
  eq('mfj TI', r.taxableIncome, 117800); eq('mfj tax', r.regTax, 15340); eq('mfj ctc', r.ctc, 4400); eq('mfj total', r.fedTotalTax, 10940);
}
// 3. HOH, $60,000, 1 child, 2026. TI 35,850; tax 1,770 + 12% x 18,150 = 3,948; CTC 2,200 -> 1,748
{
  const r = E.compute({ filingStatus: 'hoh', primary: { age: 35 }, dependents: { ctcChildren: 1 }, income: { w2: [w2(60000)] } }, 2026);
  eq('hoh TI', r.taxableIncome, 35850); eq('hoh tax', r.regTax, 3948); eq('hoh total', r.fedTotalTax, 1748);
}
// 4. Single self-employed, $100,000 Schedule C, 2026.
// SE 92,350 x 15.3% = 14,129.55; AGI 92,935; QBI min(20% x 92,935.22, 20% x 76,835) = 15,367; TI 61,468; tax 5,800 + 22% x 11,068 = 8,235
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 40 }, income: { schedC: [{ name: 'Studio', revenue: 100000, expenses: 0 }] } }, 2026);
  eq('se tax', r.seTax, 14130); eq('se agi', r.agi, 92935); eq('se qbi', r.qbiDed, 15367); eq('se TI', r.taxableIncome, 61468); eq('se regTax', r.regTax, 8235, 2);
  eq('se total', r.fedTotalTax, 8235 + 14130, 2);
}
// 5. MFJ both 67, 2026: std 32,200 + 2 x 1,650 = 35,500; senior deduction 2 x 6,000 (AGI under 150k)
{
  const r = E.compute({ filingStatus: 'mfj', primary: { age: 67 }, spouse: { age: 67 }, income: { pensionTaxable: 90000 } }, 2026);
  eq('senior std', r.std, 35500); eq('senior ded', r.seniorDed, 12000); eq('senior TI', r.taxableIncome, 90000 - 35500 - 12000);
}
// 6. Senior deduction phase-out: single 70, AGI 95,000 -> 6,000 - 6% x 20,000 = 4,800
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 70 }, income: { pensionTaxable: 95000 } }, 2026);
  eq('senior phase', r.seniorDed, 4800);
}
// 7. Qualified dividends stacked: single, wages 40,000, QD 20,000, 2026. TI 43,900; ordinary 23,900 -> 1,240 + 12% x 11,500 = 2,620;
// QD: 0% up to 49,450 -> 20,000 above 23,900 fills to 43,900 (< 49,450) => 0 tax on QD. Total 2,620
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 40 }, income: { w2: [w2(40000)], ordDiv: 20000, qualDiv: 20000 } }, 2026);
  eq('qd tax', r.regTax, 2620);
}
// 8. Tips deduction 2026 single: 30,000 tips (in wages 60,000) -> capped 25,000; AGI 60,000 under 150k
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 30 }, income: { w2: [w2(60000)], tips: 30000 } }, 2026);
  eq('tips', r.tipsDed, 25000); eq('tips TI', r.taxableIncome, 60000 - 16100 - 25000);
}
// 9. Tips phase-out MFJ: AGI 320,000 -> 25,000 - 100 x 20 = 23,000
{
  const r = E.compute({ filingStatus: 'mfj', primary: { age: 30 }, spouse: { age: 30 }, income: { w2: [w2(320000)], tips: 25000 } }, 2026);
  eq('tips phase', r.tipsDed, 23000);
}
// 10. Social Security taxability: MFJ, SS 40,000, pension 30,000. Provisional 50,000 > 44,000:
// 0.85 x 6,000 + min(20,000, 6,000) = 5,100 + 6,000 = 11,100
{
  eq('ss taxable', Math.round(E.taxableSS(40000, 30000, 0, 'mfj')), 11100);
}
// 11. Additional Medicare: single wages 250,000 -> 0.9% x 50,000 = 450
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 40 }, income: { w2: [w2(250000, { box3: 184500 })] } }, 2026);
  eq('addl medicare', r.addlMedicare, 450);
}
// 12. 2025 law sanity: single 80,000 wages 2025. TI 64,250; tax 5,578.50 + 22% x 15,775 = 9,049
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 40 }, income: { w2: [w2(80000)] } }, 2025);
  eq('2025 single tax', r.regTax, 9049);
}
// 13. Business lever lowers tax and drop point exists
{
  const d = { filingStatus: 'mfj', primary: { age: 45 }, spouse: { age: 45 }, income: { w2: [w2(200000, { fedWithheld: 30000 })], schedC: [{ name: 'Side biz', revenue: 0, expenses: 5000, lever: true }] } };
  const a = E.compute(d, 2026), b = E.compute(d, 2026, { bizExtra: 1000 });
  eq('lever saves 22%', b.fedRefund - a.fedRefund, 220, 1);
  const dp = E.dropPoint(d, 2026, {}, 'bizExtra', 200000);
  // AGI 195,000 -> TI 162,800; drop to 12% needs TI 100,800 -> 62,000 more
  eq('drop point', dp.extra, 62000, 1);
}
// 14. State: flat 4% on AGI minus 10,000 deduction
{
  const r = E.compute({ filingStatus: 'single', primary: { age: 40 }, income: { w2: [w2(80000, { stateWithheld: 3000 })] },
    state: { code: 'XX', years: { 2026: { model: 'brackets', base: 'agi', stdDeduction: 10000, brackets: [[Infinity, 0.04]] } } } }, 2026);
  eq('state tax', r.state.tax, 2800); eq('state refund', r.state.refund, 200);
}
// 15. Withholding follows pay: extra 401k 10,000 on 100k W-2 with 12,000 withheld -> withholding drops 1,200
{
  const d = { filingStatus: 'single', primary: { age: 40 }, income: { w2: [w2(100000, { fedWithheld: 12000 })] } };
  const r = E.compute(d, 2026, { extra401k: 10000 });
  eq('withholding follows', r.fedPayments, 10800);
  const r2 = E.compute(d, 2026, { extra401k: 10000, withholdFollowsPay: false });
  eq('withholding fixed', r2.fedPayments, 12000);
}
console.log(fail ? `${fail} FAILED, ${pass} passed` : `all ${pass} checks passed`);
process.exit(fail ? 1 : 0);
