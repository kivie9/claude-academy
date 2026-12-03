# 6.5 — Xử lý message block

- **Khóa học:** Claude trên Google Cloud · **Chương 6:** Tool use với Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289179
- **Bản tiếng Anh gốc:** [`05-handling-message-blocks.en.md`](./05-handling-message-blocks.en.md)

---

Khi làm việc với tính năng tool của Claude, bạn sẽ gặp một dạng cấu trúc phản hồi mới, khác với các phản hồi văn bản đơn giản trước đây. Thay vì chỉ trả về một text block duy nhất, giờ đây Claude có thể trả về các multi-block message (tin nhắn nhiều block) chứa cả văn bản lẫn thông tin sử dụng tool.

## Thực hiện các API call có bật tool

Để cho phép Claude sử dụng tool, bạn cần truyền thêm tham số `tools` vào lời gọi API. Dưới đây là cách cấu trúc request:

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

Tham số `tools` nhận vào một danh sách các JSON schema mô tả những hàm có sẵn mà Claude có thể gọi.

## Hiểu về các multi-block message

Khi Claude quyết định sử dụng một tool, nó sẽ trả về một assistant message với nhiều block trong danh sách content. Đây là một thay đổi đáng kể so với các phản hồi chỉ có văn bản đơn thuần mà bạn đã làm việc trước đây.

Một multi-block message thường bao gồm:

- Text Block - Đoạn văn bản dễ đọc dành cho người dùng, giải thích Claude đang làm gì (chẳng hạn như "Tôi có thể giúp bạn xem thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn")

- ToolUse Block - Chỉ dẫn cho mã nguồn của bạn về việc cần gọi tool nào và sử dụng các tham số gì

ToolUse block bao gồm:

- Một ID để theo dõi tool call

- Tên hàm cần gọi (chẳng hạn như "get_current_datetime")

- Các tham số đầu vào được định dạng theo JSON schema của bạn

- Giá trị chỉ định loại là "tool_use"

## Xử lý lịch sử tin nhắn với nội dung nhiều block

Đây là phần rất quan trọng: Claude không lưu trữ lịch sử hội thoại, vì vậy bạn phải tự quản lý thủ công. Khi làm việc với phản hồi có sử dụng tool, bạn cần giữ nguyên toàn bộ cấu trúc nội dung, bao gồm tất cả các block.

Thay vì chỉ trích xuất phần văn bản, bạn cần nối toàn bộ nội dung phản hồi vào lịch sử:

```
messages.append({
    "role": "assistant",
    "content": response.content
})
```

Cách này giúp giữ nguyên cả text block lẫn tool use block, đảm bảo đầy đủ ngữ cảnh hội thoại cho các lần gọi API tiếp theo.

## Toàn bộ quy trình

Quy trình sử dụng tool diễn ra theo các bước sau:

- Gửi user message kèm theo tool schema tới Claude

- Nhận tin nhắn nhiều block từ assistant (văn bản + tool use)

- Trích xuất thông tin tool call và thực thi hàm

- Gửi lại kết quả của tool cho Claude kèm theo đầy đủ lịch sử tin nhắn

- Nhận phản hồi cuối cùng từ Claude

Mỗi bước đều đòi hỏi phải xử lý cấu trúc tin nhắn một cách cẩn thận để duy trì tính liên tục của cuộc hội thoại. Điểm mấu chốt là các cuộc hội thoại có sử dụng tool tuy có định dạng tin nhắn phức tạp hơn, nhưng nguyên tắc cốt lõi về việc lưu giữ đầy đủ lịch sử tin nhắn thì vẫn không thay đổi.

## Cập nhật các hàm trợ giúp (Helper Function)

Nếu bạn đang dùng các hàm hỗ trợ như `add_user_message` và `add_assistant_message`, bạn sẽ cần cập nhật chúng để xử lý nội dung nhiều block. Các phiên bản hiện tại có thể chỉ mới hỗ trợ các text block đơn lẻ, nhưng giờ đây chúng cần đáp ứng được những cấu trúc nội dung phức tạp hơn có chứa cả các tool use block.
