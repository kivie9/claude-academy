# 5.4 — Handling tool use responses
**Tiêu đề (VI):** Xử lý phản hồi tool use
- **Khóa học:** Claude with Amazon Bedrock · **Chương 5:** Tool use
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276764
- **Bản tiếng Anh nguyên gốc:** [`04-handling-tool-use-responses.en.md`](./04-handling-tool-use-responses.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When Claude decides to use a tool, it returns a special response structure that requires careful handling. Understanding this response format and implementing proper conversation management is crucial for building robust tool-enabled applications.

**VI:** Khi Claude quyết định sử dụng một tool, mô hình sẽ trả về một cấu trúc phản hồi đặc biệt đòi hỏi xử lý cẩn thận. Việc nắm vững định dạng phản hồi này và triển khai quản lý hội thoại đúng cách là yếu tố then chốt để xây dựng các ứng dụng có tích hợp tool ổn định.

## Tool Choice Configuration
## Cấu hình Tool Choice

> **EN:**
> Before diving into responses, it's worth understanding how to control when Claude uses tools. The `toolChoice` parameter gives you three options:

**VI:** Trước khi đi sâu vào các phản hồi, bạn nên hiểu cách kiểm soát thời điểm Claude sử dụng tool. Tham số `toolChoice` cung cấp cho bạn ba tùy chọn:

> **EN:**
> - auto - Claude decides whether to use a tool (default behavior)

**VI:** - auto - Claude tự quyết định có sử dụng tool hay không (hành vi mặc định)

> **EN:**
> - any - Claude must use a tool but can choose which one

**VI:** - any - Claude bắt buộc phải sử dụng một tool nhưng có thể tự chọn tool nào

> **EN:**
> - specific tool - Force Claude to use a particular tool by name

**VI:** - specific tool - Buộc Claude sử dụng một tool cụ thể theo tên

> **EN:**
> The third option is especially useful for testing when you want to ensure Claude calls a specific function.

**VI:** Tùy chọn thứ ba đặc biệt hữu ích khi kiểm thử, lúc bạn muốn đảm bảo Claude gọi đúng một hàm cụ thể.

## Multi-Part Message Structure
## Cấu trúc tin nhắn nhiều phần

> **EN:**
> When Claude wants to use a tool, it returns an assistant message with multiple content parts instead of just text:

**VI:** Khi Claude muốn sử dụng một tool, mô hình sẽ trả về một tin nhắn assistant gồm nhiều phần nội dung thay vì chỉ có văn bản thuần túy:

> **EN:**
> The response contains two parts:

**VI:** Phản hồi bao gồm hai phần:

> **EN:**
> - Text Part - Human-readable explanation like "I can help you find out the current time. Let me find that information for you"

**VI:** - Phần Text - Lời giải thích dễ đọc cho người dùng, chẳng hạn như "Tôi có thể giúp bạn kiểm tra thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn"

> **EN:**
> - ToolUse Part - Structured data telling you which tool to run and with what arguments

**VI:** - Phần ToolUse - Dữ liệu có cấu trúc cho bạn biết cần chạy tool nào và với các tham số nào

## Understanding the ToolUse Part
## Tìm hiểu phần ToolUse

> **EN:**
> The ToolUse part contains three key pieces of information:

**VI:** Phần ToolUse chứa ba thông tin quan trọng:

> **EN:**
> - toolUseId - A unique identifier you'll need when sending back the tool result

**VI:** - toolUseId - Mã định danh duy nhất mà bạn sẽ cần khi gửi trả kết quả thực thi tool

> **EN:**
> - name - The exact tool name from your JSON schema that Claude wants to call

**VI:** - name - Tên chính xác của tool trong JSON schema mà Claude muốn gọi

> **EN:**
> - input - A dictionary of arguments Claude wants to pass to your tool function

**VI:** - input - Một dictionary chứa các đối số mà Claude muốn truyền vào hàm tool của bạn

## Conversation Flow with Tools
## Luồng hội thoại với Tools

> **EN:**
> Tool usage follows a specific conversation pattern that requires maintaining complete message history:

**VI:** Việc sử dụng tool tuân theo một mô thức hội thoại cụ thể, đòi hỏi phải duy trì đầy đủ lịch sử tin nhắn:

> **EN:**
> When you receive a tool use request, you need to:

**VI:** Khi nhận được yêu cầu tool use, bạn cần:

> **EN:**
> - Extract the tool information from the ToolUse part

**VI:** - Trích xuất thông tin tool từ phần ToolUse

> **EN:**
> - Run your actual tool function

**VI:** - Chạy hàm tool thực tế của bạn

> **EN:**
> - Send back a ToolResult message along with the complete conversation history

**VI:** - Gửi trả tin nhắn ToolResult kèm theo toàn bộ lịch sử hội thoại

> **EN:**
> - Include the original user message and the assistant's tool use message in your next request

**VI:** - Đưa cả tin nhắn ban đầu của người dùng và tin nhắn tool use của assistant vào request tiếp theo

## Updating Helper Functions
## Cập nhật các hàm trợ giúp (Helper Function)

> **EN:**
> To handle multi-part messages properly, you'll need to update your message handling functions. Here's how to make your functions flexible enough to handle both simple text and complex multi-part content:

**VI:** Để xử lý đúng các tin nhắn nhiều phần, bạn cần cập nhật các hàm xử lý tin nhắn của mình. Dưới đây là cách giúp hàm đủ linh hoạt để xử lý cả văn bản đơn giản lẫn nội dung nhiều phần phức tạp:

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

**VI:** Bạn cũng sẽ muốn cập nhật hàm chat để trả về cả phần văn bản lẫn danh sách đầy đủ các phần nội dung:

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[], tools=None):
# ... existing setup code ...

response = client.converse(**params)

text = response["output"]["message"]["content"][0]["text"]
parts = response["output"]["message"]["content"]

return text, parts
```

## Checking the Stop Reason
## Kiểm tra Stop Reason

> **EN:**
> Always check the `stopReason` field in Claude's response. When it equals `"tool_use"`, you know Claude wants to call a tool rather than just providing a text response. This is your signal to extract the tool information and execute the requested function.

**VI:** Luôn kiểm tra trường `stopReason` trong phản hồi của Claude. Khi giá trị này bằng `"tool_use"`, bạn biết Claude muốn gọi một tool thay vì chỉ đưa ra phản hồi văn bản. Đây là tín hiệu để bạn trích xuất thông tin tool và thực thi hàm được yêu cầu.

> **EN:**
> With these patterns in place, you're ready to handle Claude's tool use requests and maintain proper conversation flow throughout multi-turn tool interactions.

**VI:** Với các mô thức này, bạn đã sẵn sàng xử lý các yêu cầu tool use của Claude và duy trì luồng hội thoại mạch lạc xuyên suốt các tương tác tool nhiều lượt.
