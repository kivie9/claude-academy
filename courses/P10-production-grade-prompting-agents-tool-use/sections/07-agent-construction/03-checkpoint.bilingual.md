# 7.3 — Checkpoint
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** Production-Grade Prompting, Agents & Tool Use · **Chương 7:** Agent Construction
- **Link bài học gốc:** https://anthropic-partners.skilljar.com/production-grade-prompting-agents-tool-use/486743/scorm/3k33sihfb1tww
- **Bản tiếng Anh nguyên gốc:** [`03-checkpoint.en.md`](./03-checkpoint.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> CheckpointAgent Construction·4 min

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

# Checkpoint 6 · Complete the agent wiring
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The partial agent implementation below has two gaps. Write the missing content for each gap: (1) the description for update_record, and (2) the HITL checkpoint code.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Partial implementation

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> tools = [
> {
> "name": "read_record",
> "description": "Use this to read a customer record by customer_id.",
> "input_schema": {
> "type": "object",
> "properties": {
> "customer_id": {"type": "string"}
> },
> "required": ["customer_id"]
> }
> },
> {
> "name": "update_record",
> "description": [BLANK, write the description for this tool],
> "input_schema": {
> "type": "object",
> "properties": {
> "customer_id": {"type": "string"},
> "field": {"type": "string"},
> "new_value": {"type": "string"}
> },
> "required": ["customer_id", "field", "new_value"]
> }
> }
> ]

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> def run_agent_loop(user_request):
> messages = [{"role": "user", "content": user_request}]

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> while True:
> response = client.messages.create(
> model=model, max_tokens=4096,
> tools=tools,
> messages=messages
> )

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> if response.stop_reason == "end_turn":
> return response

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> if response.stop_reason == "tool_use":
> messages.append({"role": "assistant", "content": response.content})

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> tool_results = []
> for block in response.content:
> if block.type == "tool_use":

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> [BLANK, insert HITL checkpoint before executing update_record]

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> result = execute_tool(block.name, block.input)
> tool_results.append({
> "type": "tool_result",
> "tool_use_id": block.id,
> "content": result
> })

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> messages.append({"role": "user", "content": tool_results})

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

### Gap 1: Write the description for update_record
*(VI: Chưa dịch tiêu đề)*

### Gap 2: Write the HITL checkpoint code
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Reveal model answers

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Skip for now

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*
