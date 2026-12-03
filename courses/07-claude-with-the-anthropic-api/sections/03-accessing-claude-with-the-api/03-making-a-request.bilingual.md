# 3.3 — Making a request
**Tiêu đề (VI):** Gửi một request
- **Khóa học:** Building with the Claude API · **Chương 3:** Accessing Claude with the API
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/making-a-request
- **Bản tiếng Anh nguyên gốc:** [`03-making-a-request.en.md`](./03-making-a-request.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> %pip install "anthropic<1" python-dotenv
>
> ANTHROPIC_API_KEY="your-api-key-here"
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã cài đặt/model đã được cập nhật trên Claude Academy:
```python
%pip install "anthropic<1" python-dotenv

ANTHROPIC_API_KEY="your-api-key-here"
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Making your first request to the Anthropic API is straightforward once you understand the basic setup and structure. This guide walks through the essential steps to get Claude responding to your prompts using Python.

**VI:** Việc gửi request đầu tiên tới Anthropic API rất đơn giản khi bạn đã nắm được cách thiết lập và cấu trúc cơ bản. Hướng dẫn này sẽ đi qua các bước thiết yếu để giúp Claude phản hồi các prompt của bạn bằng Python.

## Setting Up Your Environment
## Thiết lập môi trường

> **EN:**
> Before making any API calls, you need to install the required packages and configure your API key securely.

**VI:** Trước khi thực hiện bất kỳ lệnh gọi API nào, bạn cần cài đặt các package cần thiết và cấu hình API key một cách an toàn.

> **EN:**
> First, install the necessary dependencies in your Jupyter notebook:

**VI:** Đầu tiên, hãy cài đặt các thư viện phụ thuộc cần thiết trong Jupyter notebook của bạn:

```
%pip install anthropic python-dotenv
```

> **EN:**
> Next, create a `.env` file in the same directory as your notebook to store your API key securely:

**VI:** Tiếp theo, tạo một file `.env` trong cùng thư mục với notebook để lưu trữ API key một cách an toàn:

```
ANTHROPIC_API_KEY="your-api-key-here"
```

> **EN:**
> This approach keeps your API key out of your code and prevents accidentally committing it to version control. Always add `.env` to your `.gitignore` file.

**VI:** Cách làm này giúp tách API key ra khỏi mã nguồn và tránh việc vô tình commit nó lên hệ thống quản lý phiên bản. Hãy luôn thêm `.env` vào file `.gitignore` của bạn.

> **EN:**
> Load the environment variables and create your API client:

**VI:** Nạp các biến môi trường và khởi tạo API client của bạn:

```
from dotenv import load_dotenv
load_dotenv()

from anthropic import Anthropic

client = Anthropic()
model = "claude-sonnet-4-0"
```

## The Create Function
## Hàm Create

> **EN:**
> The core of making API requests is the `client.messages.create()` function. This function requires three key parameters:

**VI:** Trọng tâm của việc gửi request API là hàm `client.messages.create()`. Hàm này yêu cầu ba tham số chính:

> **EN:**
> - **model** - The name of the Claude model you want to use

**VI:** - **model** - Tên của model Claude bạn muốn sử dụng

> **EN:**
> - **max_tokens** - A safety limit on response length (not a target)

**VI:** - **max_tokens** - Giới hạn an toàn cho độ dài phản hồi (không phải độ dài mục tiêu)

> **EN:**
> - **messages** - The conversation history you're sending to Claude

**VI:** - **messages** - Lịch sử cuộc hội thoại bạn gửi cho Claude

> **EN:**
> The `max_tokens` parameter acts as a safety mechanism. If you set it to 1000, Claude will stop generating after 1000 tokens even if it has more to say. Claude doesn't try to reach this limit - it just writes what it thinks is appropriate and stops if it hits the maximum.

**VI:** Tham số `max_tokens` đóng vai trò như một cơ chế an toàn. Nếu bạn đặt giá trị là 1000, Claude sẽ dừng sinh nội dung sau 1000 token ngay cả khi vẫn còn ý cần trả lời. Claude không cố gắng viết cho đủ giới hạn này — nó chỉ viết những gì phù hợp và dừng lại nếu chạm mức tối đa.

## Understanding Messages
## Tìm hiểu về Messages

> **EN:**
> Messages represent the conversation between you and Claude, similar to a chat application. There are two types of messages:

**VI:** Messages đại diện cho cuộc hội thoại giữa bạn và Claude, tương tự như trong một ứng dụng chat. Có hai loại message:

> **EN:**
> - **User messages** - Content you want to send to Claude (written by humans)

**VI:** - **User messages** - Nội dung bạn muốn gửi cho Claude (do con người viết)

> **EN:**
> - **Assistant messages** - Responses that Claude has generated

**VI:** - **Assistant messages** - Các phản hồi do Claude tạo ra

> **EN:**
> Each message is a dictionary with a `role` (either "user" or "assistant") and `content` (the actual text).

**VI:** Mỗi message là một dictionary gồm `role` ("user" hoặc "assistant") và `content` (nội dung văn bản thực tế).

## Making Your First Request
## Gửi request đầu tiên của bạn

> **EN:**
> Here's a complete example of making a request to Claude:

**VI:** Dưới đây là một ví dụ hoàn chỉnh về cách gửi request tới Claude:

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

> **EN:**
> When you run this code, Claude will process your request and return a response object containing the generated text along with metadata about the request.

**VI:** Khi bạn chạy đoạn mã này, Claude sẽ xử lý request của bạn và trả về một đối tượng response chứa văn bản được tạo cùng với metadata về request đó.

## Extracting the Response
## Trích xuất phản hồi

> **EN:**
> The response object contains a lot of information, but you usually just want the generated text. Access it using:

**VI:** Đối tượng response chứa rất nhiều thông tin, nhưng thông thường bạn chỉ cần phần văn bản được tạo ra. Hãy truy cập nó bằng cách:

```
message.content[0].text
```

> **EN:**
> This gives you clean, readable output like: "Quantum computing is a type of computation that leverages quantum mechanics principles like superposition and entanglement to process information using quantum bits (qubits), potentially solving certain complex problems exponentially faster than classical computers."

**VI:** Cách này cho bạn kết quả đầu ra gọn gàng, dễ đọc như sau: "Điện toán lượng tử là một loại hình tính toán tận dụng các nguyên lý cơ học lượng tử như chồng chập và vướng víu để xử lý thông tin bằng các bit lượng tử (qubit), có tiềm năng giải quyết một số bài toán phức tạp nhanh hơn theo cấp số nhân so với máy tính cổ điển."

> **EN:**
> With these basics in place, you can start experimenting with different prompts and building more complex interactions with Claude.

**VI:** Với những kiến thức cơ bản này, bạn có thể bắt đầu thử nghiệm các prompt khác nhau và xây dựng những tương tác phức tạp hơn với Claude.
