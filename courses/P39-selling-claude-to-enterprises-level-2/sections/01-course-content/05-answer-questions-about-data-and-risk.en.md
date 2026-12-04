# 1.5 — Answer questions about data and risk

- **Source:** https://anthropic-partners.skilljar.com/selling-claude-to-enterprises-level-2/488759

---

03 Answer questions about data and risk (data-risk). Paste into a Skilljar HTML lesson. Made by engine/skilljar.py on 2026-11-09 from the course build.

10 min

In this lesson

- Answer who handles a customer's data and where it's processed and stored, and get the customer's lawyers written answers from the account team

- Explain why a person keeps checking Claude's work, and what the Usage Policy says about high-risk uses

- Point the customer to proof without overpromising

Once a deal gets serious, the customer's lawyers, compliance, and IT teams ask who handles their data and what happens when Claude is wrong. Answer from Anthropic's written terms, never from memory, and recommend that a person keeps checking Claude's work. Some questions go to the Anthropic account team for a written answer, such as whether Anthropic will use their data to make its models better, or who's responsible when Claude is wrong.

## 1. Who handles the data, and where it goes

These four questions come up most, and where Claude runs changes some of the answers:

| They ask | What to tell them |
| --- | --- |
| Who handles our data? | The customer's data stays in its own systems until it's passed to Claude. From there, it depends on where Claude runs. On Claude Enterprise or the Claude API bought from Anthropic, Anthropic handles it. On Amazon Bedrock, AWS's service for using AI models, AWS handles it. For Claude Enterprise bought through AWS Marketplace, or Claude bought any other way, the Anthropic account team confirms in writing who handles the data. |
| Where is our data processed and stored? | If the customer buys directly from Anthropic, its data is stored in the US. Requests can be processed in several regions, including the US, Europe, Asia, and Australia. Some customers can turn on US-only processing for their requests, which is priced higher, has conditions, and works differently on Claude Enterprise and the Claude API. For Claude models used through a cloud provider, region options depend on the model and the cloud offering. The Anthropic account team confirms all of these details in writing. |
| How long is it kept? | Send the customer's lawyers Anthropic's written terms. They include exceptions the lawyers will want to read, so never give a number from memory. |
| Will you use our data to make your models better? | Don't answer this one yourself, because the customer's lawyers need the exact wording. They get the answer in writing from the Anthropic account team. |

## 2. Answer risk questions without overpromising

Risk questions are about what happens when Claude gets something wrong, and who's responsible.

| What to do | How |
| --- | --- |
| Keep a person checking Claude's work | Recommend that a person check anything Claude writes before it reaches the customer's own customers, even after the pilot works. The check catches a confident wrong answer before a customer sees it. |
| Know that some uses are high-risk | Anthropic's rules for using Claude, its Usage Policy, list some uses as high-risk, like decisions about loans or creditworthiness. For those, a qualified person has to review Claude's work before it's used, and the person who gets the advice or decision has to be told AI was used. The customer's compliance team checks its uses against the policy, so don't make that call yourself. Send them the policy. |
| Send responsibility questions to the account team | If the customer asks about legal ownership or liability, such as who's responsible when Claude is wrong, its lawyers get the answer in writing from the account team. |
| Point to proof | The customer can request Anthropic's security reports and certifications through Anthropic's Trust Center. |
| Never overpromise | Never say Claude is "fully compliant," and never say what a regulator will accept. |

You may be asked whether someone could trick Claude by hiding instructions in something it reads, like an email, a web page, or a document. This is called prompt injection, and it can come up early in discovery. Anthropic builds defenses against it, but no AI agent is completely immune. The best protection is to give Claude access only to what a task needs, and keep a person approving important actions.

## Summary

Answer data and risk questions from what Anthropic has in writing, and keep a person checking Claude's work. Send questions about making models better with their data, or about legal responsibility, to the account team for a written answer. Clear answers help the customer's risk, compliance, and IT teams approve the deal sooner.

The customer scenarios in this course are invented examples. Don't quote their numbers to customers.
