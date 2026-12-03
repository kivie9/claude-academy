# 9.8 — Accessing resources
**Tiêu đề (VI):** Truy cập resources
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289247
- **Bản tiếng Anh nguyên gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP allow your server to expose data that can be directly included in prompts, rather than requiring tool calls to access information. This creates a more efficient way to provide context to AI models like Claude.

**VI:** Resources trong MCP cho phép server của bạn cung cấp dữ liệu để đưa trực tiếp vào các prompt, thay vì phải dùng tool call mới truy cập được thông tin. Điều này tạo ra một cách hiệu quả hơn để cung cấp ngữ cảnh cho các mô hình AI như Claude.

## Understanding the Resource Flow
## Hiểu về luồng xử lý Resource

> **EN:**
> When a user wants to access resource content, the flow works like this:

**VI:** Khi người dùng muốn truy cập nội dung của một resource, luồng xử lý sẽ diễn ra như sau:

> **EN:**
> - User requests information about a resource (like "@report.pdf")

**VI:** - Người dùng yêu cầu thông tin về một resource (chẳng hạn như "@report.pdf")

> **EN:**
> - Your code needs a list of document names for autocomplete

**VI:** - Code của bạn cần danh sách tên tài liệu để phục vụ tính năng tự động gợi ý (autocomplete)

> **EN:**
> - MCP Client sends a ReadResourceRequest to the MCP Server

**VI:** - MCP Client gửi một ReadResourceRequest đến MCP Server

> **EN:**
> - Server responds with a ReadResourceResult containing the resource data

**VI:** - Server phản hồi bằng một ReadResourceResult chứa dữ liệu của resource đó

> **EN:**
> - Your code can then put this data directly into prompts

**VI:** - Sau đó, code của bạn có thể đưa trực tiếp dữ liệu này vào prompt

## Implementing Resource Reading
## Triển khai chức năng đọc resource

> **EN:**
> To read resources from your MCP client, you'll need to implement a `read_resource` function. First, add the necessary imports:

**VI:** Để đọc resource từ MCP client của bạn, bạn cần triển khai hàm `read_resource`. Trước tiên, hãy thêm các lệnh import cần thiết:

```
import json
from pydantic import AnyUrl
```

> **EN:**
> The core function makes a request to your MCP session and processes the response:

**VI:** Hàm cốt lõi sẽ gửi yêu cầu tới MCP session của bạn và xử lý phản hồi trả về:

```
async def read_resource(self, uri: str) -> Any:
result = await self.session().read_resource(AnyUrl(uri))
resource = result.contents[0]
```

## Handling Different Resource Types
## Xử lý các loại resource khác nhau

> **EN:**
> Resources can return different types of content, so you need to check the MIME type and parse accordingly:

**VI:** Các resource có thể trả về nhiều loại nội dung khác nhau, vì vậy bạn cần kiểm tra loại MIME và phân tích cú pháp (parse) cho phù hợp:

```
if isinstance(resource, types.TextResourceContents):
if resource.mimeType == "application/json":
return json.loads(resource.text)

return resource.text
```

> **EN:**
> This approach handles two main scenarios:

**VI:** Cách tiếp cận này xử lý hai kịch bản chính:

> **EN:**
> - JSON resources that need parsing

**VI:** - Các resource dạng JSON cần được parse

> **EN:**
> - Plain text resources that can be returned as-is

**VI:** - Các resource dạng văn bản thuần (plain text) có thể trả về nguyên trạng

## Testing Resource Access
## Kiểm thử truy cập resource

> **EN:**
> You can verify your resource implementation works by testing it in your application. When you type "@" followed by a resource name, you should see an autocomplete list of available resources. Selecting one will include its contents directly in your prompt.

**VI:** Bạn có thể kiểm tra xem phần triển khai resource đã hoạt động hay chưa bằng cách chạy thử ngay trong ứng dụng của mình. Khi gõ "@" theo sau là tên một resource, bạn sẽ thấy danh sách gợi ý các resource khả dụng. Khi chọn một mục, nội dung của nó sẽ được đưa trực tiếp vào prompt của bạn.

> **EN:**
> The key advantage of this approach is efficiency - Claude receives the document content immediately without needing to make additional tool calls to access the information.

**VI:** Ưu điểm lớn nhất của cách tiếp cận này là tính hiệu quả — Claude nhận được nội dung tài liệu ngay lập tức mà không cần thực hiện thêm các tool call để truy cập thông tin.

## Resource vs Tool Usage
## Sử dụng Resource so với Tool

> **EN:**
> Resources are particularly useful when:

**VI:** Resource đặc biệt hữu ích khi:

> **EN:**
> - You have static or semi-static content that's frequently referenced

**VI:** - Bạn có nội dung tĩnh hoặc bán tĩnh thường xuyên được tham chiếu

> **EN:**
> - You want to reduce the number of API calls

**VI:** - Bạn muốn giảm số lượng lời gọi API

> **EN:**
> - The content should be immediately available in the prompt context

**VI:** - Nội dung cần có sẵn ngay lập tức trong ngữ cảnh của prompt

> **EN:**
> This differs from tools, which are better for dynamic operations or when you need the AI to decide whether to access certain information based on the conversation context.

**VI:** Điều này khác với tool, vốn phù hợp hơn cho các tác vụ động hoặc khi bạn cần AI tự quyết định có truy cập thông tin nhất định nào đó hay không dựa trên ngữ cảnh cuộc hội thoại.
