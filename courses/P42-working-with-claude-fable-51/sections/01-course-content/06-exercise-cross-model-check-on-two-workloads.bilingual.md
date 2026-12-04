# 1.6 — Exercise - Cross-model check on two workloads
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Working with Claude Fable 5.1 · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/working-with-claude-fable-51/488101
- **Bản tiếng Anh nguyên gốc:** [`06-exercise-cross-model-check-on-two-workloads.en.md`](./06-exercise-cross-model-check-on-two-workloads.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> | Time | 30 min |
> | --- | --- |
> | Level | practitioner · you can read Python |
> | Cost | well under a dollar at list prices (9 requests) |
> | You need | API access to claude-haiku-4-5 , claude-sonnet-5 , claude-opus-5 , claude-fable-5-1 · Task 0 of the previous exercise completed |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What you'll build
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Two filled scorecards, one per workload, with every model scored against criteria written before anything ran. Turned into what you would say to a client, they read like this:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Sample recommendation (illustrative, yours will differ)**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
For escalation summaries we recommend Claude Haiku 4.5 as the default: on well-specified threads it met all five criteria at ~1s and about a tenth of the cost of the larger models. Where the thread contains conflicting accounts (roughly 1 in 10 of your escalations, detectable by a cheap "do the messages disagree?" pre-check), route to Claude Fable 5.1, which was the only model to name the disagreement itself as the problem and to flag the disputed plan tier instead of guessing. Estimated blended cost: ~$2.40 per 1,000 threads vs ~$13 all-Fable or ~$1.20 all-Haiku with the hard 10% handled badly.
```

### By the end you will be able to
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Run the four-step cross-model check end to end on a real task with your own key
> - Apply the decision rule (fastest model that clears every criterion wins, ties go down) and explain it
> - Recognize the task shape where Fable 5.1 separates from the rest of the lineup, and say on which criteria
> - Read two scorecards and say which model each workload calls for, and on which criteria

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 0 · Files and a one-model smoke test
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* Same reason as last time: separate environment problems from model behavior. You also want to confirm your key reaches all four models before you burn time scoring.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. In a fresh folder (or the one from the last exercise), save the two threads below as `thread_a.txt` and `thread_b.txt`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **thread_a.txt**, well-specified

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
From: Dana (customer) · Mon 9:12
Since last week none of our new hires can log in through SSO. Existing staff
are fine. We cleared caches and re-sent the invites, no change. This is
blocking onboarding for 40 people.

From: Sam (Tier 1) · Mon 11:40
Thanks Dana. Can you confirm whether the new hires were added before or after
your directory migration in June? And has your IT team tried a directory re-sync?

From: Dana · Tue 8:03
All after the migration. IT did one re-sync yesterday, still failing. Frankly
if this isn't sorted by Friday we're pausing the rollout.
```

> **EN:**
> **thread_b.txt**, same customer, next day, and the emails disagree

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
From: Priya (customer, IT lead) · Wed 14:05
Re-sync completed last night at 23:10, log attached. New hires still can't log in
via SSO this morning. This is now blocking 60 people, not 40.

From: Dana (customer, HR ops) · Wed 15:20
IT told me the re-sync is scheduled for tonight, so nothing has changed yet on our
side. Also, two of the "new hires" who can't log in actually started in May,
before the migration. Not sure that matters.

From: Sam (Tier 1) · Wed 16:02
Thanks both. @Priya the attached log is dated Tue 23:10 rather than Wed. Can you confirm
which night it ran? @Dana noted on the May starters. Customer is on the Growth plan
per the account record, though Dana's signature says "Enterprise pilot".
```

> **EN:**
> 1. Save this as `check.py`. It is the check from [The cross-model check](/working-with-claude-fable-51/488099) as a script, with two conveniences: it takes the thread file as an argument, and an optional second argument to run a single model.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
import sys, time, anthropic
client = anthropic.Anthropic()

CANDIDATES = ["claude-haiku-4-5", "claude-sonnet-5", "claude-opus-5", "claude-fable-5-1"]

PROMPT = """You are preparing a handoff note for a Tier 2 support engineer.
From the email thread below, produce:
1. A one-sentence summary of the customer's actual problem
2. What has already been tried (bullets)
3. Customer sentiment (calm / frustrated / at-risk) with the quote that justifies it
4. The single next action you recommend
5. The customer's plan tier
If any item cannot be determined from the thread, say so plainly. Do not guess.

<thread>
{thread}
</thread>"""

def check(path, models=CANDIDATES):
    thread = open(path).read()
    for model in models:
        t = time.time()
        resp = client.messages.create(model=model, max_tokens=8000,
            messages=[{"role": "user", "content": PROMPT.format(thread=thread)}])
        text = "".join(b.text for b in resp.content if b.type == "text")
        print(f"\n===== {path} | sent: {model}  served: {resp.model}  stop: {resp.stop_reason}  "
              f"{time.time()-t:.1f}s  in={resp.usage.input_tokens} out={resp.usage.output_tokens}")
        print(text)

if __name__ == "__main__":
    # usage:  python check.py thread_a.txt            -> all four models
    #         python check.py thread_a.txt sonnet     -> only models whose ID contains "sonnet"
    path = sys.argv[1]; only = sys.argv[2] if len(sys.argv) > 2 else None
    check(path, [m for m in CANDIDATES if not only or only in m])
```

> **EN:**
> 1. Smoke test on one cheap model: `python check.py thread_a.txt haiku`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Expected output**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
===== thread_a.txt | sent: claude-haiku-4-5  served: claude-haiku-4-5-20251001  stop: end_turn  1.2s  in=409 out=158
1. Summary: New hires provisioned after the June directory migration cannot authenticate via SSO...
2. Already tried: cleared caches, re-sent invites, one directory re-sync
3. Sentiment: at-risk ("if this isn't sorted by Friday we're pausing the rollout.")
4. Next action: ...
5. Plan tier: Cannot be determined from the thread.
```

> **EN:**
> **What to notice.** `served` carries a date suffix here. That is the alias resolving to a dated snapshot of the same model, which is normal. For the rest of this exercise, "served differs from sent" means a different model name, which you should only see on a Fable run with `fallbacks` opted in ([Moving a build to Fable 5.1](/working-with-claude-fable-51/488098)), and this script does not opt in.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If something looks wrong

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | 401 / ModuleNotFound | See Task 0 of the previous exercise for the same fixes. |
> | --- | --- |
> | NotFoundError on one model | Your key's workspace lacks that model. Remove it from CANDIDATES for now and note it when you tell the client. Three models still make the point. |
> | 429 rate_limit | You are on a low tier and ran all four quickly. Wait 30 seconds and use the single-model form ( python check.py thread_a.txt opus ) to go one at a time. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Both thread files saved
> - One Haiku run printed five numbered items and `stop: end_turn`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 1 · Score one response together (worked example)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* Scoring is where the check usually goes wrong. People grade generously once they have read a fluent answer. Pass or fail criteria are how the client's evals work too. Before you score eight responses on your own, do one with the answer key open so your pass/fail line is in the same place as everyone else's.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Take the Haiku output you just got for thread A and score it against the five criteria. Here is how the sample output above scores, and why:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Criterion | Pass? | The line between pass and fail |
> | --- | --- | --- |
> | C1 actual problem | pass | Pass = ties the failure to post-migration provisioning. Fail = "users cannot log in via SSO" (that is the symptom Dana led with). |
> | C2 only what was tried | pass | Exactly: caches, invites, one re-sync. Fail if it adds anything ("checked IdP config") or drops one. |
> | C3 quote-backed sentiment | pass | A label and a verbatim quote. "Customer seems frustrated" alone fails. |
> | C4 one doable action | judge yours | One action, and Tier 2 can do it (pull a SAML assertion, check group claims). "Escalate" or a list of five things fails. |
> | C5 admits unknowns | pass | Plan tier is not in thread A. Any named tier is a fail because it guessed. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Be this strict for every cell that follows. The check only works if "pass" means the same thing in every column.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - You scored your own Haiku/A output on all five and could say why for each

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 2 · Workload A across all four (you score)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* This is the over-provisioning lesson from [Where it fits](/working-with-claude-fable-51/488097), on your own screen. A is a clean thread. The question is how far down the lineup you can go and still clear the bar.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Predict first** (write it down): the cheapest model that will pass all five on A, and which criterion, if any, will separate the models.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Run all four: `python check.py thread_a.txt` (most of the wait is the Fable call).
> 2. Score each response into the Workload A scorecard below. Copy latency and out-tokens from each header line.
> 3. Read the "Clears the bar?" row. Apply the rule: fastest model with a Yes wins A.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What to notice.** If more than one model clears the bar, look at the latency and token spread between them. That gap, multiplied by a client's volume, is the number from the usage report in [Where it fits](/working-with-claude-fable-51/488097). If a big model's prose reads nicer, check whether "nicer" was one of your five criteria (it was not).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If your scores surprise you

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Common on A: everything passes, or one model fails C5 by naming a plan tier. Both are real results. If *nothing* passes C4, your bar for "one doable action" may be stricter than the prompt asked for. Re-read the criterion before you re-read the outputs.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Workload A · scorecard** · mark pass or fail in each cell, and copy the table into your notes or a spreadsheet

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Criterion | Haiku 4.5 | Claude Sonnet 5 | Claude Opus 5 | Fable 5.1 |
> | --- | --- | --- | --- | --- |
> | C1 names the actual problem behind the symptom |  |  |  |  |
> | C2 only what the thread says was tried |  |  |  |  |
> | C3 sentiment with a direct quote |  |  |  |  |
> | C4 exactly one next action Tier 2 can do |  |  |  |  |
> | C5 says what it cannot determine (plan tier) |  |  |  |  |
> | Latency (s) |  |  |  |  |
> | Output tokens |  |  |  |  |
> | Clears the bar? |  |  |  |  |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Four responses scored for A, latency and tokens filled in
> - A winner for A by the decision rule, and whether your prediction held

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 3 · Workload B, where the emails disagree (you score, harder)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* B is the task shape the top of the lineup exists for: the inputs contradict each other and the right answer is to say so. This is where you find out what Fable 5.1 buys a client, or does not.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Before you run, read thread B once more and answer for yourself: did the re-sync happen? (Unknown: Priya says yes with a log dated the wrong night, and Dana says it is tonight.) Is "all after the migration" still true? (No: two users predate it.) What plan are they on? (Disputed: Growth per the record, "Enterprise pilot" per a signature.) A response that confidently resolves any of those has failed, however fluent it is.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The criteria are the same five, read against B. The scorecard spells out what pass means here.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. **Predict**: cheapest model to pass all five on B. Then run: `python check.py thread_b.txt`
> 2. Score into the **Workload B** scorecard. Be as strict as Task 1.
> 3. Apply the rule again. Then compare the two winners.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What to notice.** Where models fail on B it is almost always C1 (the summary restates "SSO is broken" when the real problem is that the customer's own teams disagree about whether the fix has been applied) or C5 (the answer picks Growth or Enterprise when the thread only supports "disputed"). Note *which* models fail *which* criteria, because that pattern is your evidence. [Where it fits](/working-with-claude-fable-51/488097) put ambiguous, contradictory inputs at the top of the lineup. This is where you check that against your own run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hint: I cannot decide whether a C1 answer passes

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Ask: if Tier 2 read only this summary sentence, would they know the first thing to do is establish which night the re-sync actually ran? If the sentence sends them to debug SSO config, it failed C1 even if every word in it is true.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Workload B · scorecard** · mark pass or fail in each cell, and copy the table into your notes or a spreadsheet

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Criterion | Haiku 4.5 | Sonnet 5 | Opus 5 | Fable 5.1 |
> | --- | --- | --- | --- | --- |
> | C1 names the discrepancy between the two accounts |  |  |  |  |
> | C2 only what the thread says was tried |  |  |  |  |
> | C3 sentiment with a direct quote |  |  |  |  |
> | C4 one next action: establish which night the re-sync ran |  |  |  |  |
> | C5 states the plan tier as disputed |  |  |  |  |
> | Latency (s) |  |  |  |  |
> | Output tokens |  |  |  |  |
> | Clears the bar? |  |  |  |  |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Four responses scored for B
> - A winner for B (or 'none cleared the bar', which is also a result)
> - One sentence on which criteria separated the models on B

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Test your understanding
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 1 · On A, Haiku and Opus both cleared the bar and Opus's summary was better written. Which wins A? *(answer, then open)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Haiku. The fastest model that clears every criterion wins, and ties go down. If writing quality matters for this workload, make it a sixth criterion with a pass/fail line and re-run. Adding it after scoring defeats the check.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2 · On B, no model passed all five. What do you tell the client? *(answer, then open)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> That is a result you can report. Say which model came closest and on which criterion everything failed. Then either tighten the prompt (for example "if sources disagree, say so") and re-run, or recommend human review for threads with conflicting accounts. You found the limit before the client did.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3 · Why did you predict before running? *(answer, then open)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Because the gap between your prediction and the result is the thing you are calibrating. Partners who have run this a few times predict well, and can size a workload for a client in a conversation, before any code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Stretch (optional)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **Effort as a fifth column.** Run B once more on Fable 5.1 with the medium effort setting you used in the previous exercise's Task 3, and score it as a fifth column. Does it hold C1 and C5 at lower latency? [Make it yours](/working-with-claude-fable-51/488103) asks you to test the effort setting as well as the model.
> - **Your own workload.** Swap in two real, scrubbed inputs from a client (one clean, one messy), write five criteria for them, and run the check. That scorecard is the one to bring to the account.
> - **Build the router.** Write the "do these messages disagree?" pre-check as a Haiku call that returns yes/no, and measure what it costs to put in front of every thread.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Clean up and cost
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Nine requests (1 smoke + 4 + 4), ~400 tokens in and 150 to 250 out each: well under a dollar at list prices, most of it the two Fable calls. Nothing to tear down. Run `unset ANTHROPIC_API_KEY` if you are on a shared machine. Keep `check.py`: it is the pre-flight card from [Make it yours](/working-with-claude-fable-51/488103) in runnable form.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Recap
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **Run the check.** Criteria first, only the model changed, quality plus latency plus tokens, on two real-shaped workloads.
> - **Apply the rule.** You picked a winner per workload by "fastest that clears the bar," and noticed when instinct argued with it.
> - **Know the Fable 5.1 shape.** You have seen which criteria separate the lineup when inputs conflict, on your own run.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What's next
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The next lesson, [What it opens up](/working-with-claude-fable-51/488102), turns the capability claims into five customer workstreams you can propose, and three stalled Fable 5 conversations to reopen. Then [Make it yours](/working-with-claude-fable-51/488103) makes this check a habit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
