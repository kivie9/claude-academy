# 1.5 — ZDR, custom retention, data usage policy

- **Source:** https://anthropic-partners.skilljar.com/security-and-governance/486617

---

HERO

LESSON 5 OF 6 · SECURITY AND GOVERNANCE

## Three controls on your client's data, and how to recommend the right one

By the end of this lesson, you can answer a client's data retention questions accurately and identify when ZDR or a BAA needs to be in the engagement scope.

SECTION 1: Three levers, often confused

Three levers, often confused

## No-training, custom retention, and ZDR are three different things. Clients often ask for all three when they need one.

01

No-training commitmentDefault

Enterprise data is never used to train Claude models. Applies to all enterprise plans by default. No separate agreement or configuration required.

**What it does not do:** it doesn't change how long data is stored or who can access it. A client worried about retention or staff access needs a different lever, this one is already on.

02

Custom data retentionAdmin-set

Admins configure retention windows per surface, from 1 day to indefinite. Controlled from the admin console. Not the same as ZDR.

**The usual real answer:** when a client asks "how long do you keep our data," this is almost always what addresses it, and it's self-serve in the console, no contract needed.

03

Zero Data RetentionContract

Anthropic stores no inputs or outputs. Requires a separate Anthropic agreement, not self-serve from the admin console. Applies to eligible APIs including Claude Code.

**The catch on timing:** because it needs a separate agreement, raise it in the sales cycle, not at go-live. A client expecting to toggle it in the console will be waiting on a contract.

04

HIPAA pathContract

BAA plus ZDR activated. When both are in place, the BAA automatically extends to Claude Code. ZDR is the prerequisite for Claude Code HIPAA coverage.

**The dependency to flag:** a BAA alone is not enough for Claude Code, ZDR must be active too. If a healthcare client is in scope, raise both with the Anthropic AE early.

The most common client confusion: they ask for ZDR when they actually want custom retention. ZDR means Anthropic holds nothing at all. Custom retention means you control how long it's held. Both can coexist with the no-training commitment, which all enterprise clients already have.

Parsing the client ask

When a client security officer says 'can you ensure Anthropic does not keep any of our code?', this question is almost always about custom retention: they want to know who can access conversation data and for how long. It is rarely about zero data retention (ZDR), which requires a separate BAA and custom contract. Start by asking: 'Are you concerned about Anthropic staff accessing your data, or about data being used to train future models?' The answer tells you whether standard enterprise data protections address the concern, or whether a ZDR contract discussion is actually warranted.

Parse the ask · try it

A client says the following on a call. Which control actually addresses what they're asking for?

Not started

"How long does Anthropic hold on to our conversations, and can we control that?"

Which control addresses this?

No-training Custom retention ZDR BAA + ZDR

**Custom retention.** They're asking about duration and control, which is admin-configurable in the console from 1 day to indefinite. No contract needed. This is the most common real answer behind a vague "do you keep our data" question.

"We need a guarantee our code is never used to improve your models."

Which control addresses this?

No-training Custom retention ZDR BAA + ZDR

**No-training.** This is about model training specifically, which the no-training commitment already covers on every enterprise plan, by default, no configuration. The reassuring answer is that they already have it.

"For this workload, Anthropic must not store our inputs or outputs at all, anywhere."

Which control addresses this?

No-training Custom retention ZDR BAA + ZDR

**ZDR.** "Store nothing at all" is the genuine ZDR case, not retention tuning. Flag that it needs a separate Anthropic agreement and isn't self-serve, so it belongs in the sales cycle, not at go-live.

"We handle PHI and need Claude Code covered under our BAA."

Which control addresses this?

No-training Custom retention ZDR BAA + ZDR

**BAA + ZDR.** A BAA alone doesn't cover Claude Code, ZDR must be active too, and then the BAA extends automatically. Raise both with the Anthropic AE early when a healthcare client is in scope.

Reset

SECTION 2: Default retention by surface

Default retention

## Different surfaces have different defaults. Knowing them prevents surprises at go-live.

Surface

Claude.ai Enterprise

Admin-configurable, minimum 30 days, indefinite by default unless the admin changes it.

**Go-live note:** the default is indefinite, so if a client expects a bounded window, someone has to set it. Don't assume a shorter default exists.

Surface

Claude Code

Admin-configurable. If no retention policy is set, indefinite retention applies. Configure this before go-live, not after.

**Go-live note:** same indefinite default as Enterprise. This is the one most likely to surprise a security team mid-review, so confirm the policy is set during configuration.

Surface

Cowork (Claude's desktop productivity agent for non-developer workflows)

Chat history stored locally on device only. No server-side retention by design.

**Go-live note:** nothing to configure server-side, but flag that history lives on the device, which shifts the question to endpoint management rather than Anthropic retention.

Surface

Office Agents (Claude integrations within Microsoft Office applications)

30-day product-enforced automatic deletion. Not configurable by the admin.

**Go-live note:** the one surface with a fixed, non-configurable window. A client wanting a different period here can't have it, set that expectation early.

To remember

ZDR is not self-serve. It requires a separate Anthropic agreement. Raise this in the sales cycle, not at go-live, or the client will be waiting.

SORT / TRUE-FALSE INTERACTION

Check your understanding

## What's true about data controls?

These distinctions come up in almost every enterprise security conversation.

Activity · True or false? Select an answer for each statement.

**0** of 3 answered

"ZDR means the organization's data is not used to train Claude models."

True False

False. That's the no-training commitment, which all enterprise plans include automatically. ZDR goes further: Anthropic doesn't store inputs or outputs at all. They're separate controls and should be explained as such to avoid client confusion.

"An Enterprise customer can configure Claude Code to delete conversation data after 7 days."

True False

True. Custom data retention is admin-configurable from 1 day to indefinite. Claude Code's retention window can be set in the admin console without any separate agreement with Anthropic.

"For a healthcare client, both a BAA and ZDR are required for Claude Code to fall under HIPAA coverage."

True False

True. A BAA alone is not sufficient for Claude Code HIPAA coverage. ZDR must also be activated. When both conditions are met, the BAA automatically extends to Claude Code. Flag this to the Anthropic AE if a healthcare client is in scope.

The data controls in this lesson sit at different levels of the contract relationship. **No-training** is a policy Anthropic applies by tier. **Custom retention** is a configurable setting. **ZDR** is a contract-level agreement that requires a BAA. When a client asks about data policy, your job is to identify which level their concern actually maps to -- the answer determines whether you are pointing to a settings screen or starting a procurement conversation.

LESSON CLOSE LESSON 5 OF 6 COMPLETE Data controls are documented. Now *close the security conversation*. You can now distinguish **ZDR** from **custom retention** from the **no-training commitment**, and identify when a BAA is needed for **HIPAA coverage** of Claude Code. UP NEXT · LESSON 6 SOC 2 Type II, HIPAA, and where client controls layer in How to answer a client security questionnaire using Anthropic's certification stack and the two-bucket ownership model.
