# 1.4 — Exercise - Migrate one call to Fable 5.1
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Working with Claude Fable 5.1 · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/working-with-claude-fable-51/488100
- **Bản tiếng Anh nguyên gốc:** [`04-exercise-migrate-one-call-to-fable-5-1.en.md`](./04-exercise-migrate-one-call-to-fable-5-1.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> | Time | 20 min |
> | --- | --- |
> | Level | practitioner · you can read Python |
> | Cost | a few US cents at list prices (3 to 4 requests) |
> | You need | an API key with access to claude-haiku-4-5 (smoke test), claude-opus-5 and claude-fable-5-1 |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What you'll build
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> You will send a real request to Claude Fable 5.1 and record what a migration decision depends on: how the output changed, how long each run took, how many tokens it used at two effort settings, and which model answered. Each run is scored the same way, against an input with a known answer. That's one test case. The client's evals in [Moving a build to Fable 5.1](/working-with-claude-fable-51/488098) run many of them. Here is how the results might look in a note to a client:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Sample migration note (yours will differ)**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
Migration note: notifier-scoping route
Output: Fable 5.1 named all 3 conflicts and assigned an owner to each; Claude Opus 5 named 2 and merged the API/billing-period issue into the plan.
Cost/latency: Opus 9.8s / 610 out-tokens · Fable default 14.2s / 540 · Fable medium 8.1s / 410. Shipping effort medium for this route.
Ops: stop_reason=end_turn on all runs, served by the model sent (no fallback). Data retention owner: J. Alvarez (customer InfoSec), meeting booked before migration.
```

### By the end you will be able to
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Apply the four Fable-tier changes from [Moving a build to Fable 5.1](/working-with-claude-fable-51/488098) to a working request and confirm it runs clean
> - Read `stop_reason` and `resp.model` off a live response and say what each value means for a client
> - Compare `effort` levels on the same request and choose one for a route, with a reason

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 0 · Set up and smoke-test
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* If the environment is broken, you want to find out now. Halfway through Task 2 it will look like a model problem.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Create an empty folder and open a terminal in it.
> 2. Install the SDK: `pip install anthropic` (already installed? `pip install -U anthropic` so you have a current client)
> 3. Put your key in the environment: `export ANTHROPIC_API_KEY=sk-ant-…` (Windows PowerShell: `$env:ANTHROPIC_API_KEY="sk-ant-…"`)
> 4. Run the smoke test:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
python -c "import anthropic; r = anthropic.Anthropic().messages.create(model='claude-haiku-4-5', max_tokens=20, messages=[{'role':'user','content':'Say ready.'}]); print(r.model, r.stop_reason, r.content[0].text)"
```

> **EN:**
> **Expected output** (illustrative; your numbers will differ)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
claude-haiku-4-5-20251001 end_turn Ready.
```

> **EN:**
> The model ID may carry a date suffix, and the text may vary. Anything shaped like that line means you are set.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If something looks wrong

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | AuthenticationError / 401 | The key is not in this shell's environment. Re-run the export in the same terminal, or check for a trailing space. |
> | --- | --- |
> | ModuleNotFoundError: anthropic | You installed into a different Python. Try python3 -m pip install anthropic and run with python3 . |
> | Using Bedrock, Google Cloud or Foundry | Swap anthropic.Anthropic() for that platform's client class ( AnthropicBedrock() , AnthropicVertex() , or the Foundry equivalent) and use that platform's model IDs. Everything else in this exercise is identical. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 1 · Run the baseline on Opus 5 (worked example)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* You need a before to compare against. This task is fully worked: you run it and read the output carefully.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Save the requirements note below as `note.txt`. Read it once yourself and count the contradictions. (There are three: hourly versus Finance's "not approved", annual-only versus all paid plans, and "no duplicate emails per billing period" versus an API that does not expose the billing period.)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
Subject: notifier service, please scope

We need a small service that emails account owners when usage crosses 80% of their plan.
* Must run hourly. (Finance said daily is fine, see their note below, but product wants hourly.)
* Only owners on annual plans. Actually all paid plans, check with Sam.
* Do NOT email anyone twice for the same threshold in a billing period.
* Use the existing usage API (v2). Note: v2 does not expose billing-period start; v1 does but is deprecated next quarter.
* Ship behind a flag by the 15th.

Finance (fwd): "Daily granularity is sufficient for invoicing purposes; hourly polling of the usage API is not approved due to cost."
```

> **EN:**
> 1. Save this as `run.py`. The `run()` function already has the changes from [Moving a build to Fable 5.1](/working-with-claude-fable-51/488098) baked in: no `thinking` parameter, generous `max_tokens`, a print line that surfaces `served` and `stop`, and the two-line `refusal` check.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
import os, sys, time, anthropic

client = anthropic.Anthropic()          # reads ANTHROPIC_API_KEY from your environment
OPUS  = "claude-opus-5"
FABLE = "claude-fable-5-1"          # current ID on the models overview page

NOTE = open("note.txt").read()
PROMPT = f"""You are the tech lead. From the note below, produce:
1. A short implementation plan (5-8 bullets)
2. A list titled CONFLICTS: every place the note contradicts itself or cannot be
   satisfied as written, and for each, what you will assume or who must decide.
Be specific. Do not smooth over disagreements.

<note>
{NOTE}
</note>"""

def run(model, **kw):
    t = time.time()
    resp = client.messages.create(model=model, max_tokens=8000,
        messages=[{"role": "user", "content": PROMPT}], **kw)
    text = "".join(b.text for b in resp.content if b.type == "text")
    print(f"\n===== sent: {model}  served: {resp.model}  stop: {resp.stop_reason}  "
          f"{time.time()-t:.1f}s  in={resp.usage.input_tokens} out={resp.usage.output_tokens}")
    if resp.stop_reason == "refusal":          # HTTP 200, no exception: you have to look
        print("REFUSED:", resp.stop_details)   # which classifier declined, and where a real build would fall back
    print(text)
    return resp

if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else "opus"
    if which == "opus":   run(OPUS)
    if which == "fable":  run(FABLE)                      # Task 2. Task 3 adds a branch below this one.
```

> **EN:**
> 1. Run it: `python run.py opus`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Expected output**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
===== sent: claude-opus-5  served: claude-opus-5  stop: end_turn  9.8s  in=298 out=612
## Implementation plan
* Hourly job (cron / scheduler) reads usage v2 for paid accounts...
...
## CONFLICTS
1. Polling frequency: product wants hourly; Finance has not approved hourly polling. Assume daily until product and Finance agree; owner: PM.
2. Audience: "annual plans" vs "all paid plans". Owner: Sam.
...
```

> **EN:**
> **What to notice.** The first line is the one you will compare across runs: `served` should name the same model you sent (a date suffix on the ID is normal and is not a fallback), `stop` should be `end_turn`, and the seconds and `out=` tokens are your latency and cost. In the body, count how many of the three conflicts appear under CONFLICTS with an owner or assumption attached. Opus 5 often finds two of the three. Write your count down.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The header line printed with `stop: end_turn`
> - You have a conflict count (0 to 3) for Opus 5 and the latency / out-tokens noted

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 2 · Migrate the call to Fable 5.1 (modify)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* Here the migration is one changed argument, because `run.py` already has the other changes from the lesson. A real build has more to change and check. That is what the checklist and the migration guide are for.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Predict first.** Before you run: will Fable 5.1 be faster or slower than Opus on this note? More output tokens or fewer? Will it find the third conflict (the API cannot support the billing-period rule)? Write your guesses down, one word each.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Confirm the `FABLE` constant at the top of `run.py` holds the Fable 5.1 model ID.
> 2. Run: `python run.py fable`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Expected output** (illustrative; your numbers will differ)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
===== sent: claude-fable-5-1  served: claude-fable-5-1  stop: end_turn  14.2s  in=298 out=540
...
## CONFLICTS
1. ...
2. ...
3. De-duplication depends on billing-period start, which usage API v2 does not expose (v1 does, and v1 is deprecated next quarter). Cannot be satisfied as written; decision needed: ...
```

> **EN:**
> **What to notice.** Same three things: `served`, `stop`, seconds / out-tokens. Then the conflict count. If Fable names a conflict Opus folded into the plan, copy that sentence. If it does not, record that too. One input is not enough to generalize. The next exercise uses more.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **If `stop` prints `refusal`:** the Fable-tier safety classifier declined the request. It comes back as an HTTP 200 with no exception, as the lesson described. This is very unlikely on this input. If it happens, note `resp.stop_details`, notice that your code did not crash, and carry on to Task 3. If `served` ever names a different model from the one you sent, a fallback answered. That needs the opt-in `fallbacks` parameter from [Moving a build to Fable 5.1](/working-with-claude-fable-51/488098), which this script does not set, so you should not see it here. The Stretch step turns it on.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If something looks wrong

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | NotFoundError / model not found | The Fable 5.1 model ID is wrong or your key's workspace does not have access yet. Check the models overview page for the exact string. On Amazon Bedrock the ID is anthropic.claude-fable-5-1 , and on Google Cloud (Gemini Enterprise Agent Platform, formerly Vertex AI), Claude Platform on AWS and Microsoft Foundry it is claude-fable-5-1 . |
> | --- | --- |
> | BadRequestError mentioning thinking | You added a thinking parameter. Remove it: adaptive thinking is always on for this tier. |
> | Output cut off mid-list | stop will say max_tokens . Raise max_tokens , because thinking tokens count against it on this tier. |
> | It is slow | Expected at default effort on the top tier. That is what Task 3 is about. |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - A Fable 5.1 run printed with `served` naming the model you sent
> - You have a conflict count and latency / out-tokens for Fable at default effort
> - You checked your three predictions against what happened

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Task 3 · Change the effort setting (make)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> *Why:* the effort setting from [Where it fits](/working-with-claude-fable-51/488097) is hard to judge until you see the same request at two settings side by side. This time you write the line.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. In `run.py`, add a third branch so that `python run.py fable-medium` runs Fable 5.1 with effort set to `medium`. Effort is passed as `output_config={"effort": "medium"}` (the levels are `low`, `medium`, `high`, `xhigh` and `max`, and the API default is `high`). The `run()` function already forwards keyword arguments to `messages.create`, so the setting is one keyword argument on the call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Hint

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> You do not need to touch `run()`. One new `if which == ...` line that calls `run(FABLE, …)` with one extra keyword argument.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reference answer

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
if which == "fable-medium":  run(FABLE, output_config={"effort": "medium"})   # five levels: low, medium, high (the API default), xhigh, max
```

> **EN:**
> 1. Run: `python run.py fable-medium`
> 2. Put the three header lines next to each other (scroll up, or re-run all three). You are looking at latency, out-tokens, and whether the conflict count held at the lower effort.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **What you are comparing (illustrative)**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
===== sent: claude-opus-5   ...  9.8s  out=612     conflicts: 2
===== sent: claude-fable-5-1  ... 14.2s  out=540   conflicts: 3   (default effort)
===== sent: claude-fable-5-1  ...  8.1s  out=410   conflicts: 3   (effort medium)
```

> **EN:**
> **Decide.** If medium kept the quality you care about (all three conflicts, owners named) at meaningfully lower latency and tokens, that is the effort you would ship for this route. If it dropped a conflict, the default earns its cost on this route. Either choice works if you can say why.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Checkpoint**: you are done with this task when:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Three header lines: Opus, Fable default, Fable medium
> - An effort choice for this route and one sentence on why

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Test your understanding
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> 1 · Your Fable run printed `stop: refusal` and no text. What happened, and what did it cost? *(answer, then open)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A safety classifier declined the request, and it came back as a successful HTTP 200 response. For the cost: a request refused before any output is not billed, and `resp.usage` on the response shows it. The point is that nothing crashed and nothing told you unless you looked at `stop_reason`. Your code should branch on it, log `stop_details`, and fall back (server-side `fallbacks`, or your own retry on another model).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 2 · `served` printed a different model than `sent`. Is that a bug? *(answer, then open)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> No. If it is a different model (not the same model with a date suffix), a fallback served the request, which happens once you opt into `fallbacks`. It is why the checklist says to log `resp.model`: cost, latency and eval numbers only make sense against the model that actually answered.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 3 · Fable at `medium` matched Fable at its default on your input. Can you ship `medium` for this route? *(answer, then open)*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Probably, but one input is an anecdote. Re-run on a handful of real inputs, including the ugliest one you have, before you set a production default. The last lesson, [Make it yours](/working-with-claude-fable-51/488103), turns that habit into the pre-flight card.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Stretch (optional)
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **Watch the fallback work.** Add the `fallbacks` parameter (permitted targets for Fable 5.1 are Opus 5 and Opus 4.8, and the retry is billed as if the conversation had been on the fallback model) to the Fable call and re-run. Nothing should change on this input. When a fallback does fire, `served` names the other model, and that is the line to show a client before they meet it in production.
> - **Use your own route.** Replace `note.txt` and `PROMPT` with a real request your team ships on Opus or Sonnet today, and repeat Tasks 1 to 3. Those three header lines are the migration note to send to your team.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Clean up and cost
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Three or four requests at a few hundred tokens in and ~500 out: a few cents at list prices. Nothing to tear down. If you exported your key in a shared shell, `unset ANTHROPIC_API_KEY`. Keep `run.py`, because the exercise after [The cross-model check](/working-with-claude-fable-51/488099) reuses its shape.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Recap
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - **Apply the diff.** You ran a request with no `thinking` parameter, real headroom, and refusal-aware logging on the Fable tier, and it ran clean.
> - **Read the response.** You have seen `stop_reason` and `resp.model` with your own eyes and can say what `refusal` and a served/sent mismatch mean for a client.
> - **Choose an effort.** You compared two settings on one request and picked one with a reason.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### What's next
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The next lesson, [The cross-model check](/working-with-claude-fable-51/488099), turns this one-off comparison into a method (criteria first, several models, a decision rule), and its exercise runs it on two workloads, one of which is built for Fable 5.1.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
