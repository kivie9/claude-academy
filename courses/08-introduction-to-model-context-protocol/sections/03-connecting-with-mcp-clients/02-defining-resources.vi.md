# 3.2 — Định nghĩa resources

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 3:** Kết nối với MCP client
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296699
- **Bản tiếng Anh gốc:** [`02-defining-resources.en.md`](./02-defining-resources.en.md)

---

Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Tìm hiểu Resources qua một ví dụ

Giả sử bạn muốn xây dựng tính năng nhắc đến tài liệu (document mention), nơi người dùng có thể gõ `@document_name` để tham chiếu tới các tệp. Tính năng này cần hai thao tác:

- Lấy danh sách tất cả các tài liệu hiện có (để phục vụ tự động gợi ý)

- Lấy nội dung của một tài liệu cụ thể (khi được nhắc đến)

Khi người dùng nhắc đến một tài liệu, hệ thống của bạn sẽ tự động chèn nội dung tài liệu đó vào prompt gửi cho Claude, giúp Claude không cần phải sử dụng tool để tự đi lấy thông tin.

## Cách Resources hoạt động

Resources hoạt động theo mô hình request-response (yêu cầu - phản hồi). Khi client cần dữ liệu, nó sẽ gửi một `ReadResourceRequest` kèm theo URI để xác định resource muốn lấy. MCP server sẽ xử lý yêu cầu này và trả về dữ liệu trong một `ReadResourceResult`.

Luồng xử lý diễn ra như sau: mã nguồn của bạn yêu cầu một resource từ MCP client, sau đó client chuyển tiếp yêu cầu đó đến MCP server. Server xử lý URI, chạy hàm tương ứng và trả về kết quả.

## Các loại Resources

Có hai loại resources:

### Direct Resources

Direct resources có URI tĩnh và không bao giờ thay đổi. Chúng rất phù hợp cho các thao tác không cần tham số.

```
@mcp.resource(
    "docs://documents",
    mime_type="application/json"
)
def list_docs() -> list[str]:
    return list(docs.keys())
```

### Templated Resources

Templated resources (resources theo mẫu) có chứa các tham số ngay trong URI. Python SDK sẽ tự động phân tích các tham số này và truyền chúng dưới dạng keyword argument vào hàm của bạn.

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

## Chi tiết triển khai

Resources có thể trả về bất kỳ kiểu dữ liệu nào — chuỗi, JSON, dữ liệu nhị phân, v.v. Hãy sử dụng tham số `mime_type` để gợi ý cho client biết loại dữ liệu bạn đang trả về:

- `"application/json"` cho dữ liệu có cấu trúc

- `"text/plain"` cho văn bản thuần túy

- `"application/pdf"` cho các tệp nhị phân

MCP Python SDK tự động tuần tự hóa (serialize) các giá trị trả về của bạn. Bạn không cần phải tự chuyển đổi đối tượng sang chuỗi JSON theo cách thủ công — chỉ cần trả về cấu trúc dữ liệu và để SDK lo phần serialization.

## Kiểm thử Resources của bạn

Bạn có thể kiểm thử resources bằng MCP Inspector. Khởi động server của bạn bằng lệnh:

```
uv run mcp dev mcp_server.py
```

Sau đó kết nối với inspector trên trình duyệt. Bạn sẽ thấy hai mục:

- **Resources** - Liệt kê các direct/static resource của bạn

- **Resource Templates** - Liệt kê các templated resource của bạn

Nhấp vào bất kỳ resource nào để kiểm thử. Đối với templated resources, bạn sẽ cần cung cấp giá trị cho các tham số. Inspector sẽ hiển thị chính xác cấu trúc phản hồi mà client của bạn sẽ nhận được, bao gồm kiểu MIME và dữ liệu đã được serialize.

Resources mang lại một cách gọn gàng để cung cấp dữ liệu chỉ đọc từ MCP server, giúp client dễ dàng lấy thông tin mà không phải xử lý sự phức tạp của các tool call.
