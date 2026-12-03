# 3.3 — Truy cập resources

- **Khóa học:** Giới thiệu về Model Context Protocol · **Chương 3:** Kết nối với MCP client
- **Link bài học gốc:** https://anthropic.skilljar.com/introduction-to-model-context-protocol/296695
- **Bản tiếng Anh gốc:** [`03-accessing-resources.en.md`](./03-accessing-resources.en.md)

---

Resources (tài nguyên) trong MCP cho phép server cung cấp thông tin để đưa trực tiếp vào prompt, thay vì phải thực hiện các tool call để truy xuất dữ liệu. Cách này giúp truyền ngữ cảnh cho các mô hình AI hiệu quả hơn.

Sơ đồ trên minh họa cách resources hoạt động: khi người dùng nhập nội dung như "What's in the @...", mã nguồn của chúng ta nhận diện đây là một yêu cầu truy cập resource, gửi ReadResourceRequest tới MCP server và nhận về ReadResourceResult kèm nội dung thực tế.

## Triển khai chức năng đọc resource

Để hỗ trợ truy cập resource trong MCP client, bạn cần triển khai hàm `read_resource`. Trước tiên, hãy thêm các lệnh import cần thiết:

```
import json
from pydantic import AnyUrl
```

Hàm cốt lõi này gửi yêu cầu tới MCP server và xử lý phản hồi dựa trên MIME type của nội dung:

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]

    if isinstance(resource, types.TextResourceContents):
        if resource.mimeType == "application/json":
            return json.loads(resource.text)

    return resource.text
```

## Tìm hiểu cấu trúc phản hồi

Khi bạn yêu cầu một resource, server sẽ trả về kết quả gồm danh sách `contents`. Chúng ta truy cập phần tử đầu tiên vì thông thường chỉ cần lấy một resource tại một thời điểm. Phản hồi bao gồm:

- Nội dung thực tế (văn bản hoặc dữ liệu)

- MIME type cho biết cách phân tích cú pháp (parse) nội dung

- Các metadata khác về resource

## Xử lý các loại nội dung

Hàm sẽ kiểm tra MIME type để xác định cách xử lý nội dung:

- Nếu là `application/json`, phân tích văn bản dưới dạng JSON và trả về đối tượng đã parse

- Ngược lại, trả về nội dung văn bản thô

Cách tiếp cận này xử lý mượt mà cả dữ liệu có cấu trúc (như JSON) lẫn tài liệu văn bản thuần (plain text).

## Kiểm thử truy cập resource

Sau khi triển khai xong, bạn có thể kiểm thử tính năng resource qua ứng dụng CLI của mình. Khi bạn nhập "@" theo sau là tên resource, hệ thống sẽ:

- Hiển thị các resource khả dụng trong danh sách tự động hoàn thành (autocomplete)

- Cho phép bạn chọn một resource bằng các phím mũi tên và phím cách (space)

- Đưa trực tiếp nội dung resource vào trong prompt của bạn

- Gửi toàn bộ dữ liệu tới mô hình AI mà không cần thêm bất kỳ tool call nào

Điều này mang lại trải nghiệm người dùng mượt mà hơn nhiều so với việc để mô hình AI phải thực hiện các tool call riêng lẻ để truy cập nội dung tài liệu. Nội dung resource trở thành một phần của ngữ cảnh ban đầu, giúp mô hình phản hồi ngay lập tức về dữ liệu đó.
