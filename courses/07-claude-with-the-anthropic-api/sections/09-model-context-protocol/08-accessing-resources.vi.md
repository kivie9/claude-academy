# 9.8 — Truy cập resources

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287783
- **Bản tiếng Anh gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)

---

Resources trong MCP cho phép server của bạn cung cấp dữ liệu để đưa trực tiếp vào các prompt, thay vì phải dùng tool call mới truy cập được thông tin. Điều này tạo ra một cách hiệu quả hơn để cung cấp ngữ cảnh cho các mô hình AI như Claude.

## Tìm hiểu về yêu cầu Resource

Sau khi đã định nghĩa các resource trên MCP server, client của bạn cần có cách để yêu cầu và sử dụng chúng. Client đóng vai trò cầu nối giữa ứng dụng của bạn và MCP server, tự động xử lý việc giao tiếp và phân tích cú pháp (parse) dữ liệu.

Luồng hoạt động rất đơn giản: khi người dùng muốn tham chiếu đến một tài liệu (chẳng hạn bằng cách gõ "@report.pdf"), ứng dụng của bạn sẽ dùng MCP client để lấy resource đó từ server và đưa trực tiếp nội dung của nó vào prompt gửi cho Claude.

## Triển khai chức năng đọc resource

Chức năng cốt lõi này đòi hỏi phải có một hàm `read_resource` trong MCP client của bạn. Hàm này nhận một tham số URI để xác định resource cần lấy:

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]
```

Phản hồi từ MCP server chứa một danh sách `contents`. Thông thường bạn chỉ cần phần tử đầu tiên, nơi chứa dữ liệu thực tế của resource cùng với metadata như kiểu MIME (MIME type).

## Xử lý các loại nội dung khác nhau

Các resource có thể trả về nhiều loại nội dung khác nhau, vì vậy client của bạn cần phân tích dữ liệu (parse) một cách phù hợp. Kiểu MIME sẽ cho bạn biết cách xử lý dữ liệu:

```
if isinstance(resource, types.TextResourceContents):
    if resource.mimeType == "application/json":
        return json.loads(resource.text)

    return resource.text
