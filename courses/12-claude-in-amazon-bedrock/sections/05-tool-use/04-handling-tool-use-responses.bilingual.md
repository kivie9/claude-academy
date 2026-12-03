# 5.4 — Handling tool use responses
**Tiêu đề (VI):** *(Chưa dịch)*

- **Khóa học:** [Claude with Amazon Bedrock](../../overview.bilingual.md) · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276764
- **Bản tiếng Anh nguyên gốc:** [`04-handling-tool-use-responses.en.md`](./04-handling-tool-use-responses.en.md)
- **Video bài giảng:** Video Player - 08 - 004 - Handling Tool Use Responses.mp4

---

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When Claude decides to use a tool, it returns a special response structure that requires careful handling. Understanding this response format and implementing proper conversation management is crucial for building robust tool-enabled applications.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Tool Choice Configuration
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Before diving into responses, it's worth understanding how to control when Claude uses tools. The `toolChoice` parameter gives you three options:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - auto - Claude decides whether to use a tool (default behavior)

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - any - Claude must use a tool but can choose which one

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - specific tool - Force Claude to use a particular tool by name

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The third option is especially useful for testing when you want to ensure Claude calls a specific function.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Multi-Part Message Structure
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> When Claude wants to use a tool, it returns an assistant message with multiple content parts instead of just text:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> The response contains two parts:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Text Part - Human-readable explanation like "I can help you find out the current time. Let me find that information for you"

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - ToolUse Part - Structured data telling you which tool to run and with what arguments

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Understanding the ToolUse Part
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> The ToolUse part contains three key pieces of information:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - toolUseId - A unique identifier you'll need when sending back the tool result

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - name - The exact tool name from your JSON schema that Claude wants to call

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - input - A dictionary of arguments Claude wants to pass to your tool function

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Conversation Flow with Tools
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Tool usage follows a specific conversation pattern that requires maintaining complete message history:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> When you receive a tool use request, you need to:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Extract the tool information from the ToolUse part

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Run your actual tool function

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Send back a ToolResult message along with the complete conversation history

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> - Include the original user message and the assistant's tool use message in your next request

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

## Updating Helper Functions
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> To handle multi-part messages properly, you'll need to update your message handling functions. Here's how to make your functions flexible enough to handle both simple text and complex multi-part content:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def add_user_message(messages, content):
if isinstance(content, str):
user_message = {"role": "user", "content": [{"text": content}]}
else:
user_message = {"role": "user", "content": content}
messages.append(user_message)

def add_assistant_message(messages, content):
if isinstance(content, str):
assistant_message = {"role": "assistant", "content": [{"text": content}]}
else:
assistant_message = {"role": "assistant", "content": content}
messages.append(assistant_message)
```

> **EN:**
> You'll also want to update your chat function to return both the text and the full parts list:

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[], tools=None):
# ... existing setup code ...

response = client.converse(**params)

text = response["output"]["message"]["content"][0]["text"]
parts = response["output"]["message"]["content"]

return text, parts
```

## Checking the Stop Reason
*(VI: Chưa dịch tiêu đề)*

> **EN:**
> Always check the `stopReason` field in Claude's response. When it equals `"tool_use"`, you know Claude wants to call a tool rather than just providing a text response. This is your signal to extract the tool information and execute the requested function.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

> **EN:**
> With these patterns in place, you're ready to handle Claude's tool use requests and maintain proper conversation flow throughout multi-turn tool interactions.

**VI:** *(Nhập bản dịch tiếng Việt tại đây)*

---

## Ghi chú cá nhân & Từ vựng (Personal Notes)

- **Thuật ngữ / Cụm từ hay:**
- **Ý chính cần nhớ:**
