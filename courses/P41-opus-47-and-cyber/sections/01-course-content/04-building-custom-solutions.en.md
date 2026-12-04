# 1.4 — Building Custom Solutions

- **Source:** https://anthropic-partners.skilljar.com/opus-47-and-cyber/486149

---

### Video

[Embedded: Building Custom Solutions](https://www.youtube-nocookie.com/embed/ZG1YI5Gg-_c)

════════════════════════════════════════════════════════════════════════════════ COURSE 2 · LESSON 4 · BUILDING CUSTOM SOLUTIONS Single-page HTML for Skilljar embed. Self-contained. ═══════════════════════════════════════════════════════════════════════════════

═══ HERO ═══

Lesson 4 of 5 · Course: Opus 4.7 and Cyber

## The methodology is open. Now build on it.

Lesson 2 covered the loop. Lesson 3 settled the model. This one is the scaffold your engineers will actually write, the levers worth customizing per customer, and the two ways to go to market where partners are winning real work today.

The market, from Anthropic's partner team

## What security teams are asking for, and where they're getting stuck.

Before the harness, the business context. Janak Sevak from Anthropic's partner team covers the signals the market is sending: what security teams want to do with Claude, where they're struggling to get started, and the two ways partners are going to market right now. This is the framing the rest of the lesson builds on.

═══ VIDEO · MARKET SIGNALS AND PARTNER OPPS ═══

Teams that know they want this but can't figure out step zero are exactly where the harness work below becomes a partner deliverable, not just a technical exercise.

═══ THE HARNESS PATTERN ═══

The harness, in plain English

## Wrap the methodology in code your customer can run.

The thirty-line version is something an engineer can ship in an afternoon. The point isn't proprietary cleverness; it's getting Nick's loop into the customer's environment, parallelized, with output your security team can pick up the next morning.

What follows is one of the simplest harnesses that does real work. It's deliberately uninteresting; the value partners add comes from the four customization points marked in the code, and from the offerings built around them.

═══ THE CODE ═══

Custom harness scaffold

## Thirty lines of Python. Four sections to adapt.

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

A working harness in roughly thirty lines. Four sections marked for per-customer adaptation.

═══ THE LEVERS ═══

Where the customization happens

## Four levers, per customer engagement.

These are the four sections marked in the code. Each one is where partner engineers add value. Get them right per customer, and the harness goes from a script that runs to a scanner that produces useful findings on the customer's actual codebase.

01

Configuration

Codebase path, output directory, model selection. The model line is where you'd swap Opus 4.7 for an internal variant if the customer has bespoke access.

02

Prompt template

The CTF framing stays. The hint line, additional context, and the kinds of bugs you're prioritizing get tuned per engagement. Web apps and embedded systems read very differently.

03

Target list

The most important section. Smarter target selection (entry points first, exclude vendored code, prioritize functions touched in the last quarter) is where most of the per-customer engineering work lives.

04

Execution and output

Parallelization level, retry logic, output formatting, integration with the customer's ticketing system. This is where the harness becomes part of the customer's workflow rather than a one-off script.

═══ PARTNER OFFERINGS ═══

Where partners are winning work

## Two ways to go to market.

These are the offerings where partner-built services are landing today. Claude Security anchors the managed and remediation work. Opus 4.7 powers the more opinionated, higher-complexity builds.

Claude Security

Code Security at Scale

Managed code-security service

Scheduled scans on customer cadence; you own triage, ticketing, and SLAs.

Vulnerability remediation as a service

Take findings through patch authoring, validation, regression, and merge.

M&A and pre-acquisition code review

Finite, high-stakes engagement; clear scope, premium pricing.

Opus 4.7

Opinionated offer built to needs

Agentic SOC / SIEM augmentation

Alert triage, enrichment, absorb L1 workload, wired into existing SOAR.

Web application red-teaming as a service

Productize the 6-week consulting engagement into a continuous capability.

Threat exposure management

Continuous reasoning across web, SaaS, source code, and identity.

═══ ACTIVITY · MATCH THE OFFERING ═══

Activity · Match the offering

## A customer request lands on your desk. Which offering do you scope?

One scenario, three options. The wrong answers are real adjacent offerings, just the wrong shape for what this customer is asking.

Decision · Scenario

A regional bank wants **ongoing AI-powered vulnerability scanning** of their 30 microservices, on a quarterly cadence. They don't want to staff internal AI/security engineers. Which offering do you scope?

A · Code security at scale (managed scanning)

You run the scans on their cadence, deliver findings, own triage and SLAs.

B · Custom Opus 4.7 build (bespoke scanner)

A scoped engagement to build them a custom scanner they'll then run in-house.

C · Pre-acquisition code review

A finite, high-stakes engagement on a single codebase with a hard deadline.

**A is the answer.** The bank wants ongoing scanning on a recurring cadence and explicitly doesn't want to staff for it. That's the managed-service shape. B builds them a tool they'd then have to run, which contradicts the no-staffing constraint. C is M&A: high-stakes, finite, deadline-driven; the bank's request is recurring, not finite. Right-sizing the offering to the customer's actual ask is the partner skill this lesson is teaching.

═══ LESSON CLOSE ═══ Lesson 4 of 5 complete You can build it. *Last, you govern it.* You can sketch the harness, name the four levers your engineers will adapt, and match each customer ask to the right offering: Claude Security or an Opus 4.7 build. That's enough to scope and price real partner work. Up next · Lesson 5 Governance and next steps Why Mythos is held back. Why the safeguards matter for your customers. What Anthropic provides to support partners building in this space (best practices, cookbook, runbook, Applied AI team, training). And where to take this when you're ready to engage.
