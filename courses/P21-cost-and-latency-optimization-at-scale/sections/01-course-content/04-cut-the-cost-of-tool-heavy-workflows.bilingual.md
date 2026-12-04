# 1.4 — Cut the cost of tool-heavy workflows
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Cost and Latency Optimization at Scale · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/cost-and-latency-optimization-at-scale/489409
- **Bản tiếng Anh nguyên gốc:** [`04-cut-the-cost-of-tool-heavy-workflows.en.md`](./04-cut-the-cost-of-tool-heavy-workflows.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Cut the cost of tool-heavy workflows](https://www.youtube-nocookie.com/embed/gccCX7-qkvk)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> An agent that uses tools sends everything again on every request. Programmatic tool calling and prompt caching each cut a different part of its cost.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **An agent that uses tools sends everything again on every request, so its cost grows with each tool call.** Each request carries the tool definitions, the system prompt, the question, and every tool result so far. Those are its input tokens, and each one is billed.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Programmatic tool calling and prompt caching both cut that cost.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian is a fictional engineering consultancy with 40 engineers. Its agent got one question: Which engineers were under 70% utilization in June 2026? The agent had two tools. `list_employees` returns the roster, and `get_employee_hours` returns one engineer's timesheet.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Answering that question took the agent 42 requests and 1,124,799 input tokens. The whole run cost $2.29 in tokens.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Measure the input tokens in each request
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Print `usage.input_tokens` each time a response comes back, because those counts show you where the cost is.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
resp = client.messages.create(...)
print(resp.usage.input_tokens, "input tokens")
```

> **EN:**
> Meridian's agent runs a classic loop, where each response asks for one tool call. Here are two of its counts.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Request | What it carries | Input tokens |
> | --- | --- | --- |
> | Request 1 | Tool definitions, system prompt, and question | 606 |
> | Request 37 | The same, plus 36 earlier tool results | 47,905 |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Request 1 carries only what every request sends. Later requests add tool calls and their results. Compare the two counts to see which part grew.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Keep tool results out of what Claude reads
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> With [programmatic tool calling](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#how-programmatic-tool-calling-works), Claude writes a script that calls your tools, and the code execution tool runs it in a container. **Only what the script prints reaches Claude.** Meridian's 40 timesheets stay with the script, and Claude gets its short printout.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Check your tools and your model first.** As of October 2026, programmatic tool calling [doesn't support tools marked strict: true](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling#feature-incompatibilities). It also doesn't support `disable_parallel_tool_use`, the `tool_choice` setting that limits Claude to one tool call in each response. `tool_choice` can't force Claude to call a tool from the script.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude Haiku 4.5 doesn't support the feature. The feature runs on the Claude API, Claude Platform on AWS, and Microsoft Foundry deployments hosted on Anthropic.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Turning on programmatic tool calling takes four changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. **Add the code execution tool to your `tools` list.**
> 2. **Mark the tools the script may call.** Give each one an `allowed_callers` field that names the code execution tool at [version code_execution_20260120 or later](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-reference).
> 3. **Send the container's ID back.** Read it from each response that stops for a tool call, and send it with the request that returns your tool results.
> 4. **Describe each tool's result.** Say in the description what shape it takes, because the script has to parse it. Here's Meridian's description for `get_employee_hours`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> `Returns one engineer's hours for the month as JSON: {"name": str, "billable_hours": float, "utilization": float 0-1}`

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's Meridian's loop after these changes.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
CODE_EXECUTION = "code_execution_20260120"
TOOLS = [
    {"type": CODE_EXECUTION, "name": "code_execution"},
    {**LIST_EMPLOYEES, "allowed_callers": [CODE_EXECUTION]},
    {**GET_EMPLOYEE_HOURS, "allowed_callers": [CODE_EXECUTION]},
]

messages = [{"role": "user", "content": QUESTION}]
container = None
while True:
    resp = client.messages.create(
        model="claude-sonnet-5", max_tokens=4096,
        tools=TOOLS, messages=messages, container=container,
    )
    print(resp.usage.input_tokens, "input tokens")
    if resp.stop_reason not in ("tool_use", "pause_turn"):
        break
    container = resp.container.id
    messages.append({"role": "assistant", "content": resp.content})
    if resp.stop_reason == "tool_use":
        messages.append({"role": "user", "content": run_tools(resp)})
print("".join(b.text for b in resp.content if b.type == "text"))
```

> **EN:**
> - `LIST_EMPLOYEES` and `GET_EMPLOYEE_HOURS` are Meridian's tool definitions.
> - Your own `run_tools` runs each tool call and returns the results.
> - On `pause_turn`, the loop sends the response back and continues.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the script calls a tool, the response's `stop_reason` is `"tool_use"`. Your code runs the tool, and the result goes to the script, not to Claude. The script can run tools in parallel, so one response can hold more than one tool call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here's the same question answered both ways.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> | Run | Requests | Tool calls | Input tokens | Token cost |
> | --- | --- | --- | --- | --- |
> | Classic loop | 42 | 41 | 1,124,799 | $2.29 |
> | Programmatic tool calling | 3 | 41 | 28,486 | $0.0667 |

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *Both runs used the same question, the same tools, and `claude-sonnet-5`. Costs use [prices as of September 2026](https://claude.com/pricing), and code execution time is billed separately from tokens.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Programmatic tool calling fits lookups that don't depend on each other. It helps little when Claude has to reason over each result before it makes the next tool call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Cache tool definitions that repeat
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> With prompt caching, the API stores the prefix of your request, the part up to a cache point you mark. Reading that prefix again costs far less.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A second Meridian agent has 14 tools, and their definitions come to 3,305 tokens that every request sends again.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **Mark the cache point by putting `cache_control` on the last tool, and the whole list is cached.** That takes one line:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
TOOLS[-1]["cache_control"] = {"type": "ephemeral"}
```

> **EN:**
> On Claude Sonnet 5, reading the prefix costs [a tenth of the normal input price](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing). Writing it costs 1.25 times the normal input price.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The cached prefix lasts five minutes by default, and each use renews it. For requests further apart, add `"ttl": "1h"` to `cache_control` to keep it for an hour. Writing a one-hour cache costs [twice the normal input price](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing).

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian ran the same eight questions with the cache and without it. Its total input cost fell from $0.0554 to $0.0154.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With [automatic caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#automatic-caching), you put one `cache_control` field at the top level of the request, and the API places the cache point for you.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Watch for three things once caching is on:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. Change any tool definition and you lose the whole cache.
> 2. On Sonnet 5, a cached prefix has to be at least 1,024 tokens. When it's shorter, nothing is cached and no error says so.
> 3. With caching on, `input_tokens` leaves out the cached prefix, so a request's true total is `input_tokens`, `cache_read_input_tokens`, and `cache_creation_input_tokens` added together.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Combine the features where they fit
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Add them in this order.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> 1. **Start with caching.** It takes one line.
> 2. **Test programmatic tool calling.** Run some of your usual traffic with and without `allowed_callers`, then compare each run's billed input tokens.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> For each of the two Meridian requests below, find the part that holds most of the input tokens, then pick the feature that cuts it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Every request sends everything again, so you pay for old tool results over and over.
> - Print `usage.input_tokens` each time a response comes back, so you know which part of the request costs the most.
> - Start with caching. Add `cache_control` to the last tool in your list.
> - When your tool calls don't depend on each other, set up programmatic tool calling with the code execution tool and `allowed_callers`. Send the container's ID with every later request.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
