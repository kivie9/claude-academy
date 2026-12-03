# 3.3 — Gửi một request

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 3:** Truy cập Claude qua API
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/making-a-request
- **Bản tiếng Anh gốc:** [`03-making-a-request.en.md`](./03-making-a-request.en.md)

---

> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**
> Đoạn mã cài đặt/model đã được cập nhật trên Claude Academy:
> ```python
> %pip install "anthropic<1" python-dotenv
>
> ANTHROPIC_API_KEY="your-api-key-here"
> ```

Việc gửi request đầu tiên tới Anthropic API rất đơn giản khi bạn đã nắm được cách thiết lập và cấu trúc cơ bản. Hướng dẫn này sẽ đi qua các bước thiết yếu để giúp Claude phản hồi các prompt của bạn bằng Python.

## Thiết lập môi trường

Trước khi thực hiện bất kỳ lệnh gọi API nào, bạn cần cài đặt các package cần thiết và cấu hình API key một cách an toàn.

Đầu tiên, hãy cài đặt các thư viện phụ thuộc cần thiết trong Jupyter notebook của bạn:

```
%pip install anthropic python-dotenv
```

Tiếp theo, tạo một file `.env` trong cùng thư mục với notebook để lưu trữ API key một cách an toàn:

```
ANTHROPIC_API_KEY="your-api-key-here"
```

Cách làm này giúp tách API key ra khỏi mã nguồn và tránh việc vô tình commit nó lên hệ thống quản lý phiên bản. Hãy luôn thêm `.env` vào file `.gitignore` của bạn.

Nạp các biến môi trường và khởi tạo API client của bạn:

```
from dotenv import load_dotenv
load_dotenv()

from anthropic import Anthropic

client = Anthropic()
model = "claude-sonnet-4-0"
```

## Hàm Create

Trọng tâm của việc gửi request API là hàm `client.messages.create()`. Hàm này yêu cầu ba tham số chính:

- **model** - Tên của model Claude bạn muốn sử dụng

- **max_tokens** - Giới hạn an toàn cho độ dài phản hồi (không phải độ dài mục tiêu)

- **messages** - Lịch sử cuộc hội thoại bạn gửi cho Claude

Tham số `max_tokens` đóng vai trò như một cơ chế an toàn. Nếu bạn đặt giá trị là 1000, Claude sẽ dừng sinh nội dung sau 1000 token ngay cả khi vẫn còn ý cần trả lời. Claude không cố gắng viết cho đủ giới hạn này — nó chỉ viết những gì phù hợp và dừng lại nếu chạm mức tối đa.

## Tìm hiểu về Messages

Messages đại diện cho cuộc hội thoại giữa bạn và Claude, tương tự như trong một ứng dụng chat. Có hai loại message:

- **User messages** - Nội dung bạn muốn gửi cho Claude (do con người viết)

- **Assistant messages** - Các phản hồi do Claude tạo ra

Mỗi message là một dictionary gồm `role` ("user" hoặc "assistant") và `content` (nội dung văn bản thực tế).

## Gửi request đầu tiên của bạn

Dưới đây là một ví dụ hoàn chỉnh về cách gửi request tới Claude:

```
message = client.messages.create(
 model=model,
 max_tokens=1000,
 messages=[
 {
 "role": "user",
 "content": "What is quantum computing? Answer in one sentence"
 }
 ]
)
```

Khi bạn chạy đoạn mã này, Claude sẽ xử lý request của bạn và trả về một đối tượng response chứa văn bản được tạo cùng với metadata về request đó.

## Trích xuất phản hồi

Đối tượng response chứa rất nhiều thông tin, nhưng thông thường bạn chỉ cần phần văn bản được tạo ra. Hãy truy cập nó bằng cách:

```
message.content[0].text
```

Cách này cho bạn kết quả đầu ra gọn gàng, dễ đọc như sau: "Điện toán lượng tử là một loại hình tính toán tận dụng các nguyên lý cơ học lượng tử như chồng chập và vướng víu để xử lý thông tin bằng các bit lượng tử (qubit), có tiềm năng giải quyết một số bài toán phức tạp nhanh hơn theo cấp số nhân so với máy tính cổ điển."

Với những kiến thức cơ bản này, bạn có thể bắt đầu thử nghiệm các prompt khác nhau và xây dựng những tương tác phức tạp hơn với Claude.
