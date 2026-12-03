# 9.6 — Triển khai client

- **Khóa học:** Claude trên Google Cloud · **Chương 9:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289206
- **Bản tiếng Anh gốc:** [`06-implementing-a-client.en.md`](./06-implementing-a-client.en.md)

---

Giờ đây khi MCP server đã hoạt động, đã đến lúc xây dựng phía client. Client là thành phần cho phép ứng dụng của chúng ta giao tiếp với MCP server và truy cập các chức năng của nó.

## Tìm hiểu kiến trúc Client

Trước khi đi sâu vào phần code, hãy làm rõ một điểm quan trọng về các dự án MCP. Thông thường, bạn sẽ chỉ triển khai một MCP client hoặc một MCP server — không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn thấy cách chúng phối hợp với nhau.

MCP client gồm hai thành phần chính:

- MCP Client - Một class tùy chỉnh do chúng ta tạo ra để giúp việc sử dụng session trở nên dễ dàng hơn

- Client Session - Kết nối thực tế tới server (thuộc MCP Python SDK)

Client session cần được dọn dẹp tài nguyên sau khi dùng xong, đó là lý do chúng ta bọc nó trong một class tùy chỉnh. Việc này giúp tự động xử lý quản lý kết nối và dọn dẹp tài nguyên.

## Vai trò của Client trong ứng dụng

Bạn còn nhớ luồng ứng dụng của chúng ta không? Mã CLI của chúng ta cần tương tác với Claude theo hai cách chính:

Client hỗ trợ cả hai tương tác này bằng cách mở các chức năng của server ra cho codebase của chúng ta sử dụng.

## Triển khai các hàm cốt lõi của Client

Chúng ta cần triển khai hai hàm thiết yếu: `list_tools` và `call_tool`.

### Hàm List Tools

Hàm này lấy toàn bộ các tool hiện có từ server:

```
async def list_tools(self) -> list[types.Tool]:
result = await self.session().list_tools()
return result.tools
```

Cách làm rất đơn giản — chúng ta truy cập vào session (kết nối tới MCP server), gọi hàm `list_tools` tích hợp sẵn và trả về danh sách tool từ kết quả.

### Hàm Call Tool

Hàm này thực thi một tool cụ thể trên server:

```
async def call_tool(
self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
return await self.session().call_tool(tool_name, tool_input)
```

Chúng ta truyền tên tool và các tham số đầu vào (do Claude cung cấp) tới server rồi trả về kết quả.

## Kiểm thử Client

Để kiểm tra xem phần triển khai có hoạt động đúng không, chúng ta có thể kiểm thử trực tiếp. File client đã có sẵn một bộ khung kiểm thử dùng để kết nối tới MCP server và chạy các lệnh trên đó.

Khi chạy `uv run mcp_client.py`, hệ thống sẽ trả về danh sách các tool hiện có kèm theo mô tả và input schema của chúng. Bạn sẽ thấy các tool như `read_doc_contents` và `edit_document` mà chúng ta đã định nghĩa trong server.

## Kiểm thử đầu-cuối (End-to-End Testing)

Bây giờ cả client và server đều đã hoạt động, chúng ta có thể kiểm thử toàn bộ luồng. Khi chạy ứng dụng chính và hỏi Claude "What is the contents of the report.pdf document?", hệ thống sẽ:

- Gửi danh sách các tool hiện có cho Claude

- Claude quyết định sử dụng tool `read_doc_contents`

- Client của chúng ta gọi tool trên server

- Server trả về nội dung tài liệu

- Claude phản hồi lại với thông tin đó

Client đóng vai trò là cầu nối giữa mã ứng dụng của bạn và MCP server, giúp bạn dễ dàng truy cập các chức năng của server mà không cần xử lý trực tiếp các chi tiết kết nối ở tầng thấp.

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ đây khi server đã ổn thỏa, chúng ta sẽ chuyển hướng một chút và bắt đầu làm việc với MCP client. Bạn có thể tìm thấy client trong file `mcp_client.py` ở thư mục gốc của dự án. Trước khi làm bất cứ điều gì trong file này, tôi chỉ muốn nhắc nhanh lại một điều. Hãy nhớ những gì tôi đã nói với bạn trước đó: thông thường trong một dự án điển hình, chúng ta sẽ hoặc là sử dụng một client, hoặc là triển khai một server. Chỉ riêng trong dự án này chúng ta mới làm cả hai. Một lần nữa, điều này chỉ để bạn có thể thấy cả hai mảnh ghép của bức tranh tổng thể. Bản thân MCP client trong file này bao gồm một class duy nhất. Bạn sẽ thấy có khá nhiều code bên trong đây và trông nó không được gọn đẹp bằng phần code chúng ta vừa viết bên trong server.

