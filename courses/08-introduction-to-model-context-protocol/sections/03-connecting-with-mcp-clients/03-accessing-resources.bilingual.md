# 3.3 — Accessing resources
**Tiêu đề (VI):** Truy cập resources
- **Khóa học:** Introduction to Model Context Protocol · **Chương 3:** Connecting with MCP clients
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695
- **Bản tiếng Anh nguyên gốc:** [`03-accessing-resources.en.md`](./03-accessing-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP allow your server to expose information that can be directly included in prompts, rather than requiring tool calls to access data. This creates a more efficient way to provide context to AI models.

**VI:** Resources (tài nguyên) trong MCP cho phép server cung cấp thông tin để đưa trực tiếp vào prompt, thay vì phải thực hiện các tool call để truy xuất dữ liệu. Cách này giúp truyền ngữ cảnh cho các mô hình AI hiệu quả hơn.

> **EN:**
> The diagram above shows how resources work: when a user types something like "What's in the @..." our code recognizes this as a resource request, sends a ReadResourceRequest to the MCP server, and gets back a ReadResourceResult with the actual content.

**VI:** Sơ đồ trên minh họa cách resources hoạt động: khi người dùng nhập nội dung như "What's in the @...", mã nguồn của chúng ta nhận diện đây là một yêu cầu truy cập resource, gửi ReadResourceRequest tới MCP server và nhận về ReadResourceResult kèm nội dung thực tế.

## Implementing Resource Reading
## Triển khai chức năng đọc resource

> **EN:**
> To enable resource access in your MCP client, you need to implement a `read_resource` function. First, add the necessary imports:

**VI:** Để hỗ trợ truy cập resource trong MCP client, bạn cần triển khai hàm `read_resource`. Trước tiên, hãy thêm các lệnh import cần thiết:

```
import json
from pydantic import AnyUrl
```

> **EN:**
> The core function makes a request to the MCP server and processes the response based on its MIME type:

**VI:** Hàm cốt lõi này gửi yêu cầu tới MCP server và xử lý phản hồi dựa trên MIME type của nội dung:

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]

    if isinstance(resource, types.TextResourceContents):
        if resource.mimeType == "application/json":
            return json.loads(resource.text)

    return resource.text
```

## Understanding the Response Structure
## Tìm hiểu cấu trúc phản hồi

> **EN:**
> When you request a resource, the server returns a result with a `contents` list. We access the first element since we typically only need one resource at a time. The response includes:

**VI:** Khi bạn yêu cầu một resource, server sẽ trả về kết quả gồm danh sách `contents`. Chúng ta truy cập phần tử đầu tiên vì thông thường chỉ cần lấy một resource tại một thời điểm. Phản hồi bao gồm:

> **EN:**
> - The actual content (text or data)

**VI:** - Nội dung thực tế (văn bản hoặc dữ liệu)

> **EN:**
> - A MIME type that tells us how to parse the content

**VI:** - MIME type cho biết cách phân tích cú pháp (parse) nội dung

> **EN:**
> - Other metadata about the resource

**VI:** - Các metadata khác về resource

## Content Type Handling
## Xử lý các loại nội dung

> **EN:**
> The function checks the MIME type to determine how to process the content:

**VI:** Hàm sẽ kiểm tra MIME type để xác định cách xử lý nội dung:

> **EN:**
> - If it's `application/json`, parse the text as JSON and return the parsed object

**VI:** - Nếu là `application/json`, phân tích văn bản dưới dạng JSON và trả về đối tượng đã parse

> **EN:**
> - Otherwise, return the raw text content

**VI:** - Ngược lại, trả về nội dung văn bản thô

> **EN:**
> This approach handles both structured data (like JSON) and plain text documents seamlessly.

**VI:** Cách tiếp cận này xử lý mượt mà cả dữ liệu có cấu trúc (như JSON) lẫn tài liệu văn bản thuần (plain text).

## Testing Resource Access
## Kiểm thử truy cập resource

> **EN:**
> Once implemented, you can test the resource functionality through your CLI application. When you type "@" followed by a resource name, the system will:

**VI:** Sau khi triển khai xong, bạn có thể kiểm thử tính năng resource qua ứng dụng CLI của mình. Khi bạn nhập "@" theo sau là tên resource, hệ thống sẽ:

> **EN:**
> - Show available resources in an autocomplete list

**VI:** - Hiển thị các resource khả dụng trong danh sách tự động hoàn thành (autocomplete)

> **EN:**
> - Let you select a resource using arrow keys and space

**VI:** - Cho phép bạn chọn một resource bằng các phím mũi tên và phím cách (space)

> **EN:**
> - Include the resource content directly in your prompt

**VI:** - Đưa trực tiếp nội dung resource vào trong prompt của bạn

> **EN:**
> - Send everything to the AI model without requiring additional tool calls

**VI:** - Gửi toàn bộ dữ liệu tới mô hình AI mà không cần thêm bất kỳ tool call nào

> **EN:**
> This creates a much smoother user experience compared to having the AI model make separate tool calls to access document contents. The resource content becomes part of the initial context, allowing for immediate responses about the data.

**VI:** Điều này mang lại trải nghiệm người dùng mượt mà hơn nhiều so với việc để mô hình AI phải thực hiện các tool call riêng lẻ để truy cập nội dung tài liệu. Nội dung resource trở thành một phần của ngữ cảnh ban đầu, giúp mô hình phản hồi ngay lập tức về dữ liệu đó.
