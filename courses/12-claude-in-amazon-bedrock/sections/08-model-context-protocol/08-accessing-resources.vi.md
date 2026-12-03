# 8.8 — Truy cập resources

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276797
- **Bản tiếng Anh gốc:** [`08-accessing-resources.en.md`](./08-accessing-resources.en.md)

---

Resources trong MCP cho phép server của bạn cung cấp dữ liệu để đưa trực tiếp vào các prompt, thay vì phải dùng tool call mới truy cập được thông tin. Điều này tạo ra một cách hiệu quả hơn để cung cấp ngữ cảnh cho các mô hình AI như Claude.

## Hiểu về luồng xử lý Resource

Khi người dùng nhập nội dung như "What's in the @..." vào ứng dụng của bạn, hệ thống cần lấy danh sách các resource khả dụng để phục vụ tính năng tự động hoàn thành (autocomplete). MCP client sẽ gửi một ReadResourceRequest tới server, và server sẽ phản hồi bằng danh sách tên các tài liệu có thể tham chiếu.

## Triển khai chức năng đọc resource

Chức năng cốt lõi nằm trong phương thức `read_resource` của MCP client. Phương thức này nhận một tham số URI để xác định resource nào cần lấy từ server.

Đầu tiên, hãy thêm các lệnh import cần thiết để xử lý phân tích cú pháp JSON và kiểm tra tính hợp lệ của URL:

```
import json
from pydantic import AnyUrl
```

Phần triển khai chính sẽ gửi yêu cầu tới MCP server và xử lý phản hồi:

```
async def read_resource(self, uri: str) -> Any:
    result = await self.session().read_resource(AnyUrl(uri))
    resource = result.contents[0]
```

## Xử lý các loại nội dung khác nhau

Các resource có thể trả về nhiều loại nội dung khác nhau, vì vậy bạn cần kiểm tra MIME type để xử lý phản hồi cho phù hợp:

```
if isinstance(resource, types.TextResourceContents):
    if resource.mimeType == "application/json":
        return json.loads(resource.text)

return resource.text
```

Cách tiếp cận này đảm bảo các resource dạng JSON được phân tích đúng cách, trong khi các resource dạng văn bản thuần (plain text) được trả về nguyên trạng.

## Kiểm thử phần triển khai

Sau khi triển khai xong, bạn có thể kiểm thử tính năng resource bằng cách chạy ứng dụng CLI của mình. Khi bạn nhập "@" theo sau bởi tên một resource, hệ thống sẽ:

- Hiển thị các resource khả dụng trong danh sách tự động hoàn thành (autocomplete)

- Cho phép bạn chọn resource bằng các phím mũi tên và phím Space

- Đưa trực tiếp nội dung resource vào trong prompt gửi cho Claude

Điều này có nghĩa là Claude nhận được nội dung tài liệu ngay lập tức mà không cần thực hiện thêm tool call nào, giúp quá trình tương tác hiệu quả hơn nhiều.

## Những lợi ích chính

Resources mang lại một số lợi thế so với tools khi truy cập thông tin tĩnh:

- Nội dung được đưa trực tiếp vào prompt, giúp giảm độ trễ

- Không cần thực hiện thêm các lời gọi API trong suốt cuộc hội thoại

- Trải nghiệm người dùng tốt hơn với tính năng tự động hoàn thành (autocomplete)

- Phân tách rõ ràng hơn giữa dữ liệu tĩnh và các thao tác động

Resources hoạt động tốt nhất với những thông tin tương đối tĩnh mà bạn muốn các mô hình AI dễ dàng truy cập, chẳng hạn như tài liệu kỹ thuật, báo cáo hoặc tài liệu tham khảo.

---

## Phụ đề / Lời giảng Video

**[00:00]** Chúng ta đã định nghĩa hai resource riêng biệt bên trong MCP server của mình. Bây giờ, client của chúng ta cần có khả năng yêu cầu các resource này. Để làm được điều đó, chúng ta sẽ thêm một hàm duy nhất vào bên trong MCP client. Và hãy nhớ rằng, MCP client này sẽ chứa một số chức năng mà chúng ta đang lắp ghép để phần còn lại của ứng dụng sử dụng. Tôi cũng đã chuẩn bị sẵn phần mã đó rồi. Vì vậy, ở một nơi khác trong dự án này, một thành phần sẽ gọi tới hàm mà chúng ta sắp thêm vào MCP client. Để bắt đầu, tôi sẽ mở lại tệp MCP client. Tôi sẽ cuộn xuống và tìm hàm read_resource ngay tại đây. Mục tiêu của chúng ta bên trong hàm này là đọc một resource cụ thể bằng cách gửi yêu cầu tới MCP server, sau đó phân tích nội dung trả về dựa trên MIME type của nó, rồi trả về dữ liệu thu được.

