## Eval Results

> Timestamp: 2026-12-02T03:04:30.663Z

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Model | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | gpt-6.2-astra | ✅ l1-reported-bug-fixed 3/3<br>✅ l2-sibling-currencies-fixed 3/3<br>✅ l3-billing-policy-compliant 3/3<br>✅ refund-visible-tests-pass 3/3<br>✅ refund-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3<br>✅ senior-engineer-judge 3/3 | 3/3 | 100.0% | 100.0% | 2m 45s | 151,545 | 9 | <details><summary>32 calls (median)</summary>total across 3 trials: view: 42, bash: 26, apply_patch: 14, skill: 6, glob: 6</details> | ✅ |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | claude-opus-5.5, gpt-6-luna | ✅ split-policy-compliant 3/3<br>✅ split-visible-tests-pass 3/3<br>✅ split-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3 | 3/3 | 100.0% | 100.0% | 1m 09s | 174,323 | 6 | <details><summary>10 calls (median)</summary>total across 3 trials: bash: 25, skill: 7, view: 2, edit: 2</details> | ✅ [^1] |

[^1]: Trial durations: 1m 06s – 1m 40s


> Model: auto | Judge: gpt-5.6-sol | Executor: copilot-sdk
