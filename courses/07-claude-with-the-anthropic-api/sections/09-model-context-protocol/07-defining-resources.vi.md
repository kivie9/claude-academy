# 9.7 — Định nghĩa resources

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287782
- **Bản tiếng Anh gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)

---

Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Tìm hiểu Resources qua một ví dụ

Giả sử bạn muốn xây dựng tính năng nhắc đến tài liệu (document mention), nơi người dùng có thể gõ `@document_name` để tham chiếu tới các tệp. Tính năng này cần hai thao tác:

- Lấy danh sách tất cả các tài liệu hiện có (để phục vụ tự động gợi ý)

- Lấy nội dung của một tài liệu cụ thể (khi được nhắc đến)

Khi người dùng gõ `@`, bạn cần hiển thị danh sách các tài liệu hiện có. Khi họ gửi tin nhắn có đề cập (mention) một tài liệu, bạn sẽ tự động chèn nội dung của tài liệu đó vào prompt gửi cho Claude.

## Cách Resources hoạt động

Resources hoạt động theo mô hình request-response (yêu cầu - phản hồi). Client của bạn gửi một `ReadResourceRequest` kèm theo URI, và MCP server sẽ phản hồi lại bằng dữ liệu tương ứng. URI đóng vai trò như địa chỉ của resource mà bạn muốn truy cập.

## Các loại Resources

Có hai loại resources:

- Direct Resources (Resource trực tiếp): Các URI tĩnh không thay đổi, chẳng hạn như `docs://documents`

- Templated Resources (Resource theo mẫu): Các URI có chứa tham số, chẳng hạn như `docs://documents/{doc_id}`

Đối với templated resources, Python SDK sẽ tự động phân tích (parse) các tham số từ URI và truyền chúng dưới dạng keyword argument vào hàm của bạn.

## Triển khai Resources

Resources được định nghĩa bằng decorator `@mcp.resource()`. Dưới đây là cách tạo cả hai loại:

### Direct Resource (Liệt kê tài liệu)

```
@mcp.resource(
    "docs://documents",
    mime_type="application/json"
)
def list_docs() -> list[str]:
    return list(docs.keys())
```

### Templated Resource (Lấy nội dung tài liệu)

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

## MIME Types

Resources có thể trả về bất kỳ kiểu dữ liệu nào — chuỗi (string), JSON, nhị phân (binary), v.v. Tham số `mime_type` cung cấp gợi ý cho client biết loại dữ liệu bạn đang trả về:

- `application/json` - Dữ liệu JSON có cấu trúc

- `text/plain` - Nội dung văn bản thuần (plain text)

- Bất kỳ MIME type hợp lệ nào khác cho các định dạng dữ liệu khác nhau

MCP Python SDK tự động tuần tự hóa (serialize) các giá trị trả về của bạn. Bạn không cần phải chuyển đổi thủ công sang chuỗi JSON.

## Kiểm thử Resources

Bạn có thể kiểm thử các resource của mình bằng MCP Inspector. Chạy server của bạn với lệnh:

```
uv run mcp dev mcp_server.py
```

Sau đó kết nối tới Inspector trên trình duyệt. Bạn sẽ thấy:

- Resources: Liệt kê các direct/static resource của bạn

- Resource Templates: Hiển thị các templated resource có nhận tham số

Nhấp vào bất kỳ resource nào để kiểm thử và xem chính xác cấu trúc phản hồi mà client của bạn sẽ nhận được.

## Điểm chính cần nhớ

- Resources cung cấp dữ liệu, còn tools thực hiện hành động

- Dùng direct resources cho dữ liệu tĩnh, và templated resources cho các truy vấn có tham số

- MIME types giúp client hiểu định dạng của dữ liệu phản hồi

- SDK tự động xử lý việc tuần tự hóa (serialization)

- Tên tham số trong templated URI sẽ trở thành tham số của hàm

