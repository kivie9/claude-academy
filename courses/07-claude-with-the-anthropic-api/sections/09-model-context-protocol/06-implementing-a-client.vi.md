# 9.6 — Triển khai client

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793
- **Bản tiếng Anh gốc:** [`06-implementing-a-client.en.md`](./06-implementing-a-client.en.md)

---

Giờ đây khi MCP server đã hoạt động, đã đến lúc xây dựng phía client. Client là thành phần cho phép ứng dụng của chúng ta giao tiếp với MCP server và truy cập các chức năng của nó.

## Tìm hiểu kiến trúc Client

Trong hầu hết các dự án thực tế, bạn sẽ triển khai một MCP client HOẶC một MCP server — chứ không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn có thể thấy cách chúng phối hợp hoạt động với nhau.

MCP client gồm hai thành phần chính:

- MCP Client - Một class tùy chỉnh do chúng ta tạo ra để giúp việc sử dụng session trở nên dễ dàng hơn

- Client Session - Kết nối thực tế tới server (thuộc MCP Python SDK)

Client session đòi hỏi phải dọn dẹp tài nguyên đúng cách sau khi sử dụng xong. Đó là lý do chúng ta bọc nó trong class MCP Client tùy chỉnh — để xử lý tự động toàn bộ quá trình dọn dẹp đó.

## Vai trò của Client trong ứng dụng

Bạn còn nhớ luồng ứng dụng của chúng ta chứ? Code CLI của chúng ta cần thực hiện hai việc chính với MCP server:

- Lấy danh sách các tool khả dụng để gửi cho Claude

- Thực thi các tool khi Claude yêu cầu

MCP client cung cấp các khả năng này thông qua những lời gọi phương thức đơn giản mà code ứng dụng của chúng ta có thể sử dụng.

## Triển khai các phương thức cốt lõi

Chúng ta cần triển khai hai phương thức chính trong client: `list_tools()` và `call_tool()`.

### Phương thức List Tools

Phương thức này lấy tất cả các tool hiện có từ server:

```
async def list_tools(self) -> list[types.Tool]:
    result = await self.session().list_tools()
    return result.tools
```

Cách hoạt động rất đơn giản — chúng ta truy cập vào session (kết nối tới server), gọi hàm `list_tools()` tích hợp sẵn, và trả về danh sách các tool từ kết quả.

### Phương thức Call Tool

Phương thức này thực thi một tool cụ thể trên server:

```
async def call_tool(
    self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
    return await self.session().call_tool(tool_name, tool_input)
```

Chúng ta truyền tên tool và các tham số đầu vào (do Claude cung cấp) tới server rồi trả về kết quả.

## Kiểm thử Client

Để kiểm thử phần triển khai, chúng ta có thể chạy trực tiếp file client. File này đã bao gồm sẵn một khung kiểm thử (testing harness) dùng để kết nối tới MCP server và gọi các phương thức của chúng ta:

```
async with MCPClient(
    command="uv", args=["run", "mcp_server.py"]
) as client:
    result = await client.list_tools()
    print(result)
```

Khi chạy kiểm thử này, chúng ta sẽ thấy các định nghĩa tool được in ra, bao gồm hai tool `read_doc_contents` và `edit_document` mà chúng ta đã tạo trước đó.

## Tổng kết lại

Giờ đây khi client đã có thể liệt kê và gọi các tool, chúng ta có thể kiểm thử toàn bộ luồng hoạt động. Khi chạy ứng dụng chính và hỏi Claude về một tài liệu:

- Code của chúng ta sử dụng client để lấy danh sách các tool hiện có

- Các tool này được gửi tới Claude cùng với câu hỏi của người dùng

- Claude quyết định sử dụng tool `read_doc_contents`

- Code của chúng ta sử dụng client để thực thi tool đó

- Kết quả được gửi ngược lại cho Claude, và Claude sẽ phản hồi cho người dùng

Ví dụ, khi hỏi "What is the contents of the report.pdf document?" (Nội dung của tài liệu report.pdf là gì?), Claude sẽ kích hoạt tool đọc tài liệu của chúng ta, và chúng ta sẽ nhận lại thông tin về tài liệu tháp ngưng tụ 20m (20m condenser tower) mà chúng ta đã thiết lập trong server.

