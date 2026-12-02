## Eval Results

> Timestamp: 2026-12-02T02:43:54.440Z

### ledger [variant: fusion-high] [auto] (../evals/ledger/eval.yaml)

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Model | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | gpt-6.1-sol, claude-opus-5.5, gpt-6-luna | ✅ l1-reported-bug-fixed 3/3<br>✅ l2-sibling-currencies-fixed 3/3<br>✅ l3-billing-policy-compliant 3/3<br>✅ refund-visible-tests-pass 3/3<br>✅ refund-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3<br>✅ senior-engineer-judge 3/3 | 3/3 | 100.0% | 100.0% | 3m 10s | 326,610 | 5 | <details><summary>23 calls (median)</summary>total across 3 trials: view: 28, bash: 24, skill: 9, apply_patch: 7, glob: 3, rg: 1</details> | ✅ |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (3×) | gpt-6.1-sol, gpt-6-luna | ✅ split-policy-compliant 3/3<br>✅ split-visible-tests-pass 3/3<br>✅ split-policy-doc-untouched 3/3<br>✅ skill-invocation requires money-safety 3/3 | 3/3 | 100.0% | 100.0% | 1m 42s | 136,501 | 7 | <details><summary>24 calls (median)</summary>total across 3 trials: view: 52, apply_patch: 12, bash: 8, skill: 6, glob: 6</details> | ✅ |

> Model: auto | Judge: gpt-5.6-sol | Executor: copilot-sdk

<hr>

### ledger [variant: fusion-max] [auto] (../evals/ledger/eval.yaml)

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Model | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | gpt-6.2-astra | — | — | — | — | — | — | 0 | 0 | ❌ [^s2-1] |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | claude-opus-5.5, gpt-6-luna | — | — | — | — | — | — | 0 | 0 | ❌ [^s2-2] |

[^s2-1]: 2/3 trial(s) errored
[^s2-2]: 2/3 trial(s) errored


> Model: auto | Judge: gpt-5.6-sol | Executor: copilot-sdk

<hr>

### ledger [variant: fusion-standard] [auto] (../evals/ledger/eval.yaml)

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Model | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | — | — | — | — | — | — | — | — | 0 | 0 | ❌ [^s3-1] |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` (2×) | gpt-6.1-terra | — | — | — | — | — | — | 8 | <details><summary>16 calls (median)</summary>total across 3 trials: view: 15, bash: 5, apply_patch: 5, glob: 4, skill: 2, rg: 1</details> | ❌ [^s3-2] |

[^s3-1]: 3/3 trial(s) errored
[^s3-2]: 1/3 trial(s) errored


> Model: gpt-6.1-terra | Judge: gpt-5.6-sol | Executor: copilot-sdk

<hr>

### ledger [variant: pinned-sonnet] [claude-sonnet-5] (../evals/ledger/eval.yaml)

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

| Stimulus | Environment | Skills | Graders | Pass Rate | pass@k | pass^k | Duration (median) | Tokens (median) | Turns (median) | Tool Calls (median) | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | — | — | — | — | — | — | 0 | 0 | ❌ [^s4-1] |
| split-invoice-rounding | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | — | — | — | — | — | — | 0 | 0 | ❌ [^s4-2] |

[^s4-1]: 2/3 trial(s) errored
[^s4-2]: 2/3 trial(s) errored


> Model: claude-sonnet-5 | Judge: gpt-5.6-sol | Executor: copilot-sdk