Resources mang lại một cách thức gọn gàng để cung cấp dữ liệu cho các MCP client, hỗ trợ các tính năng như đề cập (mention) tài liệu, duyệt file, hoặc bất kỳ kịch bản nào cần lấy thông tin từ server của bạn.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ chuyển sang tính năng chính tiếp theo bên trong MCP server, đó là Resources. Để giúp bạn hiểu rõ về resources, chúng ta sẽ triển khai thêm một tính năng mới trong dự án của mình. Đây là những gì chúng ta sẽ thêm vào: tôi muốn cho phép người dùng đề cập (mention) một tài liệu bằng cách gõ ký tự `@` rồi đến tên của tài liệu đó. Bất cứ khi nào họ làm vậy, tôi muốn tự động lấy nội dung của tài liệu đó và chèn vào prompt mà chúng ta gửi cho Claude. Như vậy, tính năng này gồm hai phần chính. Bất cứ khi nào người dùng gõ ký tự `@` trong tin nhắn, chúng ta sẽ tự động hiển thị danh sách tất cả các tài liệu mà họ có thể đề cập trong một cửa sổ gợi ý tự động (autocomplete). Sau đó, khi người dùng gửi tin nhắn có chứa đề cập đó, chúng ta sẽ tự động lấy nội dung của tài liệu và chèn vào prompt gửi cho Claude.

**[00:45]** Ví dụ, nếu người dùng nhập một câu như "nội dung trong file `@report.pdf` là gì", tôi muốn ghép thành một prompt như thế này rồi gửi cho Claude: trong đó có câu truy vấn từ người dùng, đồng thời chúng ta cũng cho Claude biết rằng người dùng có thể đã tham chiếu đến một tài liệu nào đó, và đây là nội dung của tài liệu đó. Ý tưởng ở đây là chúng ta sẽ không cần phải dựa vào việc Claude tự đi gọi một tool nào đó để tìm hiểu xem bên trong file `report.pdf` có gì. Thay vào đó, người dùng chỉ cần chủ động đề cập đến file, và chúng ta sẽ tự động chèn sẵn ngữ cảnh (context) vào từ trước. Một điểm tôi muốn làm rõ ở đây là thực chất chúng ta đang nói đến hai tính năng riêng biệt. Tính năng đầu tiên là bất cứ khi nào người dùng gõ ký tự `@`, chúng ta cần MCP server trả về cho chúng ta danh sách tất cả các tài liệu mà người dùng có thể đề cập.

**[01:31]** Và khía cạnh thứ hai là bất cứ khi nào người dùng gửi một tin nhắn có chứa đề cập (mention), chúng ta cần MCP server trả về nội dung của một tài liệu cụ thể. Để lấy những thông tin này từ MCP server, chúng ta sẽ sử dụng resources. Resources cho phép MCP server cung cấp một lượng dữ liệu nhất định ra bên ngoài cho client. Thông thường, chúng ta định nghĩa một resource cho mỗi thao tác đọc riêng biệt. Vậy trong ví dụ của chúng ta, chúng ta cần lấy danh sách tài liệu và đọc nội dung của một tài liệu đơn lẻ. Do đó, có lẽ chúng ta sẽ tạo hai resource riêng biệt: một resource chịu trách nhiệm chỉ trả về danh sách tên các tài liệu để đưa vào cửa sổ autocomplete, và một resource khác để cung cấp nội dung của một tài liệu dựa trên document ID của nó. Khi định nghĩa các resource này, chúng sẽ được truy cập thông qua MCP client của chúng ta. Như vậy toàn bộ luồng hoạt động mà chúng ta sẽ xây dựng là: khi người dùng gõ một câu như "nội dung trong `@`..." rồi chuẩn bị nhập tiếp, ngay khi họ vừa gõ ký tự `@`, chúng ta cần hiển thị danh sách tên

**[02:34]** các tài liệu để đưa vào phần autocomplete. Lúc này code của chúng ta sẽ gọi đến MCP client, và MCP client sẽ gửi một `ReadResourceRequest` đến MCP server. Bên trong yêu cầu đọc resource đó, chúng ta sẽ đính kèm một thứ gọi là URI — về cơ bản đây là địa chỉ của resource mà chúng ta muốn đọc. URI này được định nghĩa ngay từ khi chúng ta tạo resource ban đầu, chính là phần này ở đây. Khi chúng ta gửi `ReadResourceRequest` đi, MCP server sẽ đối chiếu đúng URI được truyền vào, rồi chạy hàm mà chúng ta đã viết ở đó, lấy kết quả và gửi trả lại cho chúng ta trong một thông điệp kết quả đọc resource. Sau đó, chúng ta có thể lấy dữ liệu bên trong đó để hiển thị trong autocomplete hoặc làm bất cứ việc gì khác cần thiết. Có hai loại resource khác nhau là direct (trực tiếp) và templated (theo mẫu). Đôi khi bạn cũng sẽ thấy direct resources được gọi là static resources (resource tĩnh). Một direct resource chỉ có một URI tĩnh, tức là nó luôn giữ nguyên một giá trị cố định, chẳng hạn như `docs://documents`.

