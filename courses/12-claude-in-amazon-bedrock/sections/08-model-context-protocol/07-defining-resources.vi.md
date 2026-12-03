# 8.7 — Định nghĩa resources

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276799
- **Bản tiếng Anh gốc:** [`07-defining-resources.en.md`](./07-defining-resources.en.md)

---

Resources (tài nguyên) trong MCP server cho phép bạn cung cấp dữ liệu cho client, tương tự như các handler xử lý request GET trong một HTTP server thông thường. Chúng rất phù hợp cho những tình huống bạn cần lấy thông tin thay vì thực hiện hành động.

## Tìm hiểu về Resource

Hãy xem resource (tài nguyên) như các endpoint chỉ đọc có thể trả về bất kỳ loại dữ liệu nào — chuỗi, JSON, file nhị phân, v.v. Bạn thiết lập 'mime_type' để gợi ý cho client biết loại dữ liệu bạn đang trả về.

Resource hoạt động bằng cách cung cấp dữ liệu thông qua URI (về cơ bản là các địa chỉ). Khi client cần dữ liệu, nó sẽ gửi một ReadResourceRequest kèm theo URI cụ thể, và server của bạn sẽ phản hồi lại thông tin được yêu cầu.

## Hai loại Resource

Có hai loại resource chính mà bạn có thể tạo:

- Direct Resource - Có URI tĩnh, không chứa tham số nào (như `docs://documents`)

- Templated Resource - Có chứa tham số trong URI (như `docs://documents/{doc_id}`)

Đối với templated resource, Python SDK sẽ tự động phân tích (parse) các tham số từ URI và truyền chúng dưới dạng keyword argument vào hàm của bạn. Tên tham số trong URI sẽ trở thành tên đối số trong hàm của bạn.

## Triển khai Resources

Việc tạo resource rất đơn giản bằng cách sử dụng decorator `@mcp.resource()`. Dưới đây là cách triển khai cả hai loại:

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

MCP Python SDK sẽ tự động tuần tự hóa (serialize) bất kỳ dữ liệu nào bạn trả về. Bạn không cần chuyển đổi thủ công dữ liệu sang chuỗi JSON — chỉ cần trả về cấu trúc dữ liệu Python phù hợp.

## Kiểm thử Resources của bạn

Bạn có thể kiểm thử các resource bằng công cụ MCP Inspector. Khởi chạy server với lệnh `uv run mcp dev mcp_server.py` rồi truy cập vào giao diện web.

Inspector tách riêng direct resource và templated resource. Direct resource xuất hiện ở mục chính "Resources", còn templated resource hiển thị trong mục "Resource Templates". Bạn có thể nhấp vào bất kỳ resource nào để kiểm thử và xem chính xác cấu trúc phản hồi mà server của bạn trả về.

## Các trường hợp sử dụng thực tế

Resource rất phù hợp để:

- Cung cấp dữ liệu gợi ý tự động (autocomplete, như danh sách tài liệu)

- Lấy nội dung file hoặc bản ghi cơ sở dữ liệu

- Cung cấp dữ liệu cấu hình

- Phục vụ bất kỳ thông tin chỉ đọc nào mà client của bạn cần

Ưu điểm cốt lõi là resource cho phép client chủ động lấy dữ liệu mà không cần phụ thuộc vào tool hay các tương tác phức tạp. Điều này khiến chúng trở nên lý tưởng cho những tính năng như nhắc đến tài liệu (document mention), nơi bạn muốn tự động chèn nội dung vào prompt dựa trên tham chiếu của người dùng.

---

## Phụ đề / Lời giảng Video

**[00:00]** Trong video này, chúng ta sẽ chuyển sang tính năng quan trọng tiếp theo bên trong MCP server, đó là resource. Để giúp bạn hiểu rõ về resource, chúng ta sẽ triển khai thêm một tính năng nữa trong dự án của mình. Cụ thể, chúng ta sẽ thêm tính năng cho phép người dùng nhắc đến một tài liệu bằng cách gõ ký tự @ rồi theo sau là tên tài liệu. Bất cứ khi nào họ làm vậy, hệ thống sẽ tự động lấy nội dung của tài liệu đó và chèn vào prompt mà chúng ta gửi tới Claude. Như vậy, tính năng này sẽ gồm hai phần. Mỗi khi người dùng gõ ký tự @ trong tin nhắn, chúng ta sẽ tự động hiển thị danh sách tất cả các tài liệu họ có thể nhắc đến trong một cửa sổ autocomplete nhỏ. Sau đó, mỗi khi người dùng gửi một tin nhắn có chứa mention, chúng ta sẽ tự động lấy nội dung của tài liệu đó và chèn vào prompt gửi tới Claude.

