# 1.3 — CI/CD via GitHub Actions integration
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Partner Badge: Claude Code Capstone · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/capstone-course/486634
- **Bản tiếng Anh nguyên gốc:** [`03-ci-cd-via-github-actions-integration.en.md`](./03-ci-cd-via-github-actions-integration.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ CCDR · COURSE 9: THE CAPSTONE · LESSON 9.3 · CI/CD VIA GITHUB ACTIONS Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 3 of 4 · The Capstone

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Day 14: the team stops running Claude Code. The pipeline starts running it for them.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> By the end of this lesson, you can wire Claude Code into a GitHub Actions workflow, configure auth correctly for a non-interactive environment, and troubleshoot the proxy issue that catches most teams at this stage.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ WHERE YOU ARE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where you are

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two weeks in, the team is asking the question you were hoping they'd ask
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The move to CI is a good sign, not a complication.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> By Day 14, most pilot cohorts have been running Claude Code interactively long enough to trust what it does. When they start asking whether they can automate it, wire it into their PR process, run checks headlessly, that's the adoption curve working as it should. The interaction model shifts here: instead of a developer prompting Claude Code, a workflow triggers it. That change is small in configuration terms and significant in how the team thinks about the tool. Your job is to get the wiring right, get auth right the first time, and head off the one proxy issue that comes up in almost every enterprise CI environment.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE HEADLESS PIPELINE — FLOW ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The pipeline

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What a GitHub Actions integration actually looks like
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four steps. The interesting decisions live in steps two and three.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add the workflow file

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A standard `.github/workflows/` YAML that triggers on pull request or push. Claude Code runs as a step inside an existing job, not as its own special runner. Keep it close to the rest of the team's CI configuration so it doesn't feel like a foreign object.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Store the API key as a repo secret

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key goes in GitHub Actions secrets, exposed to the step as `ANTHROPIC_API_KEY`. This is also where you decide whether the key is a personal key or a shared service key: worth confirming with the client's security team before the workflow goes to production. Never echo the key in logs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Set the proxy environment variable if needed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If the client routes Claude Code through their enterprise proxy (which most do), `ANTHROPIC_BASE_URL` needs to be set explicitly in the workflow. It will not carry over from local configuration or from the developer's CLAUDE.md. This is the step that gets missed most often and causes the most confusing failures.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Invoke with `--print` and restrict tools

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The `--print` flag runs Claude Code non-interactively and writes output to stdout. In CI you almost always want `--allowedTools` as well, scoping what Claude can do to exactly what the workflow needs. A pipeline that can read files and run tests doesn't need write access to the whole filesystem.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ AUTH IN CI — ANATOMY GRID ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Auth in CI

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four things to get right before the first run
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Auth in a non-interactive environment is different enough from local auth that it's worth going through deliberately. Each of these is a distinct decision, not just a checklist item.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> API key type

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Is this a personal developer key or a dedicated service account key? Service account keys are the right call for shared CI environments: they have controlled rotation and don't break when a developer's access changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Secret storage

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Keys belong in GitHub Actions secrets, not hardcoded in the workflow YAML or committed anywhere in the repo. If the client uses a secrets manager (Vault, AWS Secrets Manager), confirm whether the runner has access before you set up the workflow.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Proxy routing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `ANTHROPIC_BASE_URL` must be set explicitly in the CI environment. In enterprise deployments with a Claude Code gateway, the gateway URL goes here. Without it, the runner makes a direct call to Anthropic's API, which may be blocked at the network layer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tool permissions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Use `--allowedTools` to scope exactly what Claude can do in the pipeline. Read, test runner, and linter access is usually sufficient. Broad permissions in a non-interactive context are harder to audit and harder to explain to a client's security team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ PROXY GOTCHA — PRINCIPLE CALLOUT ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The common failure

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The proxy issue doesn't look like a proxy issue
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most enterprise Claude Code deployments route traffic through a gateway. That gateway URL lives in local configuration. And it stays there.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What you'll actually see

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The GitHub Action fails with a connection timeout or a 403. The developer's local setup works perfectly. The API key is confirmed correct. The most likely cause is that **`ANTHROPIC_BASE_URL` was never set in the workflow**. The runner is trying to reach Anthropic's API directly, and the enterprise network policy is blocking it. Fix: add `ANTHROPIC_BASE_URL` as an Actions secret and reference it in the workflow step. If the client uses a Claude Code gateway, that gateway URL is the value. Confirm it with whoever owns the deployment config: it's usually in the CLAUDE.md or the environment setup documentation from Deployment Architecture.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ DECISION INTERACTION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Day 14, first CI run. The job fails.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Scenario · Day 14

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The team's GitHub Action triggers on a pull request. The step that calls Claude Code fails with a connection error after 30 seconds. The developer confirms the `ANTHROPIC_API_KEY` secret is set. **Their local Claude Code session works fine on the same codebase.** What do you check first?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Rotate the API key

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The key may have been invalidated. Generate a new one and update the secret.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Check for ANTHROPIC_BASE_URL in the workflow

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Local works, CI fails. The most likely difference is the proxy routing. Confirm the gateway URL is set as a secret and referenced in the step.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Switch to verbose mode and re-run

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Add debug logging to the workflow step to get more information before diagnosing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> D · Check the runner's outbound network policy

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The enterprise firewall may be blocking the connection. Work with IT to confirm the runner can reach the API endpoint.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is right, but worth understanding why D isn't.** Local works and CI fails. The API key is confirmed. That asymmetry almost always points to environment configuration: specifically something present in local setup that wasn't carried into the workflow. `ANTHROPIC_BASE_URL` is the most common culprit: local Claude Code picks it up from the developer's environment or CLAUDE.md, but the CI runner has no equivalent. The runner then attempts a direct call to Anthropic's API, which enterprise network policy typically blocks. That's why it looks like a network issue, because at the router level, it is. But the root cause is a missing env variable, not a firewall exception. Fix the workflow step first. If the gateway URL is confirmed correct and it still fails, then the network policy question becomes relevant.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ LESSON 3 OF 4 COMPLETE The pipeline is running. *The activation is almost done.* You've wired **Claude Code into GitHub Actions**, got the **auth configuration right for CI**, and you know what the **proxy failure actually looks like** and why it isn't what it appears to be. UP NEXT · LESSON 4 Troubleshooting playbook and activation plan The final lesson covers the failure modes that surface in Weeks 3 and 4, how to read them, and how to hand off a clean activation plan the client can run independently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
