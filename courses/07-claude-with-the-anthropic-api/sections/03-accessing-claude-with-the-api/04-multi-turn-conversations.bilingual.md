# 3.4 — Multi-Turn conversations
**Tiêu đề (VI):** Hội thoại nhiều lượt
- **Khóa học:** Building with the Claude API · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287735
- **Bản tiếng Anh nguyên gốc:** [`04-multi-turn-conversations.en.md`](./04-multi-turn-conversations.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with the Anthropic API and Claude, there's a crucial concept you need to understand: **Claude doesn't store any of your conversation history**. Each request you make is completely independent, with no memory of previous exchanges.

**VI:** Khi làm việc với Anthropic API và Claude, có một khái niệm quan trọng bạn cần nắm rõ: **Claude không lưu trữ bất kỳ lịch sử hội thoại nào của bạn**. Mỗi request bạn gửi đi hoàn toàn độc lập và không lưu lại thông tin về các lượt trao đổi trước đó.

> **EN:**
> This means if you want to have a multi-turn conversation where Claude remembers context from earlier messages, you need to handle the conversation state yourself.

**VI:** Điều này có nghĩa là nếu bạn muốn thực hiện một cuộc hội thoại nhiều lượt (multi-turn) trong đó Claude ghi nhớ ngữ cảnh từ các tin nhắn trước, bạn phải tự quản lý trạng thái cuộc hội thoại.

## The Problem with Stateless Conversations
## Vấn đề của hội thoại phi trạng thái (Stateless)

> **EN:**
> Let's say you ask Claude "What is quantum computing?" and get a good response. Then you follow up with "Write another sentence" - Claude has no idea what you're referring to. It will write a sentence about something completely random because it has no memory of the quantum computing discussion.

**VI:** Giả sử bạn hỏi Claude "Điện toán lượng tử là gì?" và nhận được một câu trả lời hay. Sau đó bạn hỏi tiếp "Viết thêm một câu nữa" — Claude hoàn toàn không biết bạn đang nhắc đến điều gì. Nó sẽ viết một câu về một chủ đề hoàn toàn ngẫu nhiên vì không hề lưu lại thông tin về cuộc trao đổi xoay quanh điện toán lượng tử trước đó.

## How Multi-Turn Conversations Work
## Cách hoạt động của hội thoại nhiều lượt

> **EN:**
> To maintain conversation context, you need to do two things:

**VI:** Để duy trì ngữ cảnh hội thoại, bạn cần làm hai việc:

> **EN:**
> - Manually maintain a list of all messages in your code

**VI:** - Tự lưu giữ danh sách tất cả các tin nhắn trong code của bạn

> **EN:**
> - Send the complete message history with every request

**VI:** - Gửi toàn bộ lịch sử tin nhắn kèm theo mỗi request

> **EN:**
> Here's the flow that actually works:

**VI:** Dưới đây là quy trình hoạt động thực tế:

> **EN:**
> - Send your initial user message to Claude

**VI:** - Gửi tin nhắn người dùng (user message) đầu tiên của bạn tới Claude

> **EN:**
> - Take Claude's response and add it to your message list as an assistant message

**VI:** - Lấy phản hồi của Claude và thêm vào danh sách tin nhắn dưới dạng tin nhắn trợ lý (assistant message)

> **EN:**
> - Add your follow-up question as another user message

**VI:** - Thêm câu hỏi tiếp theo của bạn dưới dạng một user message khác

> **EN:**
> - Send the entire conversation history to Claude

**VI:** - Gửi toàn bộ lịch sử hội thoại tới Claude

## Building Helper Functions
## Xây dựng các hàm trợ giúp (Helper Functions)

> **EN:**
> To make conversation management easier, you can create three helper functions:

**VI:** Để việc quản lý hội thoại dễ dàng hơn, bạn có thể tạo ba hàm trợ giúp sau:

```
def add_user_message(messages, text):
 user_message = {"role": "user", "content": text}
 messages.append(user_message)

def add_assistant_message(messages, text):
 assistant_message = {"role": "assistant", "content": text}
 messages.append(assistant_message)

def chat(messages):
 message = client.messages.create(
 model=model,
 max_tokens=1000,
 messages=messages,
 )
 return message.content[0].text
```

## Putting It All Together
## Tổng kết lại

> **EN:**
> Here's how you use these functions to maintain a conversation:

**VI:** Dưới đây là cách bạn sử dụng các hàm này để duy trì một cuộc hội thoại:

```
# Start with an empty message list
messages = []

# Add the initial user question
add_user_message(messages, "Define quantum computing in one sentence")

# Get Claude's response
answer = chat(messages)

# Add Claude's response to the conversation history
add_assistant_message(messages, answer)

# Add a follow-up question
add_user_message(messages, "Write another sentence")

# Get the follow-up response with full context
final_answer = chat(messages)
```

> **EN:**
> Now Claude will understand that "Write another sentence" refers to expanding on the quantum computing definition, because you've provided the complete conversation context.

**VI:** Lúc này, Claude sẽ hiểu rằng "Viết thêm một câu nữa" là yêu cầu mở rộng thêm cho định nghĩa về điện toán lượng tử, vì bạn đã cung cấp đầy đủ ngữ cảnh cuộc hội thoại.

> **EN:**
> These helper functions will be useful throughout your work with Claude, making it much easier to build applications that can maintain meaningful conversations over multiple exchanges.

**VI:** Những hàm trợ giúp này sẽ rất hữu ích xuyên suốt quá trình bạn làm việc với Claude, giúp việc xây dựng các ứng dụng có khả năng duy trì những cuộc hội thoại mạch lạc qua nhiều lượt trao đổi trở nên dễ dàng hơn nhiều.