**[00:44]** Ví dụ, nếu người dùng hỏi đại loại như trong file @report.pdf có gì, tôi muốn ghép thành một prompt như thế này rồi gửi cho Claude. Trong prompt sẽ có câu truy vấn của người dùng, đồng thời chúng ta cũng nói với Claude rằng người dùng có thể đã tham chiếu tới một tài liệu nào đó và đây là nội dung của tài liệu ấy. Cách tiếp cận hay ý tưởng ở đây là chúng ta sẽ không cần phải phụ thuộc vào việc Claude tự đi sử dụng một tool nào đó để tìm hiểu xem bên trong file @report.pdf có gì. Thay vào đó, người dùng chỉ cần chủ động nhắc đến file và chúng ta sẽ tự động chèn sẵn một phần ngữ cảnh vào trước. Có một điều tôi muốn làm rõ ở đây là thực chất chúng ta đang nói đến hai tính năng riêng biệt. Tính năng đầu tiên là mỗi khi người dùng gõ ký tự @, chúng ta thực sự cần MCP server trả về danh sách tất cả các tài liệu mà người dùng có thể nhắc đến. Và khía cạnh thứ hai là mỗi khi người dùng gửi tin nhắn có chứa mention, chúng ta cần MCP server trả về nội dung của một tài liệu đơn lẻ. Để lấy được những thông tin này từ MCP server, chúng ta sẽ sử dụng resource. Resource cho phép MCP server cung cấp một lượng

**[01:49]** dữ liệu nhất định cho client. Thông thường, chúng ta sẽ định nghĩa một resource cho mỗi thao tác đọc riêng biệt. Vậy trong ví dụ này, chúng ta cần lấy danh sách tài liệu và đọc nội dung của một tài liệu đơn lẻ, nên nhiều khả năng sẽ tạo ra hai resource tách biệt. Một resource sẽ chịu trách nhiệm chỉ trả về danh sách tên tài liệu để đưa vào khung autocomplete. Và một resource khác sẽ cung cấp nội dung của từng tài liệu dựa trên document ID của nó. Khi chúng ta định nghĩa các resource này, chúng sẽ được truy cập thông qua MCP client. Vì vậy, toàn bộ luồng xử lý mà chúng ta sẽ xây dựng ở đây là: khi người dùng gõ nội dung như what's in the @ rồi chuẩn bị nhập gì đó tiếp theo, ngay khi họ vừa gõ ký tự @, chúng ta cần hiển thị danh sách tên tài liệu để đưa vào khung autocomplete.

**[02:36]** Vì thế, code của chúng ta sẽ gọi tới MCP client, và client này sẽ gửi một read resource request tới MCP server. Bên trong read resource request đó, chúng ta sẽ đính kèm thứ gọi là URI — về cơ bản chính là địa chỉ của resource mà chúng ta muốn đọc. URI này được định nghĩa ngay từ khi chúng ta khởi tạo resource, chính là phần này đây. Khi chúng ta gửi read resource request đi, MCP server sẽ đối chiếu chính xác URI mà ta truyền vào, rồi chạy hàm chúng ta đã viết ở đó, lấy kết quả và gửi trả về cho chúng ta trong một thông điệp read resource result. Sau đó, chúng ta có thể lấy dữ liệu bên trong để hiển thị vào khung autocomplete hoặc xử lý bất kỳ việc gì khác cần làm với nó.

**[03:23]** Có hai loại resource khác nhau: direct và templated. Đôi khi bạn cũng sẽ thấy direct resource được gọi là static resource (resource tĩnh). Một direct resource chỉ có URI tĩnh, tức là lúc nào cũng giống hệt nhau, chẳng hạn như docs://documents. Một templated resource sẽ có một hoặc nhiều tham số bên trong URI của nó. Ví dụ, chúng ta có thể có documents/ rồi theo sau là một phần giữ chỗ linh hoạt ngay đây, để có thể truyền vào bất kỳ document ID nào mình muốn. Và mỗi khi chúng ta yêu cầu resource này, document ID nằm ngay trong URI đó sẽ tự động được Python MCP SDK phân tích và truyền vào hàm của chúng ta dưới dạng keyword argument.

**[04:01]** Keyword argument đó sẽ có tên trùng khớp hoàn toàn với chuỗi bạn đặt ở vị trí này. Vì vậy, doc ID ở trên này sẽ tương ứng với doc ID ở dưới này. Như bạn có thể đoán được, chúng ta sẽ dùng templated resource bất cứ khi nào muốn cho phép sự lựa chọn, đa dạng hoặc tùy biến hơn trong dữ liệu mà người dùng yêu cầu từ MCP server. Việc triển khai resource khá đơn giản. Vì vậy, hãy quay lại trình soạn thảo code và thêm ngay vài resource vào server của chúng ta. Được rồi, quay lại trình soạn thảo, tôi sẽ tìm file mcp_server.py. Sau đó tôi cuộn xuống một chút và tìm các dòng chú thích về việc viết resource để trả về tất cả document ID và viết resource để trả về nội dung của một tài liệu cụ thể. Với phần đầu tiên này, tôi có ghi chú là document ID. Hãy nhớ rằng với chúng ta, document ID thực chất chính là tên tài liệu. Vì vậy, chúng ta thực chất chỉ đang trả về các ID này; chúng sẽ đóng vai trò làm tên tài liệu. Điều đó có nghĩa là ta có thể đưa thẳng chúng vào thành phần autocomplete. Được rồi, để tạo resource, tôi sẽ xóa dòng TODO đó đi.

