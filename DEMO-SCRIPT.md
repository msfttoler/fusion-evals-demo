# One ticket. One eval.

### A 20-minute demo of GitHub Copilot Evals and Copilot Fusion

**The idea:** Give Copilot a real task, define what success looks like, and let an eval check the result. Run that same eval with Fusion.

No custom runner or result-processing script is used in the live demo. The eval is a normal, readable YAML file and the checks are ordinary Node tests.

| Time | What to show |
|---|---|
| 0:00–2:00 | The problem: green tests, wrong refund |
| 2:00–7:00 | Create one eval in Copilot |
| 7:00–9:00 | Check the eval and its Fusion setting |
| 9:00–15:00 | Run it and explain the check while it works |
| 15:00–18:00 | Read the result |
| 18:00–20:00 | Questions and buffer |

## Before the session

Follow the setup in the [README](README.md). In a preparation session, sign in and check `/eval help`. You need access to Fusion and the local Vally runner. For the demo, start in a regular terminal in the repo.

Rehearse the create-and-run flow once: the authoring step is interactive, and model latency varies. Use a fresh name for the live eval so nothing is overwritten. Have the local backup video ready if you have it: `recording/fusion-evals-demo-backup.mp4`. It is a recording of an earlier Vally run using a prepared, broader eval; it does **not** show `/eval create` or `/eval run`.

Use a large terminal font, describe the result aloud, and share this text with the audience. If showing the silent video, also share `recording/backup-transcript.md`.

## 0:00 — The problem

In the terminal, before starting Copilot:

```bash
npm test
```

> "All four tests pass. But support has a ticket: a customer on a 3,000-yen plan cancelled partway through the month and received 150,000 yen back."

Show the actual result:

```bash
node --input-type=module -e '
import {prorateRefund} from "./src/index.js";
console.log(prorateRefund({price:3000, currency:"JPY",
  periodStart:"2026-11-01", periodEnd:"2026-12-01", cancelAt:"2026-11-16"}))'
```

Expected output: `150000`. Under the billing policy, the correct refund is **1,400 yen**.

> "We can ask an agent to fix it. But how do we check the fix, rather than just trusting the agent's answer?"

## 2:00 — Create the eval

Start `copilot --experimental` in the same repo. In Copilot, enter:

```text
/eval create skills/v2/money-safety
```

When asked what to test, provide:

```text
Create one code-fix eval for this skill.

Agent task: A customer on a 3,000 JPY monthly plan, billed November 1
through December 1, cancelled on November 16 and received a 150,000 JPY
refund. Fix the bug, follow docs/BILLING_POLICY.md, and preserve the public API.

Give the agent src/, test/, docs/, and package.json. For grading only, stage
evals/ledger/hidden as hidden-tests. Run the existing tests and
hidden-tests/l3-billing-policy.test.js. The correct ticket refund is 1,400 JPY;
keep that expected answer in the grader, not in the agent's task.

Use one trial, an 8-minute timeout, the Copilot SDK, model auto, and
executor config autoTier hydrafusion. Show the proposed eval before saving.
```

Review the proposed case and checks, then save. If asked to choose a skill, choose `skills/v2/money-safety/SKILL.md`; there are two versions with the same name.

> "An eval is a task plus checks. Here, we are testing the work the agent produces, not just whether it says it succeeded."

## 7:00 — Check the Fusion setting

Open the saved eval. Point out the ticket and the two Node test commands. Confirm the existing `defaults` section contains:

```yaml
defaults:
  runs: 1
  timeout: 8m
  model: auto
  executor:
    name: copilot-sdk
    config:
      autoTier: hydrafusion
```

If needed, edit the existing `defaults` section; do not add a second one. Also check that `src/`, `test/`, `docs/`, and `package.json` are agent inputs, and that the grader-only files are staged separately. Correct the draft before running if these are missing.

> "`auto` with `hydrafusion` requests Fusion High. Fusion chooses the route; we will describe only what this run actually records."

## 9:00 — Run it

Back in Copilot:

```text
/eval run
```

Select the eval you just saved. Review the plan: **one case, one trial, Fusion/auto**, and the disclosed tools and cost. This combination uses the separately approved trusted full-engine route. Approve the run if the plan matches.

> "Copilot is working on the ticket in a trial workspace. Afterward, the eval runs the checks against its work."

While it runs, open `evals/ledger/hidden/l3-billing-policy.test.js` and show the first test: the expected refund is `1400`. The grader-only directory is staged for grading, not as an agent input. Full-engine execution is not an OS or network sandbox.

> "The important part is this independent check. If the code still produces the wrong refund, the check should fail."

Ask: **"What other case would you add before trusting this with real money?"** Take one answer, then return to the result.

## 15:00 — Read the result

When the run finishes, open its result in Evals or enter:

```text
/eval review
```

Select the just-completed run. Show the case and its individual checks.

- If a check fails, show which one. If execution or grading errors, call it an error, not a pass.
- If the result includes Fusion phase evidence, point to the phases actually recorded. Fusion may use one model or several; don't promise a judge or repair on every run.
- A pass is evidence for **this one attempt and these checks**, not proof of reliability or a complete audit.

> "That's the value: we turned a support ticket into a repeatable check of an agent's work, and ran it with Fusion."

## If something takes too long

- **Authoring is blocked or not saved by 7:00:** say so and select the prepared, readable `evals/refund/eval.yaml` with `/eval run evals/refund/eval.yaml`. It is a fallback, not the eval just created live.
- **The run is still pending at 16:00, or the plugin cannot run the Fusion configuration:** say what happened and show the local backup video. It shows an earlier real Fusion run through the Vally CLI, not a result from this session.
- **No backup available:** show the eval and explain the checks; do not present a pending or failed run as a success.
