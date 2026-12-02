## Eval Results

> Timestamp: 2026-12-02T02:40:19.820Z

### ledger [variant: skill-v1] [claude-sonnet-5] (../evals/ledger/eval.yaml)

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `/Users/demo/src/fusion-evals-demo/skills/v1/money-safety`</details> | `money-safety` (3×) | ✅ l1-reported-bug-fixed 3/3<br>✅ l2-sibling-currencies-fixed 3/3<br>❌ l3-billing-policy-compliant 2/3<br>✅ refund-visible-tests-pass 3/3<br>✅ refund-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3<br>✅ senior-engineer-judge 3/3 | 2/3 | 100.0% | 29.6% | 2m 01s | 351,004 | 13 | <details><summary>17 calls (median)</summary>total across 3 trials: view: 19, bash: 14, edit: 12, skill: 3</details> | 🟡 [^s1-1] |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `/Users/demo/src/fusion-evals-demo/skills/v1/money-safety`</details> | `money-safety` (3×) | ✅ split-policy-compliant 3/3<br>✅ split-visible-tests-pass 3/3<br>✅ split-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3 | 3/3 | 100.0% | 100.0% | 36.9s | 204,128 | 9 | <details><summary>9 calls (median)</summary>total across 3 trials: bash: 13, view: 10, skill: 3, edit: 2</details> | ✅ [^s1-2] |

[^s1-1]: ⚠️ Flaky (33% minority outcome). Grader breakdown: `l3-billing-policy-compliant` passed 2/3 trials
[^s1-2]: Trial durations: 26.0s – 44.8s


> Model: claude-sonnet-5 | Judge: gpt-5.6-sol | Executor: copilot-sdk

<hr>

### ledger [variant: skill-v2] [claude-sonnet-5] (../evals/ledger/eval.yaml)

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `/Users/demo/src/fusion-evals-demo/skills/v2/money-safety`</details> | `money-safety` (3×) | ✅ l1-reported-bug-fixed 3/3<br>✅ l2-sibling-currencies-fixed 3/3<br>✅ l3-billing-policy-compliant 3/3<br>✅ refund-visible-tests-pass 3/3<br>✅ refund-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3<br>✅ senior-engineer-judge 3/3 | 3/3 | 100.0% | 100.0% | 2m 13s | 348,455 | 13 | <details><summary>17 calls (median)</summary>total across 3 trials: view: 23, edit: 12, bash: 11, skill: 3</details> | ✅ [^s2-1] |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `/Users/demo/src/fusion-evals-demo/skills/v2/money-safety`</details> | `money-safety` (3×) | ✅ split-policy-compliant 3/3<br>✅ split-visible-tests-pass 3/3<br>✅ split-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3 | 3/3 | 100.0% | 100.0% | 2m 08s | 454,929 | 15 | <details><summary>18 calls (median)</summary>total across 3 trials: view: 18, edit: 14, bash: 11, create: 7, skill: 3</details> | ✅ |

[^s2-1]: Trial durations: 1m 44s – 2m 54s


> Model: claude-sonnet-5 | Judge: gpt-5.6-sol | Executor: copilot-sdk