**[05:02]** Tiếp theo, tôi sẽ thêm một MCP resource. Tham số đầu tiên sẽ là URI dùng để truy cập resource này. Một lần nữa, nó khá tương đương với một route handler. Vì vậy, tôi sẽ dùng docs://documents. Tôi cũng sẽ thêm vào một MIME type là application/json. Một resource có thể trả về bất kỳ loại dữ liệu nào: có thể là văn bản thuần túy, JSON, dữ liệu nhị phân, bất cứ thứ gì. Chúng ta cần đưa ra gợi ý cho client biết loại dữ liệu mình đang trả về là gì. Để làm vậy, chúng ta sẽ định nghĩa MIME type này. MIME type application/json là một gợi ý cho client — bên sẽ yêu cầu resource này — rằng chúng ta sẽ gửi lại một chuỗi chứa dữ liệu JSON có cấu trúc. Khi đó, client sẽ tự deserialize dữ liệu đó, tức là chuyển đổi nó thành một cấu trúc dữ liệu có thể sử dụng được.

**[05:54]** Bên dưới decorator đó, tôi sẽ viết hàm list docs trả về một danh sách các chuỗi. Bên trong hàm, tôi sẽ trả về list(docs.keys()) — tức là lấy toàn bộ các key ra khỏi dictionary đó, chuyển thành một list rồi trả về. Lúc này, bạn sẽ thấy chúng ta không trả về JSON trực tiếp ở đây. Nói cách khác, chúng ta không thực sự trả về một chuỗi. MCP Python SDK sẽ tự động lấy bất cứ giá trị nào chúng ta trả về và chuyển nó thành chuỗi giúp chúng ta. Được rồi, hãy xử lý tiếp resource thứ hai. Tôi sẽ xóa dòng comment đó đi và thay bằng MCP resource docs://documents. Lần này tôi muốn tạo một templated resource (resource dạng mẫu) vì tôi đang đặt một wildcard ngay tại đây. Còn về MIME type lần này, để đa dạng một chút, tôi sẽ trả về văn bản thuần túy vì kết quả chỉ là nội dung của tài liệu và tôi sẽ không bọc nó trong bất kỳ cấu trúc nào.

**[06:52]** Để bạn nắm rõ thêm, trong một ứng dụng thực tế — chẳng hạn như đọc một tài liệu — có lẽ tôi sẽ trả về toàn bộ bản ghi tài liệu, tức là một dictionary chứa ID, nội dung, tên tác giả, ID tác giả và những thông tin tương tự. Nhưng ở đây, chỉ để làm ví dụ minh họa cách thông thường trả về văn bản thuần túy, tôi sẽ chỉ trả về phần văn bản của tài liệu. Vì vậy trong tình huống này, MIME type của tôi sẽ là text/plain. Tiếp theo, tôi sẽ tạo hàm fetch doc nhận vào doc ID có kiểu chuỗi và trả về một chuỗi. Một lần nữa, bất kỳ từ nào bạn đặt vào vị trí đó đều sẽ xuất hiện dưới dạng một keyword argument bên trong hàm của bạn. Nếu chúng ta thêm một số tham số khác vào đây, chẳng hạn như doc type hay gì đó tương tự, nó cũng sẽ xuất hiện như một keyword argument bổ sung y như vậy. Sau đó, bên trong hàm này, trước tiên tôi sẽ kiểm tra chắc chắn rằng ID mà người dùng yêu cầu thực sự tồn tại. Vì vậy, nếu doc ID không có trong docs, tôi sẽ raise một Value

**[07:54]** Error kèm theo một f-string thông báo không tìm thấy tài liệu với ID đó. Và nếu vượt qua được bước kiểm tra này, tôi sẽ trả về docs[doc ID]. Vậy là xong. Bây giờ, hãy thử kiểm tra lại phần này bên trong MCP inspector một lần nữa. Hãy nhớ rằng ở terminal, chúng ta có thể chạy lệnh uv run mcp dev cho file MCP server .py. Lệnh này sẽ khởi chạy một web server ở cổng 6277 — hoặc xin lỗi, 6274 mới là cổng mặc định. Vậy nên tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Đây rồi. Tôi sẽ nhấp vào Connect, sau đó tìm đến mục Resources. Khi đó tôi sẽ liệt kê được tất cả các resource hiện có. Lưu ý rằng khi liệt kê resources ở đây, danh sách sẽ chỉ bao gồm các static resource (resource tĩnh) hoặc direct resource (resource trực tiếp). Vì vậy tôi sẽ chỉ thấy docs://documents. Và tôi có thể liệt kê riêng tất cả các resource template khác nhau của mình. Lúc đó chúng ta sẽ thấy tôi có một resource template.
