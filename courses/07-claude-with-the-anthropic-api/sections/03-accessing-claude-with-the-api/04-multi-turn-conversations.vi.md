# 3.4 — Hội thoại nhiều lượt

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287735
- **Bản tiếng Anh gốc:** [`04-multi-turn-conversations.en.md`](./04-multi-turn-conversations.en.md)

---

Khi làm việc với Anthropic API và Claude, có một khái niệm quan trọng bạn cần nắm rõ: **Claude không lưu trữ bất kỳ lịch sử hội thoại nào của bạn**. Mỗi request bạn gửi đi hoàn toàn độc lập và không lưu lại thông tin về các lượt trao đổi trước đó.

Điều này có nghĩa là nếu bạn muốn thực hiện một cuộc hội thoại nhiều lượt (multi-turn) trong đó Claude ghi nhớ ngữ cảnh từ các tin nhắn trước, bạn phải tự quản lý trạng thái cuộc hội thoại.

## Vấn đề của hội thoại phi trạng thái (Stateless)

Giả sử bạn hỏi Claude "Điện toán lượng tử là gì?" và nhận được một câu trả lời hay. Sau đó bạn hỏi tiếp "Viết thêm một câu nữa" — Claude hoàn toàn không biết bạn đang nhắc đến điều gì. Nó sẽ viết một câu về một chủ đề hoàn toàn ngẫu nhiên vì không hề lưu lại thông tin về cuộc trao đổi xoay quanh điện toán lượng tử trước đó.

## Cách hoạt động của hội thoại nhiều lượt

Để duy trì ngữ cảnh hội thoại, bạn cần làm hai việc:

- Tự lưu giữ danh sách tất cả các tin nhắn trong code của bạn

- Gửi toàn bộ lịch sử tin nhắn kèm theo mỗi request

Dưới đây là quy trình hoạt động thực tế:

- Gửi tin nhắn người dùng (user message) đầu tiên của bạn tới Claude

- Lấy phản hồi của Claude và thêm vào danh sách tin nhắn dưới dạng tin nhắn trợ lý (assistant message)

- Thêm câu hỏi tiếp theo của bạn dưới dạng một user message khác

- Gửi toàn bộ lịch sử hội thoại tới Claude

## Xây dựng các hàm trợ giúp (Helper Functions)

Để việc quản lý hội thoại dễ dàng hơn, bạn có thể tạo ba hàm trợ giúp sau:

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

## Tổng kết lại

Dưới đây là cách bạn sử dụng các hàm này để duy trì một cuộc hội thoại:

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

Lúc này, Claude sẽ hiểu rằng "Viết thêm một câu nữa" là yêu cầu mở rộng thêm cho định nghĩa về điện toán lượng tử, vì bạn đã cung cấp đầy đủ ngữ cảnh cuộc hội thoại.

Những hàm trợ giúp này sẽ rất hữu ích xuyên suốt quá trình bạn làm việc với Claude, giúp việc xây dựng các ứng dụng có khả năng duy trì những cuộc hội thoại mạch lạc qua nhiều lượt trao đổi trở nên dễ dàng hơn nhiều.
