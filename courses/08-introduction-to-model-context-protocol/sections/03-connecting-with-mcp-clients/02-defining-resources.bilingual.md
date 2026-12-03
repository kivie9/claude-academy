# 3.2 — Defining resources
**Tiêu đề (VI):** Định nghĩa resources
- **Khóa học:** Introduction to Model Context Protocol · **Chương 3:** Connecting with MCP clients
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296699
- **Bản tiếng Anh nguyên gốc:** [`02-defining-resources.en.md`](./02-defining-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP servers allow you to expose data to clients, similar to GET request handlers in a typical HTTP server. They're perfect for scenarios where you need to fetch information rather than perform actions.

**VI:** Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Understanding Resources Through an Example
## Tìm hiểu Resources qua một ví dụ

> **EN:**
> Let's say you want to build a document mention feature where users can type `@document_name` to reference files. This requires two operations:

**VI:** Giả sử bạn muốn xây dựng tính năng nhắc đến tài liệu (document mention), nơi người dùng có thể gõ `@document_name` để tham chiếu tới các tệp. Tính năng này cần hai thao tác:

> **EN:**
> - Getting a list of all available documents (for autocomplete)

**VI:** - Lấy danh sách tất cả các tài liệu hiện có (để phục vụ tự động gợi ý)

> **EN:**
> - Fetching the contents of a specific document (when mentioned)

**VI:** - Lấy nội dung của một tài liệu cụ thể (khi được nhắc đến)

> **EN:**
> When a user mentions a document, your system automatically injects the document's contents into the prompt sent to Claude, eliminating the need for Claude to use tools to fetch the information.

**VI:** Khi người dùng nhắc đến một tài liệu, hệ thống của bạn sẽ tự động chèn nội dung tài liệu đó vào prompt gửi cho Claude, giúp Claude không cần phải sử dụng tool để tự đi lấy thông tin.

## How Resources Work
## Cách Resources hoạt động

> **EN:**
> Resources follow a request-response pattern. When your client needs data, it sends a `ReadResourceRequest` with a URI to identify which resource it wants. The MCP server processes this request and returns the data in a `ReadResourceResult`.

**VI:** Resources hoạt động theo mô hình request-response (yêu cầu - phản hồi). Khi client cần dữ liệu, nó sẽ gửi một `ReadResourceRequest` kèm theo URI để xác định resource muốn lấy. MCP server sẽ xử lý yêu cầu này và trả về dữ liệu trong một `ReadResourceResult`.

> **EN:**
> The flow looks like this: your code requests a resource from the MCP client, which forwards the request to the MCP server. The server processes the URI, runs the appropriate function, and returns the result.

**VI:** Luồng xử lý diễn ra như sau: mã nguồn của bạn yêu cầu một resource từ MCP client, sau đó client chuyển tiếp yêu cầu đó đến MCP server. Server xử lý URI, chạy hàm tương ứng và trả về kết quả.

## Types of Resources
## Các loại Resources

> **EN:**
> There are two types of resources:

**VI:** Có hai loại resources:

### Direct Resources
### Direct Resources

> **EN:**
> Direct resources have static URIs that never change. They're perfect for operations that don't need parameters.

**VI:** Direct resources có URI tĩnh và không bao giờ thay đổi. Chúng rất phù hợp cho các thao tác không cần tham số.

```
@mcp.resource(
    "docs://documents",
    mime_type="application/json"
)
def list_docs() -> list[str]:
    return list(docs.keys())
```

### Templated Resources
### Templated Resources

> **EN:**
> Templated resources include parameters in their URIs. The Python SDK automatically parses these parameters and passes them as keyword arguments to your function.

**VI:** Templated resources (resources theo mẫu) có chứa các tham số ngay trong URI. Python SDK sẽ tự động phân tích các tham số này và truyền chúng dưới dạng keyword argument vào hàm của bạn.

```
@mcp.resource(
    "docs://documents/{doc_id}",
    mime_type="text/plain"
)
def fetch_doc(doc_id: str) -> str:
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")
    return docs[doc_id]
```

## Implementation Details
## Chi tiết triển khai

> **EN:**
> Resources can return any type of data - strings, JSON, binary data, etc. Use the `mime_type` parameter to give clients a hint about what kind of data you're returning:

**VI:** Resources có thể trả về bất kỳ kiểu dữ liệu nào — chuỗi, JSON, dữ liệu nhị phân, v.v. Hãy sử dụng tham số `mime_type` để gợi ý cho client biết loại dữ liệu bạn đang trả về:

> **EN:**
> - `"application/json"` for structured data

**VI:** - `"application/json"` cho dữ liệu có cấu trúc

> **EN:**
> - `"text/plain"` for plain text

**VI:** - `"text/plain"` cho văn bản thuần túy

> **EN:**
> - `"application/pdf"` for binary files

**VI:** - `"application/pdf"` cho các tệp nhị phân

> **EN:**
> The MCP Python SDK automatically serializes your return values. You don't need to manually convert objects to JSON strings - just return the data structure and let the SDK handle serialization.

**VI:** MCP Python SDK tự động tuần tự hóa (serialize) các giá trị trả về của bạn. Bạn không cần phải tự chuyển đổi đối tượng sang chuỗi JSON theo cách thủ công — chỉ cần trả về cấu trúc dữ liệu và để SDK lo phần serialization.

## Testing Your Resources
## Kiểm thử Resources của bạn

> **EN:**
> You can test resources using the MCP Inspector. Start your server with:

**VI:** Bạn có thể kiểm thử resources bằng MCP Inspector. Khởi động server của bạn bằng lệnh:

```
uv run mcp dev mcp_server.py
```

> **EN:**
> Then connect to the inspector in your browser. You'll see two sections:

**VI:** Sau đó kết nối với inspector trên trình duyệt. Bạn sẽ thấy hai mục:

> **EN:**
> - **Resources** - Lists your direct/static resources

**VI:** - **Resources** - Liệt kê các direct/static resource của bạn

> **EN:**
> - **Resource Templates** - Lists your templated resources

**VI:** - **Resource Templates** - Liệt kê các templated resource của bạn

> **EN:**
> Click on any resource to test it. For templated resources, you'll need to provide values for the parameters. The inspector shows you the exact response structure your client will receive, including the MIME type and serialized data.

**VI:** Nhấp vào bất kỳ resource nào để kiểm thử. Đối với templated resources, bạn sẽ cần cung cấp giá trị cho các tham số. Inspector sẽ hiển thị chính xác cấu trúc phản hồi mà client của bạn sẽ nhận được, bao gồm kiểu MIME và dữ liệu đã được serialize.

> **EN:**
> Resources provide a clean way to expose read-only data from your MCP server, making it easy for clients to fetch information without the complexity of tool calls.

**VI:** Resources mang lại một cách gọn gàng để cung cấp dữ liệu chỉ đọc từ MCP server, giúp client dễ dàng lấy thông tin mà không phải xử lý sự phức tạp của các tool call.
