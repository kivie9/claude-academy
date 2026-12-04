# 1.3 — Reading Your Findings
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Claude Security · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/claude-security/486144
- **Bản tiếng Anh nguyên gốc:** [`03-reading-your-findings.en.md`](./03-reading-your-findings.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Reading Your Findings](https://www.youtube-nocookie.com/embed/WjCNbHKLG9Q)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ COURSE 1 · LESSON 3 · READING YOUR FINDINGS Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 3 of 4 · Course: Claude Security

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Seven findings in front of you. Which three matter most?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A scan returns a list. The job is to find the real signal in it and help the customer act on what matters. This lesson is about reading findings the way a security researcher reads them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE LIST VIEW ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The list view

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## More than a severity bucket. You get a strategic summary.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Most scanners drop a list of severities and walk away. Claude Security opens with a written summary of what the run found and where to start, then surfaces the findings underneath. The summary tells you the story; the list is the evidence.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

![Claude Security - Findings Summary](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F436aeb9rxr1gf0g7r03dl0sle%2Fpublic%2F1779990389%2Fclaude-security_lesson4_img02_findings-summary.1779990389311.png)

> **EN:**
> Note the summary on top. That's the agent telling you where to focus.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ ANATOMY OF A FINDING ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Anatomy of a finding

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Click into one and you get a full case file.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Each finding opens into the same four-part structure. This is what your customer sees, and what their security team needs to make a confident decision.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The mechanism

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A plain-language description of the bug. What's wrong, in the function, line by line. Start there.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Impact

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What an attacker can actually do with it. Remote? Authenticated? One byte or full takeover?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reproduction

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Concrete steps to trigger the vulnerability. The bridge from finding to validation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Severity, confidence, location

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Side panel: where in the file, how confident the agent is, and the category it falls under.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

![Claude-Security-Findings-Detail](https://everpath-course-content.s3-accelerate.amazonaws.com/instructor%2F436aeb9rxr1gf0g7r03dl0sle%2Fpublic%2F1779990407%2Fclaude-security_lesson4_img02_finding-details.1779990407580.png)

> **EN:**
> A real finding detail. The structure is the same for every entry in your list.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ ADVERSARIAL VERIFICATION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why these findings are worth your time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Every finding has been argued against before you see it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Claude Security runs adversarial verification on each finding before it surfaces. A separate pass actively tries to disprove the bug. If the counter-argument holds, the finding gets dropped. What lands in your list has already survived a fight.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ VIDEO · ADVERSARIAL VERIFICATION ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ TRIAGE ACTIVITY ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activity · Triage

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Your customer has seven findings. They can patch three this sprint.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> All seven are real. Severity alone won't tell you which three to fix. Reachability and what an attacker actually gains matter just as much. Read each finding and pick the three that should ship this sprint.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pick **three findings** to fix first. After your third pick, you'll see which calls held up and why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 0 / 3 selected

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Medium

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Memory Corruption

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Off-by-one OOB write in UDP control message parser

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> src/net.c:223 · remote, unauthenticated

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Medium

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Privilege

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Pidfile creation follows symlinks as root

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> src/pmtr.c:384 · local privilege escalation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Medium

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Logic Error / DoS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Missing PID validation enables process group signal spoofing

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> src/net.c:251 · requires authenticated control channel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Low

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Auth

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Log forgery via unsanitized executable basename

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> src/pmtr.c:305 · log integrity, not exploitation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Low

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> TOCTOU / Privilege

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Symlink-following open of job stdout/stderr as root

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> src/job.c:681 · local privilege, exploitable in default config

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Low

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Memory

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Off-by-one OOB read in supervisor log line splitter

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> src/log.c:142 · local, leaks one byte adjacent to buffer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Low

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hardening

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Missing stack canaries on optional debug build target

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> build/debug.mk · build hygiene, not deployed

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The right three

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You picked X of 3 right.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Fix first:** the UDP OOB write (remote, unauthenticated, hits memory), the pidfile symlink follow as root (local privilege escalation in default deployment), and the job stdout symlink follow (same class of root-symlink risk, also exploitable in default configs).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The traps:** the missing-PID-validation finding looks Medium but requires an already-authenticated control channel, which most deployments restrict. The log-forgery and OOB-read findings affect integrity and information leak, not exploitation. The stack-canary item is a debug-only build target.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **The principle:** remote-and-unauthenticated beats authenticated-only. Privilege-escalation paths reachable in default deployments beat those requiring unusual setup. Severity tags are a starting point; impact and reachability are the conversation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reset and try again

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ CUSTOMER FRAMING ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> In the customer conversation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A finding becomes a decision. Your job is to frame the decision.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When you walk a customer through findings, the useful work is translating them. The product gives you the technical detail; the customer needs to know what it means for their risk and what fixing it actually buys them. Both sentences matter.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Try this pattern: read the finding's mechanism, say what an attacker actually gains from it, and name what the fix removes. "This is an off-by-one buffer overwrite reachable from any attacker on the network. Today, anyone who can hit your service can corrupt one byte of memory at will. Patching it closes that primitive entirely." Three sentences, and your customer can decide.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 3 of 4 complete You can read findings. *Now you ship the fix.* You know how each finding is structured and how to prioritize when severity alone isn't the whole story. You also have a framing pattern for the customer conversation: **mechanism, attacker gain, and the fix.** Up next · Lesson 4 From finding to fix One click hands the finding to a Claude Code session, which drafts a patch and opens a pull request. The next lesson walks the full path so you know exactly what your customer will experience the first time they try it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