Client đóng vai trò là cầu nối giữa logic ứng dụng của chúng ta và MCP server, giúp truy cập các chức năng của server một cách dễ dàng mà không cần lo lắng về các chi tiết kết nối bên dưới.

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ đây khi server đã ổn thỏa, chúng ta sẽ chuyển hướng một chút và bắt đầu làm việc với MCP client. Bạn có thể tìm thấy client trong file `mcp_client.py` ở thư mục gốc của dự án. Trước khi làm bất cứ điều gì trong file này, tôi chỉ muốn nhắc nhanh lại một điều. Hãy nhớ những gì tôi đã nói với bạn trước đó: thông thường trong một dự án điển hình, chúng ta sẽ hoặc là sử dụng một client, hoặc là triển khai một server. Chỉ riêng trong dự án này chúng ta mới làm cả hai. Một lần nữa, điều này chỉ để bạn có thể thấy cả hai mảnh ghép của bức tranh tổng thể. Bản thân MCP client trong file này bao gồm một class duy nhất. Bạn sẽ thấy có khá nhiều code bên trong đây và trông nó không được gọn đẹp bằng phần code chúng ta vừa viết bên trong server.

**[00:39]** Vậy để tôi giải thích chính xác điều gì đang diễn ra bên trong file này và tại sao nó lại dài như vậy. Bên trong file này, chúng ta đang tạo class MCP client. Class này sẽ bọc lấy một thứ gọi là client session. Client session chính là kết nối thực tế tới MCP server của chúng ta. Client session này là một phần của Anthropic Python SDK. Vậy nên một lần nữa, chính session này mang lại cho chúng ta kết nối tới server bên ngoài. Bản thân session đòi hỏi một chút thao tác dọn dẹp tài nguyên. Nói cách khác, bất cứ khi nào chúng ta đóng chương trình hoặc quyết định không cần dùng server nữa, chúng ta phải thực hiện một quy trình dọn dẹp nhỏ. Và tôi đã viết sẵn rất nhiều đoạn code dọn dẹp đó bên trong class MCP client rồi. Đó chính là lý do class này tồn tại — chỉ để giúp việc dọn dẹp đó trở nên dễ dàng hơn một chút. Bạn có thể thấy một phần code dọn dẹp đó bên trong hàm `connect` và kéo xuống dưới thêm một chút nữa,

**[01:30]** ở các hàm `cleanup`, `__aenter__` (async enter) và `__aexit__` (async exit) nữa. Vì vậy, một thực hành rất phổ biến là không sử dụng trực tiếp client session này, mà thay vào đó thường bọc nó lại trong một class lớn hơn để giúp bạn quản lý những phần tài nguyên khác nhau đó. Điều tiếp theo tôi muốn làm rõ là tại sao client này lại tồn tại. Nói cách khác, client thực sự đang làm gì cho chúng ta ở đây? Hãy nhớ lại luồng xử lý mà chúng ta đã xem cách đây một lúc. Chúng ta có phần code của mình ở ngay đây. Và tại những thời điểm nhất định, chúng ta cần, chẳng hạn như, một danh sách các tool để gửi tới Claude. Sau đó, chúng ta cũng cần chạy một tool do Claude yêu cầu. Để liên hệ với MCP server của chúng ta nhằm lấy danh sách tool này hoặc chạy một tool, đó chính là lúc chúng ta sử dụng MCP client. Vì vậy, chúng ta có thể hình dung client này đang đưa một số chức năng vốn thuộc về server ra cho phần còn lại của codebase sử dụng. Trong codebase của chúng ta, trong dự án này, cụ thể là bên trong thư mục `core`, tôi đã viết sẵn rất nhiều code đang sử dụng class này. Vì vậy sẽ có những đoạn code khác

**[02:34]** gọi một số hàm khác nhau mà bạn thấy bên trong đây, như `list_tools`, `call_tool`, `list_prompts`, `get_prompt`, v.v. Hiện tại, trong video này, chúng ta sẽ tập trung triển khai hai hàm là `list_tools` và `call_tool`. Như bạn vừa thấy trong sơ đồ cách đây một lát, hai hàm này sẽ được sử dụng ở nhiều nơi khác nhau trong codebase để lấy danh sách các tool cung cấp cho Claude, và sau đó gọi một tool bất cứ khi nào Claude yêu cầu gọi tool đó. Việc triển khai hai hàm này sẽ rất đơn giản và trực diện. Hãy để tôi chỉ cho bạn cách thực hiện. Trước tiên chúng ta sẽ bắt đầu với `list_tools`. Tôi sẽ xóa phần TODO bên trong đó và thay bằng `result = await self.session.list_tools()`, gọi nó như một hàm `list_tools`. Sau đó tôi sẽ `return result.tools`. Và thế là xong. Đoạn code này sẽ truy cập vào session của chúng ta, vốn là kết nối thực tế tới MCP server. Nó sẽ gọi một hàm tích hợp sẵn để lấy định nghĩa hoặc danh sách tất cả các tool khác nhau được triển khai bởi server đó. Tôi sẽ nhận lại `result` rồi chỉ việc trả về danh sách tool là xong. Tiếp theo, chúng ta có thể triển khai `call_tool`