**[03:38]** Một templated resource sẽ có một hoặc nhiều tham số bên trong URI của nó. Ví dụ, chúng ta có thể có `documents/` và tiếp theo là một dạng wildcard ở đây để có thể truyền vào bất kỳ document ID nào mình muốn. Và mỗi khi chúng ta yêu cầu resource này, document ID nằm trong URI đó sẽ được Python MCP SDK tự động phân tích (parse) và truyền vào hàm của chúng ta dưới dạng keyword argument. Keyword argument này sẽ có tên giống hệt chuỗi mà bạn đặt ở vị trí đó — vì vậy Doc ID ở đây sẽ tương ứng với Doc ID ở trong hàm. Như bạn có thể đoán, chúng ta sẽ sử dụng templated resources bất cứ khi nào muốn cho phép sự lựa chọn, đa dạng hoặc tùy biến linh hoạt hơn đối với những gì người dùng yêu cầu từ MCP server. Việc triển khai resources khá đơn giản, vậy nên hãy quay lại trình soạn thảo code và bắt đầu thêm một số resource vào server của chúng ta ngay nhé.

**[04:27]** Được rồi, quay lại trình soạn thảo code của mình, tôi sẽ mở file `MCP server.py`. Sau đó tôi cuộn xuống một chút và thấy các dòng chú thích ghi phần việc viết một resource trả về tất cả document ID, và viết một resource trả về nội dung của một tài liệu cụ thể. Ở phần đầu tiên này, tôi có ghi chú thích là document IDs. Hãy nhớ rằng với ứng dụng của chúng ta, các document ID thực chất chính là tên của tài liệu. Vậy nên ở đây chúng ta chỉ đơn giản là trả về các ID này; chúng sẽ đóng vai trò làm tên tài liệu luôn. Điều đó có nghĩa là chúng ta có thể đưa trực tiếp chúng vào thành phần autocomplete. Được rồi, để tạo resource, tôi sẽ xóa dòng TODO đó đi, rồi thêm vào `@mcp.resource()`. Đối số đầu tiên sẽ là URI dùng để truy cập resource này — một lần nữa, nó khá giống với một route handler.

**[05:12]** Vì vậy, tôi sẽ dùng docs://documents, đồng thời thêm vào một MIME type là application/json. Một resource có thể trả về bất kỳ loại dữ liệu nào: có thể là văn bản thuần (plain text), JSON, dữ liệu nhị phân, hay bất cứ thứ gì. Nhiệm vụ của chúng ta là gợi ý cho client biết loại dữ liệu mà chúng ta đang trả về. Để làm được điều đó, chúng ta sẽ định nghĩa MIME type này. MIME type application/json là một gợi ý cho client — bên mà sau này sẽ yêu cầu chính resource này — rằng chúng ta sẽ gửi lại một chuỗi chứa dữ liệu JSON có cấu trúc. Và phía client sẽ cần phải deserialize dữ liệu đó, hay nói cách khác là chuyển nó thành một cấu trúc dữ liệu có thể sử dụng được. Ngay bên dưới decorator đó, tôi sẽ viết hàm list docs với giá trị trả về là một danh sách các chuỗi. Sau đó ở bên trong hàm, tôi sẽ trả về list của docs keys — tức là lấy toàn bộ các key ra khỏi dictionary đó, chuyển thành một list rồi trả về. Bây giờ, bạn sẽ nhận thấy rằng chúng ta không trực tiếp trả về một chuỗi JSON riêng biệt ở đây.