**[00:39]** Để mình giải thích chính xác những gì đang diễn ra trong file này và lý do vì sao nó lại lớn như vậy. Được rồi, trong file này, chúng ta đang tạo class MCP client. Class này sẽ bọc một thứ gọi là client session. Client session chính là kết nối thực tế tới MCP server của chúng ta. Client session này là một phần của MCP Python SDK. Nhắc lại một chút, chính session này tạo ra kết nối tới server bên ngoài cho chúng ta. Bản thân session cần một bước dọn dẹp tài nguyên. Nói cách khác, bất cứ khi nào chúng ta đóng chương trình hoặc quyết định không cần server nữa, chúng ta phải thực hiện một quy trình dọn dẹp nhỏ. Và mình đã viết sẵn phần lớn mã dọn dẹp đó bên trong class MCP client rồi. Đó thực sự là lý do class này tồn tại — chỉ để giúp việc dọn dẹp đó dễ dàng hơn một chút. Bạn có thể thấy một phần mã dọn dẹp đó bên trong hàm Connect và ở phía dưới thêm một chút.

**[01:30]** ở các hàm `cleanup`, `__aenter__` (async enter) và `__aexit__` (async exit) nữa. Vì vậy, một thực hành rất phổ biến là không sử dụng trực tiếp client session này, mà thay vào đó thường bọc nó lại trong một class lớn hơn để giúp bạn quản lý những phần tài nguyên khác nhau đó. Điều tiếp theo tôi muốn làm rõ là tại sao client này lại tồn tại. Nói cách khác, client thực sự đang làm gì cho chúng ta ở đây? Hãy nhớ lại luồng xử lý mà chúng ta đã xem cách đây một lúc. Chúng ta có phần code của mình ở ngay đây. Và tại những thời điểm nhất định, chúng ta cần, chẳng hạn như, một danh sách các tool để gửi tới Claude. Sau đó, chúng ta cũng cần chạy một tool do Claude yêu cầu. Để liên hệ với MCP server của chúng ta nhằm lấy danh sách tool này hoặc chạy một tool, đó chính là lúc chúng ta sử dụng MCP client. Vì vậy, chúng ta có thể hình dung client này đang đưa một số chức năng vốn thuộc về server ra cho phần còn lại của codebase sử dụng. Trong codebase của chúng ta, trong dự án này, cụ thể là bên trong thư mục `core`, tôi đã viết sẵn rất nhiều code đang sử dụng class này. Vì vậy sẽ có những đoạn code khác

**[02:34]** Một số hàm khác nhau mà bạn thấy bên trong đây, như `list_tools`, `call_tool`, `list_prompts`, `get_prompt`, v.v. Hiện tại trong video này, chúng ta sẽ tập trung triển khai hai hàm là `list_tools` và `call_tool`. Như bạn vừa thấy trong sơ đồ mà chúng ta đã xem lúc nãy, hai hàm này sẽ được dùng ở các phần khác nhau trong codebase của chúng ta để lấy danh sách các tool cung cấp cho Claude, rồi sau đó thực hiện gọi tool bất cứ khi nào Claude yêu cầu gọi một tool. Việc triển khai hai hàm này sẽ rất đơn giản và trực diện. Vậy hãy để mình chỉ cho bạn cách thực hiện. Đầu tiên chúng ta sẽ bắt đầu với `list_tools`. Mình sẽ xóa phần TODO bên trong đó và thay bằng `result = await self.session`, rồi gọi nó như một hàm `list_tools()`. Và sau đó mình sẽ trả về `result.tools`. Thế là xong. Như vậy đoạn này sẽ truy cập vào session của chúng ta, vốn là kết nối thực tế tới MCP server. Nó sẽ gọi một hàm tích hợp sẵn để lấy định nghĩa hoặc danh sách toàn bộ các tool khác nhau được triển khai bởi server đó. Mình sẽ nhận về `result` rồi chỉ việc trả về các tool, thế là xong. Tiếp theo chúng ta có thể triển khai `call`

