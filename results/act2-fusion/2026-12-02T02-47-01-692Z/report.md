## Eval Results

> Timestamp: 2026-12-02T02:53:14.443Z

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | ✅ l1-reported-bug-fixed 3/3<br>✅ l2-sibling-currencies-fixed 3/3<br>❌ l3-billing-policy-compliant 2/3<br>✅ refund-visible-tests-pass 3/3<br>✅ refund-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3<br>✅ senior-engineer-judge 3/3 | 2/3 | 100.0% | 29.6% | 2m 30s | 332,782 | 12 | <details><summary>18 calls (median)</summary>total across 3 trials: view: 24, bash: 11, edit: 9, create: 4, skill: 3</details> | 🟡 [^1] |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | ✅ split-policy-compliant 3/3<br>✅ split-visible-tests-pass 3/3<br>✅ split-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3 | 3/3 | 100.0% | 100.0% | 1m 25s | 443,264 | 16 | <details><summary>18 calls (median)</summary>total across 3 trials: bash: 22, view: 12, edit: 11, create: 5, skill: 3</details> | ✅ |

[^1]: ⚠️ Flaky (33% minority outcome). Grader breakdown: `l3-billing-policy-compliant` passed 2/3 trials


> Model: claude-sonnet-5 | Judge: gpt-5.6-sol | Executor: copilot-sdk