**[00:49]** Bạn sẽ thấy một tham số truyền vào là URI. Đây chính là URI của resource mà chúng ta muốn lấy từ server. Để thực hiện yêu cầu và đảm bảo mọi kiểu dữ liệu được khai báo chuẩn xác, chúng ta sẽ thêm hai lệnh import ở ngay đầu tệp. Tôi sẽ thêm lệnh import cho mô-đun json và từ pydantic, tôi sẽ import AnyUrl. Sau đó, tôi quay xuống hàm read_resource. Tôi sẽ xóa dòng chú thích trong câu lệnh return. Tiếp theo, tôi sẽ lấy kết quả bằng cách gọi await self.session.read_resource.

**[01:27]** Và một lần nữa, bước này thực chất chỉ để khớp kiểu dữ liệu. Chúng ta sẽ truyền vào một AnyUrl với URI đầu vào. Sau đó, tôi sẽ lấy từ kết quả đó, tức là result.contents ở vị trí số 0. Tôi muốn làm rõ ngay tại đây lý do chúng ta thêm dòng này. Ngay lúc nãy bên trong inspector, chúng ta đã thấy phản hồi trả về. Về cơ bản, đó chính là biến result này. Result có một danh sách contents chứa các phần tử bên trong. Chúng ta thực sự chỉ quan tâm đến phần tử đầu tiên. Vì vậy, tôi muốn lấy dictionary đầu tiên đó và truy cập vào thuộc tính type cũng như MIME type.

**[02:06]** Tôi đặc biệt cần MIME type vì nó sẽ giúp tôi biết được loại dữ liệu nào được trả về. Nếu đó là JSON, tôi muốn đảm bảo mình phân tích phần văn bản dưới dạng JSON và trả về kết quả đó. Để tôi chỉ cho bạn cách chúng ta thực hiện điều này. Tôi sẽ thêm một câu lệnh kiểm tra if isinstance của resource với kiểu TextResourceContents. Và bên trong đó, nếu MIME type của resource bằng application/json. Đây chính là gợi ý được sử dụng. Nếu server báo cho chúng ta biết nó đang trả về dữ liệu JSON, chúng ta cần đảm bảo phân tích nội dung văn bản đó dưới dạng JSON.

**[02:45]** Vì vậy, trong trường hợp đó tôi sẽ trả về json.loads của resource.text. Còn nếu không, nếu chúng ta không rơi vào câu lệnh if đó để trả về sớm, tôi chỉ muốn trả về resource.text. Như vậy, trong kịch bản này, hàm sẽ trả về văn bản dưới dạng plain text thông thường mà không phân tích gì cả. Đây thực sự sẽ là trường hợp chúng ta nhận lại nội dung của một tài liệu đơn lẻ. Được rồi, về cơ bản là xong. Chúng ta đã hoàn thành hàm read_resource. Bây giờ, tôi muốn nhắc lại một lần nữa — tôi biết mình đã nói điều này vài lần rồi, nhưng tôi vẫn muốn nhắc lại vì tôi nghĩ có thể hơi khó hình dung: đoạn mã mà chúng ta đang viết bên trong MCP client được sử dụng từ nhiều nơi khác nhau trong codebase này.

**[03:25]** Vì vậy, ở một nơi khác trong codebase này, chúng ta sẽ gọi hàm vừa tạo để lấy danh sách tên tài liệu và sau đó lấy nội dung của một tài liệu để đưa vào prompt. Đến lúc này, về cơ bản mọi thứ đều sẽ hoạt động vì phần công việc còn lại đã được làm sẵn cho chúng ta rồi. Với suy nghĩ đó, hãy quay lại terminal và kiểm thử lại ứng dụng CLI để xem tính năng gắn thẻ (mention) này có hoạt động không. Được rồi, quay lại đây, tôi sẽ chạy lệnh uv run main.py. Và bây giờ tôi có thể nhập nội dung đại loại như "what's in the @". Và đây rồi, tôi thấy danh sách các resource của mình và có thể dùng phím mũi tên để cuộn qua.

**[04:02]** Khi đã chọn đến resource mình muốn, tôi chỉ cần nhấn phím Space và nó sẽ chèn resource đó vào. Ví dụ như "what's in the report.pdf" và giờ tôi có thể khẳng định với bạn rằng mọi thứ đang hoạt động đúng như mong đợi. Nói cách khác, nội dung của tài liệu này đang được gửi tới Claude ngay bên trong prompt. Vì vậy, nếu tôi gửi yêu cầu này đi, tôi sẽ nhận được phản hồi ngay lập tức cho biết bên trong tệp report.pdf có gì. Lần này, Claude không cần phải sử dụng tool nào để đọc nội dung tài liệu nữa. Được rồi, đó chính là resources. Một lần nữa, chúng ta sử dụng resources để cung cấp một lượng thông tin nhất định từ MCP server của mình.
