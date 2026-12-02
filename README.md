# Copilot Evals + Copilot Fusion demo

The live walk-through is [`DEMO-SCRIPT.md`](DEMO-SCRIPT.md). Its purpose is to create a small eval in Copilot CLI, run it once with Fusion High, and inspect the runner's raw output. **It uses no project helper scripts or result parser.** The live path is the Evals plugin, a readable eval definition, the Vally CLI, and JSONL files written by Vally.

## What is prepared

- `src/` is a small money-math library with deliberate bugs.
- `docs/BILLING_POLICY.md` is the Finance-owned policy.
- `test/` contains visible tests that pass on the buggy code.
- `skills/v1/` and `skills/v2/` plus `evals/ledger/eval.yaml` are the source materials for the historical skill experiment.
- `evals/ledger/hidden/` and `evals/ledger/solutions/` document the prior grading design and oracle fixtures.
- `experiments/`, `results/`, `probe-results/` and `smoke-results/` preserve prior experiment definitions and recordings. They are optional historical evidence, not used to generate or parse the live run.
- `.github/workflows/evals.yml` is a visible example CI workflow.

## Live prerequisites

- Node 24+, Git 2.28+, `jq`, Copilot CLI 1.0.85+, and access to the models selected by Fusion.
- Install the project dependency with `npm install`.
- Install the GitHub Evals plugin and enable experimental commands:

  ```text
  copilot plugin marketplace add github/evals
  copilot plugin install eval@github-copilot-evals
  /settings experimental on
  ```

- In the live demo, use `/eval create`, review and save the proposed eval, then copy its exact path into `EVAL`. Configure the visible `model: auto` and `autoTier: hydrafusion` fields in the saved Vally definition. Use a separate Terminal window for the runner.

## Direct commands

Run the visible tests:

```bash
node --test test/
```

Lint the eval created in the CLI:

```bash
EVAL=evals/your-new-eval.eval.yaml  # replace with the exact path /eval create saved
./node_modules/.bin/vally lint -e "$EVAL"
```

Run one Fusion High trial with no automatic retries:

```bash
./node_modules/.bin/vally eval -e "$EVAL" \
  --runs 1 --workers 1 --max-retries 0 --timeout 5m \
  --output-dir ./live-results
```

Find and inspect the raw files Vally wrote:

```bash
find live-results -type f \( -name results.jsonl -o -name events.jsonl \) -print
grep -E '"type":"trial-result"' <path-to-results.jsonl>
grep -E '"type":"(session.fusion_resolved|assistant.fusion_phase_completed|session.fusion_handoff|session.fusion_completed)"' <path-to-events.jsonl>
```

Use a Terminal opened separately from Copilot CLI. If its environment still contains Copilot CLI variables, use this explicit fallback instead of a wrapper:

```bash
env -u COPILOT_CLI_PATH -u COPILOT_AGENT_SESSION_ID -u COPILOT_LOADER_PID -u COPILOT_CLI \
  ./node_modules/.bin/vally eval -e "$EVAL" \
  --runs 1 --workers 1 --max-retries 0 --timeout 5m \
  --output-dir ./live-results
```

The fallback only clears inherited host CLI variables that can cause an SDK protocol mismatch; it does no hidden setup or post-processing.

## Historical evidence used in Acts 3 and 4

Acts 3 and 4 of the script read last night's raw Vally output with `jq`: the Fusion High Cascade (solver → judge reject → repair) in `results/act2-fusion/2026-12-02T02-35-30-781Z/fusion-high/`, and the earlier probe run in `probe-results/2026-12-02T02-30-25-347Z/fusion-high/`, which scored 6/6 while its `workspace.patch` edited `docs/BILLING_POLICY.md`. Act 4 applies that real patch to a temporary copy and runs `evals/ledger/hidden/policy-unchanged.mjs` against it to show the guardrail failing (`exit=1`). The exact commands are in `DEMO-SCRIPT.md`.

## Scope of the live result

One trial is a demonstration, not a statistically reliable comparison. Fusion may route to one model or use a multi-phase pattern; describe only what appears in the event file. Historical results are useful context but must be identified as historical, not attributed to the eval created live.
