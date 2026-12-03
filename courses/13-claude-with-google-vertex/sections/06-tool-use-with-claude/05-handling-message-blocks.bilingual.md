# 6.5 — Handling message blocks
**Tiêu đề (VI):** Xử lý message block
- **Khóa học:** Claude on Google Cloud · **Chương 6:** Tool use with Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289179
- **Bản tiếng Anh nguyên gốc:** [`05-handling-message-blocks.en.md`](./05-handling-message-blocks.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When working with Claude's tool functionality, you'll encounter a new type of response structure that's different from the simple text responses you've seen before. Instead of just getting back a single text block, Claude can now return multi-block messages that contain both text and tool usage information.

**VI:** Khi làm việc với tính năng tool của Claude, bạn sẽ gặp một dạng cấu trúc phản hồi mới, khác với các phản hồi văn bản đơn giản trước đây. Thay vì chỉ trả về một text block duy nhất, giờ đây Claude có thể trả về các multi-block message (tin nhắn nhiều block) chứa cả văn bản lẫn thông tin sử dụng tool.

## Making Tool-Enabled API Calls
## Thực hiện các API call có bật tool

> **EN:**
> To enable Claude to use tools, you need to include a `tools` parameter in your API call. Here's how to structure the request:

**VI:** Để cho phép Claude sử dụng tool, bạn cần truyền thêm tham số `tools` vào lời gọi API. Dưới đây là cách cấu trúc request:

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

**VI:** Tham số `tools` nhận vào một danh sách các JSON schema mô tả những hàm có sẵn mà Claude có thể gọi.

## Understanding Multi-Block Messages
## Hiểu về các multi-block message

> **EN:**
> When Claude decides to use a tool, it returns an assistant message with multiple blocks in the content list. This is a significant change from the simple text-only responses you've worked with before.

**VI:** Khi Claude quyết định sử dụng một tool, nó sẽ trả về một assistant message với nhiều block trong danh sách content. Đây là một thay đổi đáng kể so với các phản hồi chỉ có văn bản đơn thuần mà bạn đã làm việc trước đây.

> **EN:**
> A multi-block message typically contains:

**VI:** Một multi-block message thường bao gồm:

> **EN:**
> - Text Block - Human-readable text explaining what Claude is doing (like "I can help you find out the current time. Let me find that information for you")

**VI:** - Text Block - Đoạn văn bản dễ đọc dành cho người dùng, giải thích Claude đang làm gì (chẳng hạn như "Tôi có thể giúp bạn xem thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn")

> **EN:**
> - ToolUse Block - Instructions for your code about which tool to call and what parameters to use

**VI:** - ToolUse Block - Chỉ dẫn cho mã nguồn của bạn về việc cần gọi tool nào và sử dụng các tham số gì

> **EN:**
> The ToolUse block includes:

**VI:** ToolUse block bao gồm:

> **EN:**
> - An ID for tracking the tool call

**VI:** - Một ID để theo dõi tool call

> **EN:**
> - The name of the function to call (like "get_current_datetime")

**VI:** - Tên hàm cần gọi (chẳng hạn như "get_current_datetime")

> **EN:**
> - Input parameters formatted according to your JSON schema

**VI:** - Các tham số đầu vào được định dạng theo JSON schema của bạn

> **EN:**
> - The type designation "tool_use"

**VI:** - Giá trị chỉ định loại là "tool_use"

## Handling Message History with Multi-Block Content
## Xử lý lịch sử tin nhắn với nội dung nhiều block

> **EN:**
> Here's the critical part: Claude doesn't store conversation history, so you must manage it manually. When working with tool responses, you need to preserve the entire content structure, including all blocks.

**VI:** Đây là phần rất quan trọng: Claude không lưu trữ lịch sử hội thoại, vì vậy bạn phải tự quản lý thủ công. Khi làm việc với phản hồi có sử dụng tool, bạn cần giữ nguyên toàn bộ cấu trúc nội dung, bao gồm tất cả các block.

> **EN:**
> Instead of just extracting text, you need to append the complete response content:

**VI:** Thay vì chỉ trích xuất phần văn bản, bạn cần nối toàn bộ nội dung phản hồi vào lịch sử:

```
messages.append({
    "role": "assistant",
    "content": response.content
})
```

> **EN:**
> This preserves both the text block and the tool use block, maintaining the full conversation context for future API calls.

**VI:** Cách này giúp giữ nguyên cả text block lẫn tool use block, đảm bảo đầy đủ ngữ cảnh hội thoại cho các lần gọi API tiếp theo.

## The Complete Flow
## Toàn bộ quy trình

> **EN:**
> The tool usage process follows this pattern:

**VI:** Quy trình sử dụng tool diễn ra theo các bước sau:

> **EN:**
> - Send user message with tool schema to Claude

**VI:** - Gửi user message kèm theo tool schema tới Claude

> **EN:**
> - Receive multi-block assistant message (text + tool use)

**VI:** - Nhận tin nhắn nhiều block từ assistant (văn bản + tool use)

> **EN:**
> - Extract tool call information and execute the function

**VI:** - Trích xuất thông tin tool call và thực thi hàm

> **EN:**
> - Send tool result back to Claude with complete message history

**VI:** - Gửi lại kết quả của tool cho Claude kèm theo đầy đủ lịch sử tin nhắn

> **EN:**
> - Receive final response from Claude

**VI:** - Nhận phản hồi cuối cùng từ Claude

> **EN:**
> Each step requires careful handling of the message structure to maintain conversation continuity. The key insight is that tool-enabled conversations involve more complex message formats, but the fundamental principle of maintaining complete message history remains the same.

**VI:** Mỗi bước đều đòi hỏi phải xử lý cấu trúc tin nhắn một cách cẩn thận để duy trì tính liên tục của cuộc hội thoại. Điểm mấu chốt là các cuộc hội thoại có sử dụng tool tuy có định dạng tin nhắn phức tạp hơn, nhưng nguyên tắc cốt lõi về việc lưu giữ đầy đủ lịch sử tin nhắn thì vẫn không thay đổi.

## Updating Helper Functions
## Cập nhật các hàm trợ giúp (Helper Function)

> **EN:**
> If you've been using helper functions like `add_user_message` and `add_assistant_message`, you'll need to update them to handle multi-block content. The current versions likely only support single text blocks, but now they need to accommodate the more complex content structures that include tool use blocks.

**VI:** Nếu bạn đang dùng các hàm hỗ trợ như `add_user_message` và `add_assistant_message`, bạn sẽ cần cập nhật chúng để xử lý nội dung nhiều block. Các phiên bản hiện tại có thể chỉ mới hỗ trợ các text block đơn lẻ, nhưng giờ đây chúng cần đáp ứng được những cấu trúc nội dung phức tạp hơn có chứa cả các tool use block.
