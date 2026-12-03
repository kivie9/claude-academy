# 9.8 — Truy cập resources

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289247
- **Bản tiếng Anh gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)

---

Resources trong MCP cho phép server của bạn cung cấp dữ liệu để đưa trực tiếp vào các prompt, thay vì phải dùng tool call mới truy cập được thông tin. Điều này tạo ra một cách hiệu quả hơn để cung cấp ngữ cảnh cho các mô hình AI như Claude.

## Hiểu về luồng xử lý Resource

Khi người dùng muốn truy cập nội dung của một resource, luồng xử lý sẽ diễn ra như sau:

- Người dùng yêu cầu thông tin về một resource (chẳng hạn như "@report.pdf")

- Code của bạn cần danh sách tên tài liệu để phục vụ tính năng tự động gợi ý (autocomplete)

- MCP Client gửi một ReadResourceRequest đến MCP Server

- Server phản hồi bằng một ReadResourceResult chứa dữ liệu của resource đó

- Sau đó, code của bạn có thể đưa trực tiếp dữ liệu này vào prompt

## Triển khai chức năng đọc resource

Để đọc resource từ MCP client của bạn, bạn cần triển khai hàm `read_resource`. Trước tiên, hãy thêm các lệnh import cần thiết:

```
import json
from pydantic import AnyUrl
```

Hàm cốt lõi sẽ gửi yêu cầu tới MCP session của bạn và xử lý phản hồi trả về:

```
async def read_resource(self, uri: str) -> Any:
result = await self.session().read_resource(AnyUrl(uri))
resource = result.contents[0]
```

## Xử lý các loại resource khác nhau

Các resource có thể trả về nhiều loại nội dung khác nhau, vì vậy bạn cần kiểm tra loại MIME và phân tích cú pháp (parse) cho phù hợp:

```
if isinstance(resource, types.TextResourceContents):
if resource.mimeType == "application/json":
return json.loads(resource.text)

return resource.text
```

Cách tiếp cận này xử lý hai kịch bản chính:

- Các resource dạng JSON cần được parse

- Các resource dạng văn bản thuần (plain text) có thể trả về nguyên trạng

## Kiểm thử truy cập resource

Bạn có thể kiểm tra xem phần triển khai resource đã hoạt động hay chưa bằng cách chạy thử ngay trong ứng dụng của mình. Khi gõ "@" theo sau là tên một resource, bạn sẽ thấy danh sách gợi ý các resource khả dụng. Khi chọn một mục, nội dung của nó sẽ được đưa trực tiếp vào prompt của bạn.

Ưu điểm lớn nhất của cách tiếp cận này là tính hiệu quả — Claude nhận được nội dung tài liệu ngay lập tức mà không cần thực hiện thêm các tool call để truy cập thông tin.

## Sử dụng Resource so với Tool

Resource đặc biệt hữu ích khi:

- Bạn có nội dung tĩnh hoặc bán tĩnh thường xuyên được tham chiếu

- Bạn muốn giảm số lượng lời gọi API

- Nội dung cần có sẵn ngay lập tức trong ngữ cảnh của prompt

Điều này khác với tool, vốn phù hợp hơn cho các tác vụ động hoặc khi bạn cần AI tự quyết định có truy cập thông tin nhất định nào đó hay không dựa trên ngữ cảnh cuộc hội thoại.
