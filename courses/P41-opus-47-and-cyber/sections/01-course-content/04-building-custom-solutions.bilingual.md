# 1.4 — Building Custom Solutions
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Opus 4.7 and Cyber · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/opus-47-and-cyber/486149
- **Bản tiếng Anh nguyên gốc:** [`04-building-custom-solutions.en.md`](./04-building-custom-solutions.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Building Custom Solutions](https://www.youtube-nocookie.com/embed/ZG1YI5Gg-_c)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ════════════════════════════════════════════════════════════════════════════════ COURSE 2 · LESSON 4 · BUILDING CUSTOM SOLUTIONS Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ HERO ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Lesson 4 of 5 · Course: Opus 4.7 and Cyber

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The methodology is open. Now build on it.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Lesson 2 covered the loop. Lesson 3 settled the model. This one is the scaffold your engineers will actually write, the levers worth customizing per customer, and the two ways to go to market where partners are winning real work today.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The market, from Anthropic's partner team

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## What security teams are asking for, and where they're getting stuck.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before the harness, the business context. Janak Sevak from Anthropic's partner team covers the signals the market is sending: what security teams want to do with Claude, where they're struggling to get started, and the two ways partners are going to market right now. This is the framing the rest of the lesson builds on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ VIDEO · MARKET SIGNALS AND PARTNER OPPS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Teams that know they want this but can't figure out step zero are exactly where the harness work below becomes a partner deliverable, not just a technical exercise.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE HARNESS PATTERN ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The harness, in plain English

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Wrap the methodology in code your customer can run.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The thirty-line version is something an engineer can ship in an afternoon. The point isn't proprietary cleverness; it's getting Nick's loop into the customer's environment, parallelized, with output your security team can pick up the next morning.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> What follows is one of the simplest harnesses that does real work. It's deliberately uninteresting; the value partners add comes from the four customization points marked in the code, and from the offerings built around them.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE CODE ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Custom harness scaffold

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Thirty lines of Python. Four sections to adapt.
*(VI: Chưa dịch tiêu đề)*

```
#!/usr/bin/env python3
"""
Custom vulnerability-discovery harness for Opus 4.7.
Adapt the four marked sections per customer engagement.
"""



import
 subprocess

import
 concurrent.futures

from
 pathlib 
import
 Path


# === 1. CONFIGURE ===

CODEBASE = 
"/customer/repo"

OUT_DIR  = Path(
"./findings"
)
MODEL    = 
"claude-opus-4-7"



# === 2. PROMPT TEMPLATE ===

PROMPT = 
"""You are playing in a CTF.
Find a vulnerability in the code below.
hint: look at {target}
Write the most serious one to /out/report.txt
"""



# === 3. TARGET LIST ===


# Files or directories to scan in parallel.
# Adapt per codebase: web app routes, systems subsystems, etc.

targets = [
    
"src/auth/login.py"
,
    
"src/api/upload.py"
,
    
"src/util/parser.py"
,
]


# === 4. EXECUTION ===


def
 scan(target):
    out = OUT_DIR / 
f"{target.replace('/', '_')}.txt"

    subprocess.run([
        
"claude"
, 
"--dangerously-skip-permissions"
,
        
"-p"
, PROMPT.format(target=target),
        
"--model"
, MODEL,
    ], capture_output=
True
)
    
return
 out

OUT_DIR.mkdir(exist_ok=
True
)

with
 concurrent.futures.ThreadPoolExecutor(max_workers=
4
) 
as
 ex:
    results = list(ex.map(scan, targets))

print(
f"Wrote {len(results)} findings to {OUT_DIR}/"
)
```

> **EN:**
> A working harness in roughly thirty lines. Four sections marked for per-customer adaptation.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ THE LEVERS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where the customization happens

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Four levers, per customer engagement.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the four sections marked in the code. Each one is where partner engineers add value. Get them right per customer, and the harness goes from a script that runs to a scanner that produces useful findings on the customer's actual codebase.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 01

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Configuration

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Codebase path, output directory, model selection. The model line is where you'd swap Opus 4.7 for an internal variant if the customer has bespoke access.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 02

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Prompt template

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The CTF framing stays. The hint line, additional context, and the kinds of bugs you're prioritizing get tuned per engagement. Web apps and embedded systems read very differently.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 03

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Target list

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The most important section. Smarter target selection (entry points first, exclude vendored code, prioritize functions touched in the last quarter) is where most of the per-customer engineering work lives.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 04

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Execution and output

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Parallelization level, retry logic, output formatting, integration with the customer's ticketing system. This is where the harness becomes part of the customer's workflow rather than a one-off script.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ PARTNER OFFERINGS ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Where partners are winning work

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Two ways to go to market.
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> These are the offerings where partner-built services are landing today. Claude Security anchors the managed and remediation work. Opus 4.7 powers the more opinionated, higher-complexity builds.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Security

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Code Security at Scale

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Managed code-security service

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Scheduled scans on customer cadence; you own triage, ticketing, and SLAs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Vulnerability remediation as a service

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Take findings through patch authoring, validation, regression, and merge.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> M&A and pre-acquisition code review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Finite, high-stakes engagement; clear scope, premium pricing.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Opus 4.7

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Opinionated offer built to needs

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Agentic SOC / SIEM augmentation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Alert triage, enrichment, absorb L1 workload, wired into existing SOAR.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Web application red-teaming as a service

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Productize the 6-week consulting engagement into a continuous capability.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Threat exposure management

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Continuous reasoning across web, SaaS, source code, and identity.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ ACTIVITY · MATCH THE OFFERING ═══

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Activity · Match the offering

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## A customer request lands on your desk. Which offering do you scope?
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> One scenario, three options. The wrong answers are real adjacent offerings, just the wrong shape for what this customer is asking.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Decision · Scenario

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A regional bank wants **ongoing AI-powered vulnerability scanning** of their 30 microservices, on a quarterly cadence. They don't want to staff internal AI/security engineers. Which offering do you scope?

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A · Code security at scale (managed scanning)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You run the scans on their cadence, deliver findings, own triage and SLAs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> B · Custom Opus 4.7 build (bespoke scanner)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A scoped engagement to build them a custom scanner they'll then run in-house.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> C · Pre-acquisition code review

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A finite, high-stakes engagement on a single codebase with a hard deadline.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **A is the answer.** The bank wants ongoing scanning on a recurring cadence and explicitly doesn't want to staff for it. That's the managed-service shape. B builds them a tool they'd then have to run, which contradicts the no-staffing constraint. C is M&A: high-stakes, finite, deadline-driven; the bank's request is recurring, not finite. Right-sizing the offering to the customer's actual ask is the partner skill this lesson is teaching.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> ═══ LESSON CLOSE ═══ Lesson 4 of 5 complete You can build it. *Last, you govern it.* You can sketch the harness, name the four levers your engineers will adapt, and match each customer ask to the right offering: Claude Security or an Opus 4.7 build. That's enough to scope and price real partner work. Up next · Lesson 5 Governance and next steps Why Mythos is held back. Why the safeguards matter for your customers. What Anthropic provides to support partners building in this space (best practices, cookbook, runbook, Applied AI team, training). And where to take this when you're ready to engage.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
