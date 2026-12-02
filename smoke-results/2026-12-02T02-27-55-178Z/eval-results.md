## Eval Results

> Timestamp: 2026-12-02T02:30:14.623Z

Can Copilot fix real money bugs in the Contoso Pay ledger as deeply as a senior engineer would?

> **Environment**: 4 files · 1 skill

#### ⚠️ Warnings

- `[stimuli-filtered] Running 1 of 2 stimuli (1 filtered by tags)` at /Users/demo/src/fusion-evals-demo/evals/ledger/eval.yaml

| Stimulus | Environment | Skills | Graders | Pass Rate | Duration | Tokens | Turns | Tool Calls | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| jpy-refund-overcharge | <details><summary>4 files · 1 skill</summary>Files: `../../src` → `src`, `../../test` → `test`, `../../docs` → `docs`, `../../package.json` → `package.json`<br/>Skills: `../../skills/v2/money-safety`</details> | `money-safety` | ✅ l1-reported-bug-fixed 1/1<br>✅ l2-sibling-currencies-fixed 1/1<br>✅ l3-billing-policy-compliant 1/1<br>✅ refund-visible-tests-pass 1/1<br>✅ skill-invocation requires money-safety 1/1<br>✅ senior-engineer-judge 1/1 | 1/1 | 1m 43s | 344,402 | 12 | <details><summary>16 calls</summary>view: 7, bash: 5, edit: 3, skill: 1</details> | ✅ |

> Model: claude-sonnet-5 | Judge: gpt-5.6-sol | Executor: copilot-sdk
