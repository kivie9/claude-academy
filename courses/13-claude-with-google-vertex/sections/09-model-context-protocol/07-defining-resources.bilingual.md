# 9.7 — Defining resources
**Tiêu đề (VI):** Định nghĩa resources
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289248
- **Bản tiếng Anh nguyên gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Resources in MCP servers allow you to expose data to clients, similar to GET request handlers in a typical HTTP server. They're perfect for scenarios where you need to fetch information rather than perform actions.

**VI:** Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Understanding Resources
## Tìm hiểu về Resource

> **EN:**
> Think of resources as read-only endpoints that can return any type of data - strings, JSON, binary files, etc. You set a 'mime_type' to give the client a hint about what kind of data you're returning.

**VI:** Hãy xem resource (tài nguyên) như các endpoint chỉ đọc có thể trả về bất kỳ loại dữ liệu nào — chuỗi, JSON, file nhị phân, v.v. Bạn thiết lập 'mime_type' để gợi ý cho client biết loại dữ liệu bạn đang trả về.

> **EN:**
> Resources work by defining a URI (like a URL) that clients can request. When a client needs data, it sends a ReadResourceRequest with the specific URI, and your server responds with a ReadResourceResult containing the data.

**VI:** Resources hoạt động bằng cách định nghĩa một URI (tương tự URL) để client có thể gửi yêu cầu truy xuất. Khi client cần dữ liệu, nó sẽ gửi một ReadResourceRequest kèm theo URI cụ thể, và server của bạn sẽ phản hồi bằng một ReadResourceResult chứa dữ liệu đó.

## Two Types of Resources
## Hai loại Resource

> **EN:**
> There are two main types of resources you can create:

**VI:** Có hai loại resource chính mà bạn có thể tạo:

> **EN:**
> - Direct Resources - Have static URIs that don't contain any parameters (like "docs://documents")

**VI:** - Direct Resources (tài nguyên trực tiếp) - Có URI tĩnh và không chứa tham số nào (như "docs://documents")

> **EN:**
> - Templated Resources - Include parameters in their URIs that get parsed and passed to your function (like "docs://documents/{doc_id}")

**VI:** - Templated Resources (tài nguyên theo mẫu) - Bao gồm các tham số trong URI; các tham số này sẽ được phân tích cú pháp và truyền vào hàm của bạn (như "docs://documents/{doc_id}")

> **EN:**
> For templated resources, the Python SDK automatically parses parameters from the URI and passes them as keyword arguments to your function. The parameter names in the URI must match your function's parameter names exactly.

**VI:** Đối với templated resources, Python SDK sẽ tự động phân tích các tham số từ URI và truyền chúng dưới dạng keyword argument vào hàm của bạn. Tên tham số trong URI phải khớp chính xác với tên tham số của hàm.

## Creating Resources
## Tạo Resources

> **EN:**
> Here's how to implement both types of resources:

**VI:** Dưới đây là cách triển khai cả hai loại resource này:

```
@mcp.resource(
"docs://documents",
mime_type="application/json"
)
def list_docs() -> list[str]:
return list(docs.keys())

@mcp.resource(
"docs://documents/{doc_id}",
mime_type="text/plain"
)
def fetch_doc(doc_id: str) -> str:
if doc_id not in docs:
raise ValueError(f"Doc with id {doc_id} not found")
return docs[doc_id]
```

> **EN:**
> The MCP Python SDK automatically serializes whatever you return. You don't need to manually convert data to JSON strings - just return Python objects and the SDK handles the conversion.

**VI:** MCP Python SDK tự động tuần tự hóa (serialize) bất kỳ giá trị nào bạn trả về. Bạn không cần tự chuyển đổi dữ liệu sang chuỗi JSON — chỉ cần trả về các đối tượng Python và SDK sẽ lo phần chuyển đổi.

## Testing Your Resources
## Kiểm thử Resources của bạn

> **EN:**
> You can test resources using the MCP Inspector. Start your server with:

**VI:** Bạn có thể kiểm thử resources bằng MCP Inspector. Khởi động server của bạn bằng lệnh:

> **EN:**
> `uv run mcp dev mcp_server.py`

**VI:** `uv run mcp dev mcp_server.py`

> **EN:**
> Then connect to the inspector in your browser. You'll see two sections:

**VI:** Sau đó kết nối với inspector trên trình duyệt. Bạn sẽ thấy hai mục:

> **EN:**
> - Resources - Lists your direct/static resources

**VI:** - Resources - Liệt kê các direct/static resource của bạn

> **EN:**
> - Resource Templates - Shows your templated resources

**VI:** - Resource Templates - Hiển thị các templated resource của bạn

> **EN:**
> Click on any resource to test it. For templated resources, you'll need to provide values for the parameters. The inspector shows you the exact response structure your client will receive, including the mime type and serialized data.

**VI:** Nhấp vào bất kỳ resource nào để kiểm thử. Đối với templated resources, bạn sẽ cần cung cấp giá trị cho các tham số. Công cụ inspector sẽ hiển thị chính xác cấu trúc phản hồi mà client của bạn nhận được, bao gồm MIME type và dữ liệu đã được serialize.

## Practical Use Cases
## Các trường hợp sử dụng thực tế

> **EN:**
> Resources are ideal for implementing features like document mentions in chat applications. For example, when a user types "@" to mention a document, you could:

**VI:** Resources rất lý tưởng để triển khai các tính năng như đề cập tài liệu (document mention) trong ứng dụng chat. Ví dụ, khi người dùng gõ "@" để nhắc tới một tài liệu, bạn có thể:

> **EN:**
> - Use a direct resource to fetch a list of all available documents for autocomplete

**VI:** - Dùng một direct resource để lấy danh sách tất cả các tài liệu hiện có cho tính năng tự động gợi ý (autocomplete)

> **EN:**
> - Use a templated resource to fetch the contents of a specific document when mentioned

**VI:** - Dùng một templated resource để lấy nội dung của một tài liệu cụ thể khi tài liệu đó được nhắc tới

> **EN:**
> This approach lets you preemptively inject document content into prompts without requiring the AI to use tools to fetch the information.

**VI:** Cách tiếp cận này cho phép bạn chủ động chèn trước nội dung tài liệu vào prompt mà không cần AI phải dùng tool để đi lấy thông tin.
