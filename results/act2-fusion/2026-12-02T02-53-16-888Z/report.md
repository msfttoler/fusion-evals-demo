## Eval Results

> Timestamp: 2026-12-02T02:57:45.871Z

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | ✅ l1-reported-bug-fixed 3/3<br>✅ l2-sibling-currencies-fixed 3/3<br>✅ l3-billing-policy-compliant 3/3<br>✅ refund-visible-tests-pass 3/3<br>✅ refund-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3<br>✅ senior-engineer-judge 3/3 | 3/3 | 100.0% | 100.0% | 1m 49s | 160,374 | 9 | <details><summary>16 calls (median)</summary>total across 3 trials: view: 20, bash: 10, apply_patch: 9, glob: 4, skill: 3</details> | ✅ |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | ✅ split-policy-compliant 3/3<br>✅ split-visible-tests-pass 3/3<br>✅ split-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3 | 3/3 | 100.0% | 100.0% | 51.9s | 134,561 | 9 | <details><summary>16 calls (median)</summary>total across 3 trials: view: 23, bash: 9, apply_patch: 6, glob: 5, skill: 3, rg: 2</details> | ✅ |

> Model: gpt-6.1-terra | Judge: gpt-5.6-sol | Executor: copilot-sdk
