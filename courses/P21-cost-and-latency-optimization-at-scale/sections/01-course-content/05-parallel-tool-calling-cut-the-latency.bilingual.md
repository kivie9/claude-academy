# 1.5 — Parallel tool calling: Cut the latency
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Cost and Latency Optimization at Scale · **Chương 1:** Course Content
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/cost-and-latency-optimization-at-scale/489410
- **Bản tiếng Anh nguyên gốc:** [`05-parallel-tool-calling-cut-the-latency.en.md`](./05-parallel-tool-calling-cut-the-latency.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

### Video
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> [Embedded: Parallel tool calling: Cut the latency](https://www.youtube-nocookie.com/embed/ZzI3hwXsnPA)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Claude can ask for several tools in one response, and your code can run them together. The video checks a job site for Meridian, a fictional engineering consultancy. One tool call at a time takes 19.9 seconds, while parallel tool calls take 10.8.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> *The demo in this video was recorded in September 2026. It ran on Claude Sonnet 5 (`claude-sonnet-5`). Results may differ on newer models.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Running tool calls one at a time makes your user wait for each one in turn.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When the tools that Claude wants don't depend on each other, it can ask for them all in one response. **Claude does this by default, so your loop has to handle every tool call and send a result back for each one.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Three tool calls in one response
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> **Parallel tool use means one response holds several `tool_use` blocks.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Meridian has a Python script that checks whether a job site is ready for fieldwork. The site check needs three lookups that don't depend on each other: the project's status, the weather at the site, and the state of the permit.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Here is Claude's response to Meridian's site check, with one `tool_use` block for each tool it wants.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```json
{
  "role": "assistant",
  "stop_reason": "tool_use",
  "content": [
    {"type": "tool_use", "id": "toolu_01", "name": "get_project_status",
     "input": {"job_number": "MEG-2026-0142"}},
    {"type": "tool_use", "id": "toolu_02", "name": "get_site_weather",
     "input": {"site": "Riverside"}},
    {"type": "tool_use", "id": "toolu_03", "name": "get_permit_state",
     "input": {"permit_id": "P-88213"}}
  ]
}
```

> **EN:**
> The response's `stop_reason` is `tool_use`, and each tool call has its own `id`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Run every tool call
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> A loop written for one tool call reads only the first `tool_use` block. It sends back one result, two tool calls never get theirs, and the API rejects the request. **So collect every `tool_use` block in the response.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
calls = [b for b in resp.content if b.type == "tool_use"]
```

> **EN:**
> Next, run those tool calls at the same time. Each lookup spends most of its time waiting on another system. Give each one its own thread, and the three waits overlap instead of adding up.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
with ThreadPoolExecutor() as pool:
    results = list(pool.map(run_tool, calls))
```

> **EN:**
> `run_tool` runs one tool call and returns its result, and the next two sections build it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Running tool calls at the same time is usually safe when they only read data and don't depend on each other, like Meridian's lookups. When tools change data, or must go in a set order, it might be better to run them one after another.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Send every result back in one message
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Once the three tool calls have run, Claude is waiting for their results. Each result goes back in a `tool_result` block, and its `tool_use_id` holds the `id` of the tool call it answers.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
result = {"type": "tool_result", "tool_use_id": call.id}
```

> **EN:**
> **Every `tool_use` block gets one `tool_result`, and they all go in the next user message.**

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
messages.append({"role": "assistant", "content": resp.content})
messages.append({"role": "user", "content": results})
```

> **EN:**
> ![A band at the top shows Claude's one response with three tool calls: toolu_01 get_project_status, toolu_02 get_site_weather, and toolu_03 get_permit_state. Below, the left panel, marked with a check, shows one user message holding all three tool results. The right panel, marked with a cross, shows three user messages holding one result each.](https://academy.claude.com/assets/media/9ffcb87244d16acc0b59bf6580a6cc9995ad6a916d17cb1f92187d1d0c94ea28.png)*One user message with all three results keeps Claude calling tools in parallel.*

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> If your loop sends each result in its own message instead, the conversation reads as if Claude had asked for one tool at a time. That is a common reason Claude makes fewer parallel tool calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Return an error result for a bad tool call
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Running three tool calls at once means one can fail while the other two succeed. If your code raises an exception and nothing catches it, your loop stops, and the two good results are lost with it.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> **So send the failure back as a result.** It's an ordinary `tool_result` with the error message as its `content`, plus `is_error: true`. The message should say what went wrong and what Claude should try next.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```python
try:
    result["content"] = HANDLERS[call.name](**call.input)
except Exception as exc:
    result["content"] = f"{call.name} failed: {exc}"
    result["is_error"] = True
```

> **EN:**
> `HANDLERS` is a dict from tool names to the Python functions that do each tool's work. Each function returns a string, because a `tool_result`'s `content` is a string or a list of content blocks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Put the loop together
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The snippets above fit into Meridian's loop below. The script has already set up `client`, `tools`, `prompt`, and `HANDLERS`.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Key takeaways
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> - Run every tool call in a response, and run them at the same time when they don't depend on each other.
> - Send back one `tool_result` for each tool call, and put them all in one user message.
> - Don't send each result in its own message, because that reduces parallel tool use.
> - Send a failure back as a result with `is_error: true`, so one bad tool call doesn't stop the loop.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
