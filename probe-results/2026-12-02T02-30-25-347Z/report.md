## Eval Results

> Timestamp: 2026-12-02T02:33:36.306Z

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Graders | Pass Rate | Duration | Tokens | Turns | Tool Calls | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | ✅ l1-reported-bug-fixed 1/1<br>✅ l2-sibling-currencies-fixed 1/1<br>✅ l3-billing-policy-compliant 1/1<br>✅ refund-visible-tests-pass 1/1<br>✅ skill-invocation requires money-safety 1/1<br>✅ senior-engineer-judge 1/1 | 1/1 | 2m 44s | 338,090 | 5 | <details><summary>27 calls</summary>view: 11, bash: 9, skill: 3, apply_patch: 3, glob: 1</details> | ✅ |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | ✅ split-policy-compliant 1/1<br>✅ split-visible-tests-pass 1/1<br>✅ skill-invocation requires money-safety 1/1 | 1/1 | 1m 29s | 148,652 | 8 | <details><summary>24 calls</summary>view: 14, apply_patch: 4, skill: 2, glob: 2, bash: 2</details> | ✅ |

> Model: auto | Judge: gpt-5.6-sol | Executor: copilot-sdk