**[03:36]** ngay tại đây theo một cách rất tương tự. Nó sẽ là `return await self.session.call_tool(tool_name, tool_input)`. Một lần nữa, chúng ta truy cập vào session — tức kết nối tới server — và tôi sẽ thử gọi một tool rất cụ thể, với tên tool mà chúng ta truyền vào cùng với các tham số đầu vào dành cho nó do Claude cung cấp. Giờ thì, tại thời điểm này, tôi muốn kiểm thử nhanh hai hàm này. Để làm vậy, chúng ta sẽ kéo xuống cuối file này, nơi tôi đã chuẩn bị sẵn một khung kiểm thử (testing harness) rất nhỏ cho chúng ta. Ở dưới đây, bạn sẽ thấy tôi đã tạo sẵn khối kiểm thử này để chúng ta có thể chạy trực tiếp file `mcp_client.py`. Và nếu làm vậy, chúng ta sẽ thiết lập một kết nối tới MCP server, sau đó có thể chạy một vài lệnh với nó và xem kết quả trả về là gì. Lưu ý rằng trong phiên bản code của bạn, có một dòng comment về việc thay đổi `command` và `args` ngay tại đây phòng trường hợp bạn không sử dụng `uv`. Vì vậy nếu bạn không dùng `uv`, hãy nhớ xem qua dòng comment đó.

**[04:37]** Bên trong khối `with` này, tôi sẽ thêm một chút code kiểm thử. Tôi sẽ viết `result = await client.list_tools()`, rồi sau đó chỉ việc in ra kết quả mà chúng ta nhận được. Đoạn code này sẽ khởi động một bản sao của MCP server, rồi thử lấy danh sách tất cả các tool khác nhau được định nghĩa bởi server đó, và in kết quả ra. Để kiểm thử, tôi sẽ chuyển sang terminal và chạy `uv run mcp_client.py`. Và như thường lệ, nếu bạn không dùng `uv`, bạn chỉ cần chạy `python mcp_client.py`. Được rồi, tôi sẽ chạy lệnh đó, và đây là danh sách các định nghĩa tool của chúng ta. Tôi có thể thấy bên trong đây có tool `read_doc_contents` mà chúng ta đã tạo cách đây một lúc, và cả tool `edit_document` nữa. Mỗi tool đều có phần mô tả (description) và cả một input schema đi kèm.

**[05:33]** Vậy đây chính là định nghĩa tool (tool definition) của chúng ta, phần này sau cùng sẽ được chuyển cho Claude. Trước khi đi tiếp, còn một điều nữa tôi muốn kiểm thử. Hãy nhớ rằng chúng ta vừa triển khai hàm cho phép liệt kê các tool để chuyển cho Claude, cũng như hàm cho phép gọi một tool được triển khai bởi MCP server rồi chuyển kết quả đó cho Claude. Tôi đã viết sẵn đoạn mã gọi hàm liệt kê tool và hàm gọi tool giúp chúng ta ở một nơi khác trong dự án này rồi. Vì vậy, giờ đây khi đã bổ sung chức năng này — tức là đã định nghĩa các tool và khả năng gọi một tool cụ thể — chúng ta có thể chạy lại CLI của mình và thử để Claude sử dụng các tool đó. Nói cách khác, chúng ta có thể yêu cầu Claude kiểm tra nội dung của một tài liệu cụ thể nào đó và thậm chí chỉnh sửa một tài liệu.

**[06:17]** Để tôi chỉ cho bạn cách thực hiện nhé. Bên trong MCP server của tôi, tôi chỉ muốn nhắc bạn rằng có một tài liệu với ID là `report.pdf`, chứa nội dung đại loại như về một tháp ngưng tụ cao 20 mét. Tôi sẽ quay lại terminal và chạy dự án của mình bằng lệnh `uv run main.py`. Sau đó, tôi sẽ hỏi Claude xem nội dung của tài liệu `report.pdf` là gì. Và bạn nhớ nhập chính xác `report.pdf` ở đây nhé. Khi chạy lệnh này, chúng ta cũng sẽ gửi kèm danh sách các tool cùng với yêu cầu.

**[06:55]** Claude sẽ quyết định sử dụng tool đọc tài liệu, và nó sẽ lấy được nội dung của tài liệu đó. Sau đó, chúng ta sẽ thấy rằng đúng là Claude đã lấy được nội dung tài liệu. Kết quả trả về cho biết bản báo cáo nói về một tháp ngưng tụ cao 20 mét. Được rồi, đến bước này, chúng ta đã bổ sung một số chức năng xoay quanh client của mình. Hãy nhớ rằng client chính là thành phần cho phép chúng ta truy cập vào các chức năng được triển khai bên trong MCP server. Đến thời điểm hiện tại, chúng ta đã có thể liệt kê các tool do server tạo ra và thực thi một tool được triển khai bởi server.
