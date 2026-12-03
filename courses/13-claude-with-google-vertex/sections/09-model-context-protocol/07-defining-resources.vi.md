# 9.7 — Định nghĩa resources

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289248
- **Bản tiếng Anh gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)

---

Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Tìm hiểu về Resource

Hãy xem resource (tài nguyên) như các endpoint chỉ đọc có thể trả về bất kỳ loại dữ liệu nào — chuỗi, JSON, file nhị phân, v.v. Bạn thiết lập 'mime_type' để gợi ý cho client biết loại dữ liệu bạn đang trả về.

Resources hoạt động bằng cách định nghĩa một URI (tương tự URL) để client có thể gửi yêu cầu truy xuất. Khi client cần dữ liệu, nó sẽ gửi một ReadResourceRequest kèm theo URI cụ thể, và server của bạn sẽ phản hồi bằng một ReadResourceResult chứa dữ liệu đó.

## Hai loại Resource

Có hai loại resource chính mà bạn có thể tạo:

- Direct Resources (tài nguyên trực tiếp) - Có URI tĩnh và không chứa tham số nào (như "docs://documents")

- Templated Resources (tài nguyên theo mẫu) - Bao gồm các tham số trong URI; các tham số này sẽ được phân tích cú pháp và truyền vào hàm của bạn (như "docs://documents/{doc_id}")

Đối với templated resources, Python SDK sẽ tự động phân tích các tham số từ URI và truyền chúng dưới dạng keyword argument vào hàm của bạn. Tên tham số trong URI phải khớp chính xác với tên tham số của hàm.

## Tạo Resources

Dưới đây là cách triển khai cả hai loại resource này:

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

MCP Python SDK tự động tuần tự hóa (serialize) bất kỳ giá trị nào bạn trả về. Bạn không cần tự chuyển đổi dữ liệu sang chuỗi JSON — chỉ cần trả về các đối tượng Python và SDK sẽ lo phần chuyển đổi.

## Kiểm thử Resources của bạn

Bạn có thể kiểm thử resources bằng MCP Inspector. Khởi động server của bạn bằng lệnh:

`uv run mcp dev mcp_server.py`

Sau đó kết nối với inspector trên trình duyệt. Bạn sẽ thấy hai mục:

- Resources - Liệt kê các direct/static resource của bạn

- Resource Templates - Hiển thị các templated resource của bạn

Nhấp vào bất kỳ resource nào để kiểm thử. Đối với templated resources, bạn sẽ cần cung cấp giá trị cho các tham số. Công cụ inspector sẽ hiển thị chính xác cấu trúc phản hồi mà client của bạn nhận được, bao gồm MIME type và dữ liệu đã được serialize.

## Các trường hợp sử dụng thực tế

Resources rất lý tưởng để triển khai các tính năng như đề cập tài liệu (document mention) trong ứng dụng chat. Ví dụ, khi người dùng gõ "@" để nhắc tới một tài liệu, bạn có thể:

- Dùng một direct resource để lấy danh sách tất cả các tài liệu hiện có cho tính năng tự động gợi ý (autocomplete)

- Dùng một templated resource để lấy nội dung của một tài liệu cụ thể khi tài liệu đó được nhắc tới

Cách tiếp cận này cho phép bạn chủ động chèn trước nội dung tài liệu vào prompt mà không cần AI phải dùng tool để đi lấy thông tin.
