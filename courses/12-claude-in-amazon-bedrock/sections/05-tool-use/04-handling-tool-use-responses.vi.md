# 5.4 — Xử lý phản hồi tool use

- **Khóa học:** Claude với Amazon Bedrock · **Chương 5:** Sử dụng tool (Tool use)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276764
- **Bản tiếng Anh gốc:** [`04-handling-tool-use-responses.en.md`](./04-handling-tool-use-responses.en.md)

---

Khi Claude quyết định sử dụng một tool, mô hình sẽ trả về một cấu trúc phản hồi đặc biệt đòi hỏi xử lý cẩn thận. Việc nắm vững định dạng phản hồi này và triển khai quản lý hội thoại đúng cách là yếu tố then chốt để xây dựng các ứng dụng có tích hợp tool ổn định.

## Cấu hình Tool Choice

Trước khi đi sâu vào các phản hồi, bạn nên hiểu cách kiểm soát thời điểm Claude sử dụng tool. Tham số `toolChoice` cung cấp cho bạn ba tùy chọn:

- auto - Claude tự quyết định có sử dụng tool hay không (hành vi mặc định)

- any - Claude bắt buộc phải sử dụng một tool nhưng có thể tự chọn tool nào

- specific tool - Buộc Claude sử dụng một tool cụ thể theo tên

Tùy chọn thứ ba đặc biệt hữu ích khi kiểm thử, lúc bạn muốn đảm bảo Claude gọi đúng một hàm cụ thể.

## Cấu trúc tin nhắn nhiều phần

Khi Claude muốn sử dụng một tool, mô hình sẽ trả về một tin nhắn assistant gồm nhiều phần nội dung thay vì chỉ có văn bản thuần túy:

Phản hồi bao gồm hai phần:

- Phần Text - Lời giải thích dễ đọc cho người dùng, chẳng hạn như "Tôi có thể giúp bạn kiểm tra thời gian hiện tại. Hãy để tôi tìm thông tin đó cho bạn"

- Phần ToolUse - Dữ liệu có cấu trúc cho bạn biết cần chạy tool nào và với các tham số nào

## Tìm hiểu phần ToolUse

Phần ToolUse chứa ba thông tin quan trọng:

- toolUseId - Mã định danh duy nhất mà bạn sẽ cần khi gửi trả kết quả thực thi tool

- name - Tên chính xác của tool trong JSON schema mà Claude muốn gọi

- input - Một dictionary chứa các đối số mà Claude muốn truyền vào hàm tool của bạn

## Luồng hội thoại với Tools

Việc sử dụng tool tuân theo một mô thức hội thoại cụ thể, đòi hỏi phải duy trì đầy đủ lịch sử tin nhắn:

Khi nhận được yêu cầu tool use, bạn cần:

- Trích xuất thông tin tool từ phần ToolUse

- Chạy hàm tool thực tế của bạn

- Gửi trả tin nhắn ToolResult kèm theo toàn bộ lịch sử hội thoại

- Đưa cả tin nhắn ban đầu của người dùng và tin nhắn tool use của assistant vào request tiếp theo

## Cập nhật các hàm trợ giúp (Helper Function)

Để xử lý đúng các tin nhắn nhiều phần, bạn cần cập nhật các hàm xử lý tin nhắn của mình. Dưới đây là cách giúp hàm đủ linh hoạt để xử lý cả văn bản đơn giản lẫn nội dung nhiều phần phức tạp:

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

Bạn cũng sẽ muốn cập nhật hàm chat để trả về cả phần văn bản lẫn danh sách đầy đủ các phần nội dung:

```
def chat(messages, system=None, temperature=1.0, stop_sequences=[], tools=None):
# ... existing setup code ...

response = client.converse(**params)

text = response["output"]["message"]["content"][0]["text"]
parts = response["output"]["message"]["content"]

return text, parts
```

## Kiểm tra Stop Reason

Luôn kiểm tra trường `stopReason` trong phản hồi của Claude. Khi giá trị này bằng `"tool_use"`, bạn biết Claude muốn gọi một tool thay vì chỉ đưa ra phản hồi văn bản. Đây là tín hiệu để bạn trích xuất thông tin tool và thực thi hàm được yêu cầu.

Với các mô thức này, bạn đã sẵn sàng xử lý các yêu cầu tool use của Claude và duy trì luồng hội thoại mạch lạc xuyên suốt các tương tác tool nhiều lượt.
