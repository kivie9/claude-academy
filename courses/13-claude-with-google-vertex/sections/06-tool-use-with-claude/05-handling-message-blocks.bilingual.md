# 6.5 — Handling message blocks
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude on Google Cloud](../../overview.bilingual.md) · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289179
- **Bản tiếng Anh nguyên gốc:** [`05-handling-message-blocks.en.md`](./05-handling-message-blocks.en.md)

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude's tool functionality, you'll encounter a new type of response structure that's different from the simple text responses you've seen before. Instead of just getting back a single text block, Claude can now return multi-block messages that contain both text and tool usage information.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Making Tool-Enabled API Calls
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To enable Claude to use tools, you need to include a `tools` parameter in your API call. Here's how to structure the request:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
messages = []
messages.append({
    "role": "user",
    "content": "What is the exact time, formatted as HH:MM:SS?"
})

response = client.messages.create(
    model=model,
    max_tokens=1000,
    messages=messages,
    tools=[get_current_datetime_schema],
)
```

> **EN:**
> The `tools` parameter takes a list of JSON schemas that describe the available functions Claude can call.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding Multi-Block Messages
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When Claude decides to use a tool, it returns an assistant message with multiple blocks in the content list. This is a significant change from the simple text-only responses you've worked with before.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> A multi-block message typically contains:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Text Block - Human-readable text explaining what Claude is doing (like "I can help you find out the current time. Let me find that information for you")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - ToolUse Block - Instructions for your code about which tool to call and what parameters to use

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The ToolUse block includes:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - An ID for tracking the tool call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The name of the function to call (like "get_current_datetime")

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Input parameters formatted according to your JSON schema

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - The type designation "tool_use"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Handling Message History with Multi-Block Content
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Here's the critical part: Claude doesn't store conversation history, so you must manage it manually. When working with tool responses, you need to preserve the entire content structure, including all blocks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Instead of just extracting text, you need to append the complete response content:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
messages.append({
    "role": "assistant",
    "content": response.content
})
```

> **EN:**
> This preserves both the text block and the tool use block, maintaining the full conversation context for future API calls.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## The Complete Flow
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The tool usage process follows this pattern:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Send user message with tool schema to Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Receive multi-block assistant message (text + tool use)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Extract tool call information and execute the function

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Send tool result back to Claude with complete message history

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Receive final response from Claude

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> Each step requires careful handling of the message structure to maintain conversation continuity. The key insight is that tool-enabled conversations involve more complex message formats, but the fundamental principle of maintaining complete message history remains the same.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Updating Helper Functions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> If you've been using helper functions like `add_user_message` and `add_assistant_message`, you'll need to update them to handle multi-block content. The current versions likely only support single text blocks, but now they need to accommodate the more complex content structures that include tool use blocks.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
