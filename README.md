# Copilot Evals + Copilot Fusion

A simple, 20-minute live demo: take one refund bug, create an eval, run it with Fusion, and read the checks. The presenter flow and fallback are in [DEMO-SCRIPT.md](DEMO-SCRIPT.md).

## Setup

You need Node 24+, Git 2.28+, Copilot CLI 1.0.85+, a signed-in account with Fusion access, and the GitHub Copilot Evals plugin.

From this directory:

```bash
npm install
copilot plugin marketplace add github/evals
copilot plugin install eval@github-copilot-evals
copilot --experimental
```

In the new Copilot session, enter `/eval help` to verify the plugin is available. The project declares the Vally runner as a development dependency. Follow the runner setup prompt if Evals cannot find it.

## The live flow

In a regular terminal, run `npm test`. Then, in Copilot:

```text
/eval create skills/v2/money-safety
/eval run
/eval review
```

The script supplies the ticket and expected checks. Review the generated eval before saving, select it for the run, and review the run plan before approving it. `model: auto` with the Copilot SDK's `autoTier: hydrafusion` requests Fusion High. Command graders and this configuration use the trusted full-engine route in Evals.

The run calls real models and uses Copilot credits. Fusion chooses its actual route. A single trial demonstrates the workflow; it does not establish reliability.

## What's in this repo

- `src/`, `test/`, and `docs/BILLING_POLICY.md` are the small example application, its passing visible tests, and its billing rules.
- `skills/v2/money-safety/` is the skill being evaluated.
- `evals/ledger/hidden/l3-billing-policy.test.js` independently checks the refund and related policy cases. It is staged for grading rather than as an agent input.
- `evals/refund/eval.yaml` is a small, readable **fallback eval** for the same ticket. It is not a custom runner and is not the eval created live. If authoring is blocked, select it with `/eval run evals/refund/eval.yaml`.
- `evals/ledger/`, `experiments/`, `results/`, `probe-results/`, and `smoke-results/` preserve the earlier, broader experiments. They are not needed for the live flow.

The optional backup recording is local-only under `recording/` and is ignored by Git. It shows an earlier real Vally/Fusion run with a broader prepared eval, not the interactive create-and-run flow. The recording is silent; its transcript is `recording/backup-transcript.md`.

Local run artifacts under `vally-results/` and `.copilot/evals/results/` are ignored too. Review and sanitize any logs before sharing them.
