# 1.1 — Diagnosing Underperforming Prompts and Outputs
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Troubleshooting & Optimization · **Chương 1:** Diagnosing Underperformance
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/troubleshooting-optimization/486642/scorm/3116chkqltc8i
- **Bản tiếng Anh nguyên gốc:** [`01-diagnosing-underperforming-prompts-and-outputs.en.md`](./01-diagnosing-underperforming-prompts-and-outputs.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> *Teaching · Diagnosing Underperformance · · · 10 min*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When an output disappoints, most people do one of two unproductive things: give up and conclude "Claude can't do this," or thrash, changing random things until something works. Diagnostic skill replaces both with a sequence. Underperformance has findable root causes, and running the sequence usually turns a dead end into a five-minute fix.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## By the end of this module, you will be able to:
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - 1Diagnose why a prompt or output is underperforming and trace it to its root cause: under-specification, context overload, the wrong feature or model, or stale configuration.
> - 2Adjust your approach based on the output you get, turning recurring corrections into fixes that persist instead of repeating the same manual work.
> - 3Optimize a workflow for efficiency by promoting shared context, format, and verification steps into Projects, Skills, and standing instructions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Common failure patterns and their root causes
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The four produce similar-looking bad output, so read the symptom timing for which one you are in. Flip each card.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> First response wrong

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Under-specification
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Under-specification. The prompt left out context, constraints, or the format. The most common cause, and the cheapest to fix: add what was missing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Degraded over time

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Context overload
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Context overload. A long conversation has approached the context limit, and earlier content has been automatically summarized to make room; detail can compress, so early instructions lose force. The fix is a restart or a summary, not a better prompt.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Specific error type

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Wrong feature or model
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Wrong feature or model. Asking for a calculation in prose instead of code execution, or a deep analysis from a model tier chosen for speed. The fix is the right tool, not more prompting.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Used to work

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

#### Stale configuration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Flip ↻

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Stale configuration. A standing instruction, knowledge source, or Skill has drifted out of date and is degrading output silently. The fix is maintenance, covered in Module 5.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The four patterns produce similar-looking bad output, so the skill is reading the symptom for which one you are in. Under-specification shows up from the very first response: the output was never right, because the prompt never carried what it needed. Context overload shows up partway through a good session: it started fine and degraded as the conversation grew. Wrong features show up as specific, repeatable error types: numbers that are subtly off (needs code execution) or shallow analysis on a task that needs depth (wrong model tier). Stale configuration shows up as "it used to work": the same setup that produced good output last month now does not, because something it depends on drifted. The timing and pattern: first response-wrong, degraded-over-time, specific-error-type, or used-to-work. Each points at a different fix.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Isolating the cause
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before blaming the tool, locate the failure. Is it the prompt (specification), the context (window full or wrong material loaded), the feature choice (wrong entry point, model, or no code execution), or an expectation mismatch (the task was never one Claude could do well)? Naming which of the four it is points straight to the fix.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A diagnostic sequence
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Run these in order before concluding Claude cannot do the task:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Re-read the prompt against the five components: is anything under-specified?
> 2. Check the conversation length: is context overloaded and in need of a restart or summary?
> 3. Check the feature and model: is this a calculation that needs code execution, or a complex task on a speed-tier model?
> 4. Check the configuration: are the instructions, knowledge, and Skills current?
> 5. Only then question whether the task is a fit at all.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The sequence runs cheapest-fix-first on purpose. Re-reading the prompt costs seconds and resolves the most common failure, so it goes first. Restarting from a summary costs a little more effort, so it comes second. Switching features or model and checking configuration cost even more. Questioning whether the task fits at all is last because it is the most expensive conclusion, it ends the attempt and you should only reach it after the cheaper causes are ruled out. Most people invert this: they jump to "switch to the most capable model" or "this task is impossible" first, which is the expensive move that usually was not needed. Discipline here is resisting the urge to skip to step 5.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Worked example: a failure gallery
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Four failures, four diagnoses

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **"The summary keeps missing key points."** Diagnosis: under-specification. The prompt never said which points matter. Fix: name the criteria for 'key.'

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **"It stopped following my format halfway through."** Diagnosis: context overload in a long session. Fix: restart from a summary, or persist the format to a standing instruction.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **"The numbers are subtly wrong."** Diagnosis: wrong feature. Fix: move the calculation to code execution.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **"It worked last month, now it's off."** Diagnosis: stale configuration. Fix: run the Module 5 maintenance checklist.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **"I asked it to predict next quarter's exact sales and the number was wrong."** Diagnosis: expectation mismatch. This is the step-5 case the sequence is built to reach only after the others. No prompt, restart, feature, or configuration change fixes it, because the task asks for something the tool cannot do, that is predict a future number with precision. The fix is to reshape the task into one that fits: ask for a range with stated assumptions, or a model of the drivers you can adjust. Recognizing a genuine mismatch is as much a skill as fixing a fixable failure, it stops you from burning time tuning a prompt for an output that was never available.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Run end to end, the sequence usually takes a minute or two and ends in one of two places: a specific, cheap fix (most of the time), or a confident, reasoned "this task needs reshaping" (occasionally). Either is a win, because both replace the two bad defaults with a decision you can explain. The habit of building is reaching for the sequence automatically the moment an output disappoints, before forming an opinion about whose fault it is.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Disclaimer / Notice for Educational Content

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> We built this Associate course Module 7: Troubleshooting & Optimization to help you get real work done with Claude. Treat it as educational content. It doesn't constitute legal, financial, or other professional advice, so adapt what you learn to your own situation. Our products and services evolve quickly, so certain content may contain errors or be outdated; remember to verify on Anthropic's website or docs. Examples and scenarios used in the course are illustrative and often fictitious. If the course material mentions a company or product, it doesn't mean Anthropic endorses them, they endorse Anthropic, or that we're affiliated. Also note your use of Anthropic products and services is covered by our terms, policies and documentation; if anything in this course conflicts with them, they control.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
