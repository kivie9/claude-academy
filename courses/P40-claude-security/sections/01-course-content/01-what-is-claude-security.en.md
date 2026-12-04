# 1.1 — What is Claude Security

- **Source:** https://anthropic-partners.skilljar.com/claude-security/486142

---

### Video

[Embedded: What is Claude Security](https://www.youtube-nocookie.com/embed/l3AxbP7DoTA)

════════════════════════════════════════════════════════════════════════════════ COURSE 1 · LESSON 1 · WHAT IS CLAUDE SECURITY? Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

═══ HERO ═══

Lesson 1 of 4 · Course: Claude Security

## A scanner that thinks like a security researcher

There's usually a long stretch between spotting a vulnerability and actually shipping the fix. Claude Security was built to make that stretch shorter. In this lesson we'll walk through what it does, what it doesn't, and where it lands inside a customer's existing stack.

═══ THE PROBLEM TO SOLVE ═══

The problem to solve

## Most security teams know where their vulnerabilities are. Getting to them is the harder part.

Traditional scanners flag more issues than any team can realistically work through, so the backlog keeps growing and the real risks end up buried somewhere inside it. That space between finding something and actually fixing it is where a lot of organizations end up stuck.

Claude Security was built to live in that space. It reads code the way a security researcher would, looking at how a function is actually being used, checking that what it found is real, and drafting a patch you can take forward. The net effect is less time spent triaging noise, and more time on the fixes that actually reduce a customer's exposure.

Hear from Michael Moore, Head of Cybersecurity Products on Anthropic's release of Claude Security.

═══ VIDEO · MICHAEL INTRO ═══

═══ WHAT IT IS ═══

What it is

## An AI-powered vulnerability finder and patcher.

When you're describing Claude Security to a customer, there are really three ideas worth leading with. Everything else tends to follow from these.

01

It reads code like a researcher

Powered by Opus 4.7, it reasons about how a function is actually being used, not just what the syntax looks like. That's how it catches the things regex and SAST tools tend to walk right past.

02

It validates what it finds

Before any finding reaches you, an adversarial verification step checks that the vulnerability is actually real. What ends up in front of you is a list of high true-positives, not another inbox full of maybes.

03

It proposes the fix

Once a vulnerability is confirmed, the finding hands off to a Claude Code session that drafts the patch and opens a PR. The team still reviews and ships, but Claude has already done a lot of the early lift.

═══ WHAT IT IS NOT (SORT INTERACTION) ═══

What it is not

## How to position it accurately. And the misconceptions that get in the way

Over-claiming is one of the fastest ways to lose credibility in a customer meeting. For each statement below, decide whether it actually describes Claude Security or whether it's the kind of misconception you'd want to gently correct.

True or false? Select an answer for each statement.

"Claude Security tests your live production system for vulnerabilities."

True False

False. Claude Security reads code rather than running systems. For runtime testing, your customer will still want DAST or pen testing alongside it.

"Claude Security replaces the existing scanner suite."

True False

False. It's better positioned as a complement. Claude tends to surface the things regex and SAST tools miss, while the existing stack still does the work it was bought for.

"Claude Security can find and propose fixes for real vulnerabilities, including some that have lived in widely-used code for decades."

True False

True. Anthropic and partners have already used Opus 4.6 and 4.7 to surface a 27-year-old OpenBSD bug, a 16-year-old FFmpeg miss, and crypto bypasses sitting inside libraries that ship on five billion devices.

"Claude Security is a code review tool for general code quality and style."

True False

False. It's purpose-built for vulnerability discovery and patching, so it isn't a linter, a refactoring tool, or a style checker.

**The framing to bring into a customer conversation:** Claude Security is an AI-powered vulnerability finder that reads code rather than running systems, and works alongside the tools your customer already has. It doesn't test running systems, it doesn't replace an existing scanner stack, and it isn't a generic code reviewer. Once those four boundaries are clear, the rest of the conversation tends to get easier.

═══ WHERE IT FITS ═══

Where it fits

## It complements your customer's existing stack. It does not replace it.

On the CyberGym benchmark for autonomous vulnerability discovery, Opus 4.7 finds 90% of vulnerabilities while Mythos Preview reaches 97%. In practice, that 7-point gap rarely matters, because most organizations can't realistically patch everything either tool surfaces anyway.

Existing tools

SAST, DAST, fuzzers, SOC tooling

Strong on volume coverage and on the bugs they were originally designed to catch. Less effective on novel vulnerabilities, deeper semantic issues, and the long tail of findings no one ever quite gets around to triaging.

Claude Security

Reasoned, validated, ready-to-fix

Reads code in context, checks each finding before it surfaces, and then hands off to Claude Code with the patch already drafted. Your customer keeps their existing stack and picks up the layer that finally closes the loop.

═══ THE 90% NUMBER ═══

The number that matters

## 90% catch rate. Practically equivalent to Mythos for most customers.

On the CyberGym benchmark for autonomous vulnerability discovery, Opus 4.7 finds 90% of vulnerabilities while Mythos Preview reaches 97%. In practice, that 7-point gap rarely matters, because most organizations can't realistically patch everything either tool surfaces anyway.

90%

Opus 4.7 · CyberGym benchmark

Mythos Preview97%

Opus 4.790%

The 90 vs 97 number is really an academic distinction more than a practical one.

═══ LESSON CLOSE ═══ Lesson 1 of 4 complete Now you can position it. *Next, you run one.* You can now describe what Claude Security **is**, what it **is not**, and where it sits inside a customer's existing stack. The 90% number gives you a real anchor when comparing it to Mythos. That's enough to ground a real customer conversation. Up next · Lesson 2 Setting up your first scan A walkthrough of the live product. By the end, you'll know what to demo, where the meaningful configuration calls live, and how to sound credible when a customer asks how it all actually runs.
