# 5.3 — Checkpoint
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 5:** Streaming Responses
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint.en.md`](./03-checkpoint.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> CheckpointStreaming Responses·4 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Checkpoint 4 · Repair the broken stream handler
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The handler below streams a response and appends the assistant turn to conversation history. It contains one defect that only surfaces when a stream is interrupted. Identify the defect and write the corrected version.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Broken handler

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> blocks = {}
> stop_seen = False
> with client.messages.stream(model=model, max_tokens=4096, messages=messages, tools=tools) as stream:
> 	for event in stream:
>     	if event.type == "content_block_start":
>         	blocks[event.index] = init_block(event)
>     	elif event.type == "content_block_delta":
>         	apply_delta(blocks[event.index], event.delta)
>     	elif event.type == "message_stop":
>         	stop_seen = True
> messages.append({"role": "assistant", "content": assemble(blocks)})

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Reveal model answer
>     Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
