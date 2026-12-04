# 1.1 — The Cyber Security Moment
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Opus 4.7 and Cyber · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/opus-47-and-cyber/486146
- **Bản tiếng Anh nguyên gốc:** [`01-the-cyber-security-moment.en.md`](./01-the-cyber-security-moment.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ COURSE 2 · LESSON 1 · THE CYBERSECURITY MOMENT Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 1 of 5 · Course: Opus 4.7 and Cyber

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## AI is changing how bugs get found.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Traditional scanners and fuzzers have served the industry for decades. They're still useful, and they're hitting their limits at the same time. This lesson is about what AI is now surfacing in real production code, and what that means for the customers you work with.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ WHY NOW ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Why now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Traditional tools have a ceiling.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Regex-based scanners and SAST tools are good at the bugs they were designed to catch. They look for known patterns: SQL injection shapes, common buffer-handling mistakes, unsafe API calls. The work is mechanical and repeatable, and it leaves a real gap.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The bugs they miss are the ones that need reasoning. Bugs that depend on how a function is called, on the state of memory across a sequence of operations, on the interaction between subsystems that no individual rule was written to inspect. These bugs are still in production code, often for decades, and they don't show up until somebody reads the file with intent.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE STATS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Real bugs, found by reading code

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Six numbers worth knowing.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are vulnerabilities Nicholas Carlini, a Research Scientist at Anthropic, his team, and partners have surfaced with Claude in production codebases. None of them are theoretical. Several of them sat in widely-deployed code for years, in some cases decades, before AI read the file and noticed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 27yr

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> remote-crash bug

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> OpenBSD

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Unnoticed in the source tree since 1998. Found by reading the code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 16yr

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> bug missed by fuzzers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> FFmpeg

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Existing fuzzers had hit the surrounding code more than five million times without catching it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 10

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> full priv-esc attacks

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Linux kernel

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Multiple distinct bugs chained end-to-end into a working privilege escalation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 5

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> billion devices affected

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> wolfSSL

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> One critical and eight high-severity vulnerabilities in a cryptography library shipped across an estimated five billion devices.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 4

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> complete auth bypasses

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Crypto libraries

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Across all major libraries. Includes complete certificate bypasses and weaknesses in authenticated encryption.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2hr

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> patch to exploit

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Closed-source OS

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Time to turn a publicly released patch into a fully working exploit, autonomously, with no human in the loop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Source: Nicholas Carlini's research and partner engagements with Claude.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ WHAT'S CHANGED ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What's actually different now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## AI reads code with the context that scanners can't carry.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A scanner sees a pattern. Claude sees a function in the context of how it's used, what data flows through it, what assumptions the surrounding code relies on, and what an attacker would have to do to reach it. That's the shift that makes the numbers above possible.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The practical version

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Traditional tools catch bugs that fit known shapes. Claude surfaces the ones that need reasoning: bugs that depend on context, call sequence, or cross-subsystem state. The two run together and most customers end up using both, and the question for partners is how to help them get from "we've found new things" to "we've shipped the fix."

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ WHERE YOU FIT IN ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where you fit in

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## This is a moment partners are well-placed to help with.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Security teams are watching this shift happen and asking the same set of questions. How does the model actually work? How do we set it up? What does the output look like when it lands in our backlog? How do we govern it? These are the questions you're about to answer.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The rest of this course is structured around those questions. Lesson 2 walks through how Claude finds bugs, end to end. Lesson 3 puts Opus 4.7 alongside Mythos so you understand the trade-offs. Lesson 4 shows the custom harness pattern your engineers will actually use. Lesson 5 covers the governance and the partner support that comes with all of it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 1 of 5 complete You know what's changed. *Next, how it works.* You can now explain to a customer why this moment is different, what kinds of bugs are surfacing, and where the limits of traditional tools sit. That's the framing your conversations will rest on for the rest of the course. Up next · Lesson 2 How AI finds vulnerabilities A walk through the actual methodology Nicholas's team uses: sandbox the model, frame the task as a capture-the-flag, let it explore, read what it finds. The simple version, the smart version, and what each gets you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
