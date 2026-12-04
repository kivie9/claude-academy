# 1.3 — CI/CD via GitHub Actions integration

- **Source:** https://anthropic-partners.skilljar.com/capstone-course/486634

---

════════════════════════════════════════════════════════════════════════════════ CCDR · COURSE 9: THE CAPSTONE · LESSON 9.3 · CI/CD VIA GITHUB ACTIONS Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

═══ HERO ═══

Lesson 3 of 4 · The Capstone

## Day 14: the team stops running Claude Code. The pipeline starts running it for them.

By the end of this lesson, you can wire Claude Code into a GitHub Actions workflow, configure auth correctly for a non-interactive environment, and troubleshoot the proxy issue that catches most teams at this stage.

═══ WHERE YOU ARE ═══

Where you are

## Two weeks in, the team is asking the question you were hoping they'd ask

The move to CI is a good sign, not a complication.

By Day 14, most pilot cohorts have been running Claude Code interactively long enough to trust what it does. When they start asking whether they can automate it, wire it into their PR process, run checks headlessly, that's the adoption curve working as it should. The interaction model shifts here: instead of a developer prompting Claude Code, a workflow triggers it. That change is small in configuration terms and significant in how the team thinks about the tool. Your job is to get the wiring right, get auth right the first time, and head off the one proxy issue that comes up in almost every enterprise CI environment.

═══ THE HEADLESS PIPELINE — FLOW ═══

The pipeline

## What a GitHub Actions integration actually looks like

Four steps. The interesting decisions live in steps two and three.

1

Add the workflow file

A standard `.github/workflows/` YAML that triggers on pull request or push. Claude Code runs as a step inside an existing job, not as its own special runner. Keep it close to the rest of the team's CI configuration so it doesn't feel like a foreign object.

2

Store the API key as a repo secret

The key goes in GitHub Actions secrets, exposed to the step as `ANTHROPIC_API_KEY`. This is also where you decide whether the key is a personal key or a shared service key: worth confirming with the client's security team before the workflow goes to production. Never echo the key in logs.

3

Set the proxy environment variable if needed

If the client routes Claude Code through their enterprise proxy (which most do), `ANTHROPIC_BASE_URL` needs to be set explicitly in the workflow. It will not carry over from local configuration or from the developer's CLAUDE.md. This is the step that gets missed most often and causes the most confusing failures.

4

Invoke with `--print` and restrict tools

The `--print` flag runs Claude Code non-interactively and writes output to stdout. In CI you almost always want `--allowedTools` as well, scoping what Claude can do to exactly what the workflow needs. A pipeline that can read files and run tests doesn't need write access to the whole filesystem.

═══ AUTH IN CI — ANATOMY GRID ═══

Auth in CI

## Four things to get right before the first run

Auth in a non-interactive environment is different enough from local auth that it's worth going through deliberately. Each of these is a distinct decision, not just a checklist item.

01

API key type

Is this a personal developer key or a dedicated service account key? Service account keys are the right call for shared CI environments: they have controlled rotation and don't break when a developer's access changes.

02

Secret storage

Keys belong in GitHub Actions secrets, not hardcoded in the workflow YAML or committed anywhere in the repo. If the client uses a secrets manager (Vault, AWS Secrets Manager), confirm whether the runner has access before you set up the workflow.

03

Proxy routing

`ANTHROPIC_BASE_URL` must be set explicitly in the CI environment. In enterprise deployments with a Claude Code gateway, the gateway URL goes here. Without it, the runner makes a direct call to Anthropic's API, which may be blocked at the network layer.

04

Tool permissions

Use `--allowedTools` to scope exactly what Claude can do in the pipeline. Read, test runner, and linter access is usually sufficient. Broad permissions in a non-interactive context are harder to audit and harder to explain to a client's security team.

═══ PROXY GOTCHA — PRINCIPLE CALLOUT ═══

The common failure

## The proxy issue doesn't look like a proxy issue

Most enterprise Claude Code deployments route traffic through a gateway. That gateway URL lives in local configuration. And it stays there.

What you'll actually see

The GitHub Action fails with a connection timeout or a 403. The developer's local setup works perfectly. The API key is confirmed correct. The most likely cause is that **`ANTHROPIC_BASE_URL` was never set in the workflow**. The runner is trying to reach Anthropic's API directly, and the enterprise network policy is blocking it. Fix: add `ANTHROPIC_BASE_URL` as an Actions secret and reference it in the workflow step. If the client uses a Claude Code gateway, that gateway URL is the value. Confirm it with whoever owns the deployment config: it's usually in the CLAUDE.md or the environment setup documentation from Deployment Architecture.

═══ DECISION INTERACTION ═══

Decision · Scenario

## Day 14, first CI run. The job fails.

Scenario · Day 14

The team's GitHub Action triggers on a pull request. The step that calls Claude Code fails with a connection error after 30 seconds. The developer confirms the `ANTHROPIC_API_KEY` secret is set. **Their local Claude Code session works fine on the same codebase.** What do you check first?

A · Rotate the API key

The key may have been invalidated. Generate a new one and update the secret.

B · Check for ANTHROPIC_BASE_URL in the workflow

Local works, CI fails. The most likely difference is the proxy routing. Confirm the gateway URL is set as a secret and referenced in the step.

C · Switch to verbose mode and re-run

Add debug logging to the workflow step to get more information before diagnosing.

D · Check the runner's outbound network policy

The enterprise firewall may be blocking the connection. Work with IT to confirm the runner can reach the API endpoint.

**B is right, but worth understanding why D isn't.** Local works and CI fails. The API key is confirmed. That asymmetry almost always points to environment configuration: specifically something present in local setup that wasn't carried into the workflow. `ANTHROPIC_BASE_URL` is the most common culprit: local Claude Code picks it up from the developer's environment or CLAUDE.md, but the CI runner has no equivalent. The runner then attempts a direct call to Anthropic's API, which enterprise network policy typically blocks. That's why it looks like a network issue, because at the router level, it is. But the root cause is a missing env variable, not a firewall exception. Fix the workflow step first. If the gateway URL is confirmed correct and it still fails, then the network policy question becomes relevant.

═══ LESSON CLOSE ═══ LESSON 3 OF 4 COMPLETE The pipeline is running. *The activation is almost done.* You've wired **Claude Code into GitHub Actions**, got the **auth configuration right for CI**, and you know what the **proxy failure actually looks like** and why it isn't what it appears to be. UP NEXT · LESSON 4 Troubleshooting playbook and activation plan The final lesson covers the failure modes that surface in Weeks 3 and 4, how to read them, and how to hand off a clean activation plan the client can run independently.
