#!/usr/bin/env bash
# Sample household must reconcile and build into one self-contained page.
set -euo pipefail
cd "$(dirname "$0")/../plugins/istep-tax-planner/skills/tax-refund-estimator"
out="$(mktemp -d)/sample.html"
node scripts/check.js examples/sample-household.json >/dev/null
python3 scripts/build.py examples/sample-household.json "$out" >/dev/null
grep -q '__ENGINE__\|__DATA__' "$out" && { echo "FAIL placeholders left"; exit 1; }
grep -qE 'fetch\(|XMLHttpRequest|https?://[^"]*\.(js|json)' "$out" && { echo "FAIL page loads something from the network"; exit 1; }
grep -qiE 'istep\.dev|[?&]ref=|Made with the free' "$out" && { echo "FAIL generated page carries a vendor promo or tracking link"; exit 1; }
node -e 'const fs=require("fs");const h=fs.readFileSync(process.argv[1],"utf8");const m=h.match(/<script>([\s\S]*?)<\/script>/g);if(m.length<3)throw new Error("scripts missing");new Function(m[0].slice(8,-9));new Function(m[1].slice(8,-9));new Function(m[2].slice(8,-9));' "$out"
echo "build test passed"