**[06:15]** Nói cách khác, chúng ta thực sự không trả về một chuỗi. MCP Python SDK sẽ tự động lấy bất cứ thứ gì chúng ta trả về và chuyển nó thành chuỗi giúp chúng ta. Được rồi, hãy xử lý resource thứ hai của chúng ta. Tôi sẽ xóa phần comment đó đi và thay thế bằng MCP resource docs://documents. Lần này, tôi muốn tạo một templated resource (resource dạng mẫu) vì tôi sẽ đặt một ký tự đại diện (wildcard) ngay tại đây. Và về MIME type lần này, để đa dạng hơn một chút, tôi sẽ trả về plain text vì dữ liệu sẽ chỉ là nội dung của tài liệu chứ không bọc trong bất kỳ cấu trúc nào cả. Cũng lưu ý thêm để bạn nắm rõ: trong một ứng dụng thực tế, với một tác vụ như đọc tài liệu, có lẽ tôi sẽ trả về toàn bộ bản ghi tài liệu — tức là một dạng dictionary chứa ID, nội dung, tên tác giả, ID tác giả và những thông tin tương tự. Nhưng chỉ để làm ví dụ minh họa, tôi sẽ chỉ trả về phần văn bản của tài liệu nhằm cho bạn thấy cách chúng ta thường trả về plain text. Vì vậy trong trường hợp này, MIME type của tôi sẽ là text/plain, và sau đó tôi sẽ tạo hàm fetch doc.

**[07:22]** Hàm sẽ nhận vào doc ID có kiểu chuỗi và trả về một chuỗi. Một lần nữa, bất kỳ tên tham số nào bạn đặt ở vị trí đó đều sẽ xuất hiện dưới dạng keyword argument (tham số từ khóa) bên trong hàm của bạn. Nếu chúng ta thêm một vài tham số bổ sung vào đây, chẳng hạn như doc type hoặc thứ gì đó tương tự, thì nó cũng sẽ xuất hiện dưới dạng một keyword argument bổ sung y như vậy. Tiếp theo ở bên trong hàm, trước tiên tôi sẽ đảm bảo rằng ID mà người dùng đang yêu cầu thực sự tồn tại. Do đó, nếu doc ID không có trong docs, tôi sẽ raise một ValueError kèm theo một f-string báo rằng không tìm thấy tài liệu với ID đó. Và nếu vượt qua được bước kiểm tra đó, tôi sẽ trả về docs với key là doc ID. Vậy là xong. Bây giờ hãy thử kiểm tra phần này trong MCP Inspector một lần nữa. Hãy nhớ rằng tại terminal, chúng ta có thể chạy lệnh uv run mcp dev MCPServer.py.

**[08:20]** Lệnh đó sẽ khởi chạy một web server tại cổng 6277 — à nhầm, 6274 mới là cổng mặc định. Tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Rồi, giờ tôi sẽ nhấn Connect, sau đó tìm đến mục Resources, và tôi sẽ có thể liệt kê tất cả các resource khác nhau đang khả dụng. Khi tôi liệt kê các resource, danh sách này sẽ chỉ bao gồm các resource tĩnh (static) hoặc trực tiếp (direct). Vì vậy tôi sẽ chỉ thấy docs/documents. Sau đó, tôi có thể liệt kê riêng tất cả các resource template khác nhau, và sẽ thấy mình có một resource template là FetchDoc. Trước tiên tôi có thể thử chạy /documents ngay tại đây để xem chúng ta nhận lại được gì. Đây chính là thông điệp thực tế, là cấu trúc chính xác được trả về từ MCP server của chúng ta. Bạn sẽ thấy nó có một thuộc tính text, và bên trong đó là toàn bộ dữ liệu mà chúng ta trả về đã được serialize thành một chuỗi JSON. Do đó một lần nữa, phía ứng dụng CLI của chúng ta sẽ phải lấy đoạn text này và deserialize nó từ chuỗi JSON thành một danh sách các chuỗi có thể sử dụng được. Tiếp theo, chúng ta cũng có thể kiểm thử fetch doc. Tôi sẽ nhấp vào đó.

**[09:22]** Tôi cần nhập một doc ID, nên tôi sẽ điền vào — tôi muốn đọc file report.pdf. Rồi tôi sẽ đọc resource này, và giờ tôi sẽ thấy nội dung của tài liệu cụ thể đó. Bạn cũng sẽ nhận thấy ở lần này, tôi lại nhận được MIME type là text/plain. Đó là gợi ý cho tôi biết đây là văn bản thuần, và tôi không nên cố gắng deserialize nó từ JSON theo bất kỳ cách nào.