**[03:36]** ngay tại đây theo một cách rất tương tự. Nó sẽ là `return await self.session.call_tool(tool_name, tool_input)`. Một lần nữa, chúng ta truy cập vào session — tức kết nối tới server — và tôi sẽ thử gọi một tool rất cụ thể, với tên tool mà chúng ta truyền vào cùng với các tham số đầu vào dành cho nó do Claude cung cấp. Giờ thì, tại thời điểm này, tôi muốn kiểm thử nhanh hai hàm này. Để làm vậy, chúng ta sẽ kéo xuống cuối file này, nơi tôi đã chuẩn bị sẵn một khung kiểm thử (testing harness) rất nhỏ cho chúng ta. Ở dưới đây, bạn sẽ thấy tôi đã tạo sẵn khối kiểm thử này để chúng ta có thể chạy trực tiếp file `mcp_client.py`. Và nếu làm vậy, chúng ta sẽ thiết lập một kết nối tới MCP server, sau đó có thể chạy một vài lệnh với nó và xem kết quả trả về là gì. Lưu ý rằng trong phiên bản code của bạn, có một dòng comment về việc thay đổi `command` và `args` ngay tại đây phòng trường hợp bạn không sử dụng `uv`. Vì vậy nếu bạn không dùng `uv`, hãy nhớ xem qua dòng comment đó.

**[04:37]** Bên trong khối `with` này, tôi sẽ thêm một chút code kiểm thử. Tôi sẽ viết `result = await client.list_tools()`, rồi sau đó chỉ việc in ra kết quả mà chúng ta nhận được. Đoạn code này sẽ khởi động một bản sao của MCP server, rồi thử lấy danh sách tất cả các tool khác nhau được định nghĩa bởi server đó, và in kết quả ra. Để kiểm thử, tôi sẽ chuyển sang terminal và chạy `uv run mcp_client.py`. Và như thường lệ, nếu bạn không dùng `uv`, bạn chỉ cần chạy `python mcp_client.py`. Được rồi, tôi sẽ chạy lệnh đó, và đây là danh sách các định nghĩa tool của chúng ta. Tôi có thể thấy bên trong đây có tool `read_doc_contents` mà chúng ta đã tạo cách đây một lúc, và cả tool `edit_document` nữa. Mỗi tool đều có phần mô tả (description) và cả một input schema đi kèm.

**[05:33]** Vậy đây chính là định nghĩa tool (tool definition) của chúng ta, phần này sau cùng sẽ được chuyển cho Claude. Trước khi đi tiếp, còn một điều nữa tôi muốn kiểm thử. Hãy nhớ rằng chúng ta vừa triển khai hàm cho phép liệt kê các tool để chuyển cho Claude, cũng như hàm cho phép gọi một tool được triển khai bởi MCP server rồi chuyển kết quả đó cho Claude. Tôi đã viết sẵn đoạn mã gọi hàm liệt kê tool và hàm gọi tool giúp chúng ta ở một nơi khác trong dự án này rồi. Vì vậy, giờ đây khi đã bổ sung chức năng này — tức là đã định nghĩa các tool và khả năng gọi một tool cụ thể — chúng ta có thể chạy lại CLI của mình và thử để Claude sử dụng các tool đó. Nói cách khác, chúng ta có thể yêu cầu Claude kiểm tra nội dung của một tài liệu cụ thể nào đó và thậm chí chỉnh sửa một tài liệu.

**[06:17]** Để tôi chỉ cho bạn cách thực hiện nhé. Bên trong MCP server của tôi, tôi chỉ muốn nhắc bạn rằng có một tài liệu với ID là `report.pdf`, chứa nội dung đại loại như về một tháp ngưng tụ cao 20 mét. Tôi sẽ quay lại terminal và chạy dự án của mình bằng lệnh `uv run main.py`. Sau đó, tôi sẽ hỏi Claude xem nội dung của tài liệu `report.pdf` là gì. Và bạn nhớ nhập chính xác `report.pdf` ở đây nhé. Khi chạy lệnh này, chúng ta cũng sẽ gửi kèm danh sách các tool cùng với yêu cầu.

**[06:55]** Claude sẽ quyết định sử dụng tool đọc tài liệu, và nó sẽ lấy được nội dung của tài liệu đó. Sau đó, chúng ta sẽ thấy rằng đúng là Claude đã lấy được nội dung tài liệu. Kết quả trả về cho biết bản báo cáo nói về một tháp ngưng tụ cao 20 mét. Được rồi, đến bước này, chúng ta đã bổ sung một số chức năng xoay quanh client của mình. Hãy nhớ rằng client chính là thành phần cho phép chúng ta truy cập vào các chức năng được triển khai bên trong MCP server. Đến thời điểm hiện tại, chúng ta đã có thể liệt kê các tool do server tạo ra và thực thi một tool được triển khai bởi server.
