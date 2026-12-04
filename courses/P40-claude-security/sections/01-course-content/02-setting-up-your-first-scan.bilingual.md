# 1.2 — Setting Up Your First Scan
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Security · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-security/486143
- **Bản tiếng Anh nguyên gốc:** [`02-setting-up-your-first-scan.en.md`](./02-setting-up-your-first-scan.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Setting Up Your First Scan](https://www.youtube-nocookie.com/embed/F_KDolVNnFs)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ COURSE 1 · LESSON 2 · SETTING UP YOUR FIRST SCAN Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 2 of 4 · Course: Claude Security

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## From an empty product to your first finding
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A scan takes six clicks. Two of those clicks are configuration calls worth thinking about, and the rest are mechanical. By the end of this lesson, you'll know which calls to make and why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ STEP 1 · ACCESS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1Access

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Open the security tab from your Claude.ai sidebar.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Security lives in the same workspace as Claude Code. Look for the lock icon in the left sidebar at **claude.ai/security**. The first time you open it, you land on an empty state with a "Start a scan" prompt, ready to receive a project.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ STEP 2 · CONNECT GITHUB ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2Connect GitHub

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Install the Anthropic GitHub app. Then point it at the right repo.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Security works on GitHub-hosted code, both github.com and GitHub Enterprise. Your customer needs to install the Anthropic GitHub app and grant access to the repositories they want to scan. This is a one-time step per organization.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Supported

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> github.com and GitHub Enterprise

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Both flavours work the same way. Self-hosted Git that isn't GitHub is not supported today.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Permissions

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Read access to selected repos

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Customers control which repos are visible to the app. Scope it tightly during a pilot, expand later.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ STEP 3 · SCOPE DECISION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3Choose scope

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The first real decision is scope. Where will Claude read?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Scope controls what Claude reads. Narrower scope keeps the agent focused and the findings sharp. Point it at a wide monorepo and it has more surface to wander; the results get harder to interpret.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Your customer has a **monorepo with eight services**. They want to demo the product to their CISO next week. Where do you point the first scan?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Whole monorepo

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "More coverage means a better demo." Scan everything in one shot.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · The most security-critical service

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pick the one the CISO already worries about. Run a tight scan there.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · A random service to keep the run short

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> "Just need something to show in the meeting."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **B is right.** Narrow scope keeps the agent focused and the findings legible. Picking the service the CISO already cares about means the conversation in the room is about real risk, not exploration. Wide monorepos are not wrong; they're just a harder first run to interpret.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ STEP 4 · MODEL AND EFFORT ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4Model and effort

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two configuration calls. Both default to the right answer.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The scan dialog asks for a model and an effort level. Recommend Opus 4.7 unless your customer has a specific reason to use something else; that's where the depth of reasoning lives. Effort controls how hard the agent works. The dialog itself is short: repository, branch, scope, model, effort.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Customer is paying close attention to AI spend. They want a **first scan that's defensible cost-wise**, on a non-critical service. Standard or Extended effort?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Standard

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reasonable depth, lower token spend. Good first impression.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Extended

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Deeper reasoning, more findings, higher cost. Reach further.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Standard is the right call here.** Extended runs longer and uses more tokens; you trade higher cost for additional findings. On a first scan with cost scrutiny, Standard demonstrates value without forcing a budget conversation. Save Extended for the security-critical service where the customer wants the deepest pass possible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ STEP 5 · RUN AND WATCH ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5Run and watch

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The agent narrates as it works. It's worth showing customers.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A live activity feed shows what the agent is doing in plain language: connecting, fetching, surveying structure, mapping entry points. Each status update is the agent's reasoning surfaced in plain language. That kind of transparency lands differently with sceptical engineers than a results slide ever would.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ VIDEO · SCAN RUNNING ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It's worth pausing on this in a customer demo. Most security teams have never watched an AI reason through their code. When you pause on the activity feed and narrate what the agent is doing, you'll often see the conversation in the room shift, even with sceptical engineers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ SETUP PRINCIPLES ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Setup principles · the short version

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three rules that keep your first scan useful.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Rule one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Narrow before broad

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Tighter scope, sharper signal. Expand the scan after the first run lands.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Rule two

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Opus 4.7 unless told otherwise

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> It is the depth of reasoning the product was designed around. Anything else is an edge case.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Rule three

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Show the scan, not just the result

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The activity feed is itself the demo. The findings are the deliverable that follows.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In practice, your first customer scans will look like this: pick the service the security team already loses sleep over, point the agent there, run on Opus 4.7 at Standard effort, and show the room the activity feed while it works. That sequence builds trust and gets you to a real conversation about findings.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 2 of 4 complete You can run a scan. *Now you have findings.* You know how to connect a repo and which two configuration calls matter: **narrow scope** and **Opus 4.7 at Standard**. And the activity feed isn't a backup; it's part of the demo. Up next · Lesson 3 Reading your findings A scan returns seven findings, and not all of them deserve the same response. The next lesson covers how partners read the list and what each finding contains, so you can help your customer prioritize what matters.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