```

Cách tiếp cận này đảm bảo các resource dạng JSON được parse đúng cách thành đối tượng Python, trong khi các resource văn bản thuần (plain text) được trả về dưới dạng chuỗi. Kiểu MIME đóng vai trò gợi ý giúp bạn xác định đúng chiến lược xử lý.

## Các import cần thiết

Để đoạn mã này hoạt động đúng, bạn sẽ cần thêm các lệnh import sau vào MCP client:

```
import json
from pydantic import AnyUrl
```

Module `json` đảm nhận việc parse phản hồi JSON, còn `AnyUrl` đảm bảo việc xử lý kiểu dữ liệu chính xác cho tham số URI.

## Kiểm thử truy cập resource

Sau khi triển khai xong, bạn có thể kiểm thử chức năng này thông qua ứng dụng CLI của mình. Khi bạn nhập một câu như "What's in the @report.pdf document?", hệ thống sẽ:

- Hiển thị các resource khả dụng trong danh sách tự động hoàn thành (autocomplete)

- Cho phép bạn chọn một resource

- Tự động lấy nội dung của resource

- Đưa nội dung đó vào trong prompt gửi cho Claude

Lợi ích cốt lõi là Claude nhận được nội dung tài liệu trực tiếp trong prompt, loại bỏ nhu cầu phải dùng tool call để truy cập thông tin. Nhờ vậy, các tương tác trở nên nhanh chóng và hiệu quả hơn.

## Tích hợp với ứng dụng của bạn

Hãy nhớ rằng đoạn code MCP client bạn viết sẽ được các phần khác trong ứng dụng sử dụng. Hàm `read_resource` trở thành một thành phần nền tảng để các module khác gọi tới nhằm lấy nội dung tài liệu, liệt kê các resource hiện có, hoặc tích hợp dữ liệu resource vào prompt.

Sự tách biệt trách nhiệm (separation of concerns) này giúp code của bạn luôn gọn gàng: MCP client xử lý việc giao tiếp với server, còn phần logic ứng dụng tập trung vào cách sử dụng dữ liệu đó một cách hiệu quả.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã định nghĩa xong hai resource riêng biệt bên trong MCP server của mình. Vậy nên bây giờ client cần có khả năng yêu cầu các resource này. Để làm điều đó, chúng ta sẽ thêm một hàm duy nhất vào bên trong MCP client. Và hãy nhớ rằng, MCP client này sẽ chứa một số chức năng mà chúng ta đang lắp ghép để các phần còn lại của ứng dụng sử dụng. Tôi cũng đã chuẩn bị sẵn phần code đó rồi. Vì vậy, ở một nơi khác trong dự án này, sẽ có chỗ gọi tới hàm mà chúng ta sắp thêm vào MCP client. Để bắt đầu, tôi sẽ mở lại file MCP client, cuộn xuống và tìm hàm `read_resource` ngay tại đây. Mục tiêu của chúng ta bên trong hàm này là đọc một resource cụ thể bằng cách gửi yêu cầu tới MCP server, sau đó parse phần nội dung trả về tùy theo kiểu MIME của nó rồi trả về dữ liệu thu được. Bạn sẽ thấy hàm nhận một tham số là URI — đây chính là URI của resource mà chúng ta muốn lấy từ server.

**[00:57]** Để gửi yêu cầu và đảm bảo mọi kiểu dữ liệu đều khớp chuẩn, chúng ta sẽ thêm hai lệnh import ở ngay đầu file. Tôi sẽ thêm lệnh import module `json`, và từ Pydantic, tôi sẽ import `AnyUrl`. Sau đó tôi quay xuống hàm `read_resource`. Tôi sẽ xóa dòng comment ở câu lệnh return đi, rồi lấy kết quả từ việc gọi `await self.session.read_resource`, và một lần nữa — bước này chủ yếu để khớp kiểu dữ liệu — chúng ta sẽ truyền vào `AnyUrl` bọc lấy URI đầu vào. Tiếp theo, tôi sẽ lấy phần tử tại vị trí 0 từ `result.contents`. Tôi muốn làm rõ chỗ này lý do vì sao chúng ta thêm đoạn đó vào: lúc nãy trong Inspector, chúng ta đã thấy phản hồi trả về trông như thế nào. Về cơ bản, đó chính là biến `result` này. `result` có một danh sách `contents`, bên trong chứa danh sách các phần tử, và chúng ta thực sự chỉ quan tâm đến

**[01:59]** phần tử đầu tiên. Vì vậy tôi muốn lấy dictionary đầu tiên đó, rồi truy cập vào thuộc tính type và kiểu MIME. Tôi cần cụ thể kiểu MIME vì nó giúp tôi hiểu loại dữ liệu mà chúng ta nhận về là gì. Nếu đó là JSON, tôi cần đảm bảo mình parse đoạn text dưới dạng JSON và trả về kết quả đó. Để tôi chỉ cho bạn cách chúng ta làm việc này. Tôi sẽ thêm vào: `if isinstance(resource.contents[0], ResourceTypeText) and resource.mime_type == "application/json":` — đây chính là dấu hiệu nhận biết của chúng ta. Nếu server báo rằng nó đang trả về JSON, chúng ta cần đảm bảo parse nội dung text đó thành JSON. Vì thế trong trường hợp đó tôi sẽ trả về `json.loads(resource.text)`.

**[02:46]** Còn ngược lại, nếu không rơi vào câu lệnh `if` đó để return sớm, tôi chỉ cần trả về `resource.text`. Trong tình huống này, chúng ta sẽ trả về văn bản dưới dạng plain text thuần túy mà không parse gì cả. Đây chính là trường hợp chúng ta nhận về nội dung của một tài liệu đơn lẻ. Được rồi, về cơ bản thế là xong, chúng ta đã hoàn thiện hàm `read_resource`. Một lần nữa, tôi muốn nhắc lại — biết là tôi đã nói điều này vài lần rồi, nhưng tôi vẫn muốn nhắc lại vì sợ chỗ này hơi khó hình dung: đoạn code chúng ta đang viết bên trong MCP client được sử dụng từ nhiều nơi khác nhau trong codebase này. Ở đâu đó trong codebase, chúng ta sẽ gọi hàm vừa tạo để lấy danh sách tên tài liệu, rồi sau đó lấy nội dung của một tài liệu để đưa vào prompt. Đến bước này, về cơ bản mọi thứ đã phải chạy được vì toàn bộ phần việc còn lại đã được làm sẵn cho chúng ta. Với suy nghĩ đó, hãy quay lại terminal và kiểm thử lại ứng dụng CLI xem tính năng mention này có hoạt động không. Ok, quay lại đây, tôi sẽ chạy lệnh `uvicorn main:app --reload` và bây giờ tôi có thể gõ thử một câu

**[03:53]** như kiểu "what's in the @" và đó, bạn thấy danh sách resource của tôi hiện ra và tôi có thể dùng phím mũi tên để cuộn qua lại. Khi đến đúng resource mình muốn, tôi chỉ cần nhấn phím Space để chèn resource đó vào. Vậy là thành "what's in the report.pdf document?". Và giờ đây, tôi có thể khẳng định với bạn rằng mọi thứ đang hoạt động đúng như kỳ vọng. Nói cách khác, nội dung của tài liệu này đang được gửi kèm cho Claude ngay bên trong prompt. Nếu tôi gửi đi, tôi sẽ thấy phản hồi ngay lập tức và Claude sẽ cho tôi biết bên trong file `report.pdf` có gì. Lần này, Claude không cần phải sử dụng bất kỳ tool nào để đọc nội dung tài liệu nữa. Được rồi, đó chính là toàn bộ về resources.

**[04:33]** Một lần nữa, chúng ta tận dụng resources để cung cấp một lượng thông tin nhất định từ MCP server ra bên ngoài.
