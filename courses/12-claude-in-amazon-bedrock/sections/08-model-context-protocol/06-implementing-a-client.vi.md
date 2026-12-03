# 8.6 — Triển khai client

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276802
- **Bản tiếng Anh gốc:** [`06-implementing-a-client.en.md`](./06-implementing-a-client.en.md)

---

Giờ đây khi MCP server đã hoạt động, đã đến lúc xây dựng phía client. Client là thành phần cho phép ứng dụng của chúng ta giao tiếp với MCP server và truy cập các chức năng của nó.

## Tìm hiểu kiến trúc Client

Trước khi đi sâu vào phần code, hãy làm rõ một điểm quan trọng về các dự án MCP. Thông thường, bạn sẽ chỉ triển khai một MCP client hoặc một MCP server — không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn thấy cách chúng phối hợp với nhau.

MCP client bao gồm hai thành phần chính phối hợp cùng nhau:

- MCP Client - Một class tùy chỉnh do chúng ta tạo ra để giúp việc sử dụng session trở nên dễ dàng hơn

- Client Session - Kết nối thực tế tới server (thuộc MCP Python SDK)

Client session xử lý giao tiếp ở tầng thấp nhưng đòi hỏi việc dọn dẹp tài nguyên cẩn thận khi chương trình kết thúc. Đó là lý do chúng ta bọc nó trong một class riêng — để tự động quản lý quá trình dọn dẹp đó.

## Vai trò của Client trong ứng dụng

Bạn còn nhớ sơ đồ luồng ứng dụng của chúng ta không? Client đóng vai trò then chốt ở hai thời điểm quan trọng:

Mã nguồn CLI của chúng ta sử dụng client để:

- Lấy danh sách các tool khả dụng để gửi cho Claude

- Thực thi các tool khi Claude yêu cầu

## Triển khai các hàm cốt lõi của Client

Hãy triển khai hai hàm thiết yếu: `list_tools` và `call_tool`.

Với `list_tools`, chúng ta cần kết nối tới session và yêu cầu danh sách các tool hiện có:

```
async def list_tools(self) -> list[types.Tool]:
    result = await self.session().list_tools()
    return result.tools
```

Với `call_tool`, chúng ta truyền tên tool và các tham số đầu vào tới server:

```
async def call_tool(
    self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
    return await self.session().call_tool(tool_name, tool_input)
```

Vậy là xong! Session đã xử lý toàn bộ các chi tiết giao tiếp phức tạp giúp chúng ta.

## Kiểm thử Client

Tệp client có sẵn một bộ kiểm thử đơn giản ở cuối tệp. Bạn có thể chạy trực tiếp để xác nhận mọi thứ hoạt động bình thường:

```
uv run mcp_client.py
```

Lệnh này sẽ kết nối tới MCP server của bạn và in ra các tool hiện có. Bạn sẽ thấy kết quả đầu ra hiển thị định nghĩa các tool, bao gồm tên, mô tả và input schema.

## Những khác biệt quan trọng về Schema

Đây là một điểm cần lưu ý: các định nghĩa tool của MCP không hoàn toàn khớp với những gì Claude mong đợi. Đặc tả MCP có định dạng riêng cho tool schema, hơi khác một chút so với yêu cầu của Bedrock.

Đừng lo — trong dự án đã có sẵn code tự động xử lý việc chuyển đổi này. Hàm `to_bedrock_tools` trong `core/bedrock.py` sẽ chuyển đổi các định nghĩa tool MCP sang định dạng mà Claude hiểu được.

## Kiểm thử với Claude

Giờ đây khi cả server và client đều đã hoạt động, bạn có thể kiểm thử toàn bộ luồng. Hãy thử chạy ứng dụng chính và yêu cầu Claude đọc một tài liệu:

```
uv run main.py
```

Sau đó hãy hỏi: "Nội dung của tài liệu report.pdf là gì?"

Claude sẽ:

- Nhận danh sách các tool hiện có từ client của bạn

- Quyết định sử dụng tool read_doc_contents

- Client của bạn sẽ thực thi tool đó trên MCP server

- Claude sẽ nhận nội dung tài liệu và phản hồi lại

Client đóng vai trò là cầu nối giữa mã nguồn ứng dụng của bạn và MCP server, giúp dễ dàng cung cấp các chức năng của server cho Claude cũng như các phần khác trong hệ thống.

---

## Phụ đề / Lời giảng Video

**[00:00]** Giờ đây khi server đã ổn thỏa, chúng ta sẽ chuyển hướng một chút và bắt đầu làm việc với MCP client. Bạn có thể tìm thấy client này trong file .py của MCP client nằm ở thư mục gốc của dự án. Trước khi thao tác gì trong file này, mình muốn nhắc lại nhanh một điều. Hãy nhớ những gì mình đã nói trước đó: thông thường trong một dự án điển hình, chúng ta chỉ sử dụng một client hoặc triển khai một server. Chỉ riêng trong dự án này chúng ta mới làm cả hai, một lần nữa là để bạn thấy được cả hai mảnh ghép của bức tranh. Bản thân MCP client trong file này chỉ gồm một class duy nhất. Bạn sẽ thấy bên trong có khá nhiều code và trông không gọn đẹp bằng phần code chúng ta vừa viết bên trong server.

**[00:39]** Hãy để mình giải thích chính xác chuyện gì đang diễn ra trong file này và tại sao nó lại dài như vậy. Trong file này, chúng ta tạo class MCP client. Class này sẽ bọc lấy một thứ gọi là client session. Client session chính là kết nối thực tế tới MCP server của chúng ta, và nó là một phần của MCP Python SDK. Nhắc lại là session này mang lại cho chúng ta kết nối tới server bên ngoài. Bản thân session đòi hỏi một chút công việc dọn dẹp tài nguyên. Nói cách khác, bất cứ khi nào chúng ta tắt chương trình hoặc xác định không cần dùng server nữa, chúng ta phải trải qua một quy trình dọn dẹp.

**[01:14]** Và mình đã viết sẵn rất nhiều đoạn code dọn dẹp đó bên trong class MCP client. Đó thực sự là lý do class này tồn tại — chỉ để giúp việc dọn dẹp đó trở nên dễ dàng hơn. Bạn có thể thấy một phần code dọn dẹp trong hàm connect và phía dưới một chút ở các hàm cleanup, async enter và async exit nữa. Vì vậy, thông lệ rất phổ biến là không sử dụng trực tiếp client session này, mà thường bọc nó vào bên trong một class lớn hơn để quản lý các phần tài nguyên khác nhau giúp bạn. Điều tiếp theo mình muốn làm rõ là tại sao client này lại tồn tại ngay từ đầu. Nói cách khác, client thực sự đang làm gì cho chúng ta ở đây?

**[01:53]** Hãy nhớ lại luồng hoạt động mà chúng ta vừa xem lúc nãy. Chúng ta có phần code ở đây, và tại một số thời điểm nhất định, chúng ta cần chẳng hạn như danh sách các tool để gửi cho Claude. Sau đó, chúng ta cũng cần chạy một tool do Claude yêu cầu. Để liên hệ với MCP server và lấy danh sách tool này hoặc chạy một tool, đó chính là lúc chúng ta sử dụng MCP client. Vì vậy, bạn có thể hình dung client này đang cung cấp một số chức năng thuộc về server cho phần còn lại của codebase. Trong codebase của chúng ta, trong dự án này, cụ thể là bên trong thư mục core, có rất nhiều code mình đã chuẩn bị sẵn đang sử dụng class này.

**[02:32]** Do đó, có những đoạn code khác sẽ gọi các hàm khác nhau mà bạn thấy ở đây, như list tools, call tool, list prompts, get prompt, v.v. Hiện tại trong video này, chúng ta sẽ tập trung triển khai hai hàm là list tools và call tool. Như bạn vừa thấy trong sơ đồ lúc nãy, hai hàm này sẽ được dùng ở nhiều phần khác nhau trong codebase để lấy danh sách tool cung cấp cho Claude, và cuối cùng là gọi một tool bất cứ khi nào Claude yêu cầu thực hiện tool call. Việc triển khai hai hàm này cực kỳ đơn giản và trực diện. Hãy để mình chỉ cho bạn cách thực hiện. Trước tiên chúng ta sẽ bắt đầu với list tools. Mình sẽ xóa phần TODO bên trong đó và thay bằng result là await self chấm session...

**[03:12]** Mình sẽ gọi nó như một hàm `list_tools`. Sau đó mình sẽ trả về `result.tools`. Vậy là xong. Đoạn này sẽ truy cập vào session — tức là kết nối thực tế tới MCP server của chúng ta. Nó sẽ gọi một hàm dựng sẵn để lấy định nghĩa hoặc danh sách tất cả các tool khác nhau do server đó triển khai, nhận về `result` rồi chỉ việc trả về phần `tools` là hoàn tất. Tiếp theo, chúng ta có thể triển khai `call_tool` ngay tại đây theo cách rất tương tự. Đoạn này sẽ là return await `self.session` gọi `call_tool` với `tool_name` và `tool_input`.

**[03:49]** Một lần nữa, chúng ta truy cập vào session — kết nối tới server — và thử gọi một tool rất cụ thể. Tên của tool sẽ được truyền vào cùng với các tham số đầu vào hoặc đối số đầu vào do Claude cung cấp. Giờ đây, mình muốn kiểm thử nhanh hai hàm này. Để làm vậy, chúng ta sẽ kéo xuống cuối file, nơi mình đã chuẩn bị sẵn một phần khung kiểm thử nhỏ. Ở dưới này, bạn sẽ thấy mình đã viết một khối kiểm thử để có thể chạy trực tiếp file `mcp_client.py` này. Khi làm vậy, chúng ta sẽ thiết lập kết nối tới MCP server rồi chạy một vài lệnh trên đó để xem kết quả trả về. Lưu ý rằng trong phiên bản code của bạn có một dòng chú thích về việc thay đổi `command` và `args` ngay tại đây trong trường hợp bạn không sử dụng `uv`.

**[04:33]** Vì vậy, nếu bạn không dùng `uv`, nhớ xem kỹ dòng chú thích đó nhé. Bên trong khối `with` này, mình sẽ thêm một chút code kiểm thử. Mình sẽ viết biến `result` nhận giá trị `await` từ lệnh gọi `list_tools` của client, rồi in ra kết quả trả về. Đoạn code này sẽ khởi chạy một bản sao của MCP server, thử lấy danh sách toàn bộ các tool được định nghĩa trong đó rồi in ra kết quả. Để kiểm thử, mình sẽ quay lại terminal và chạy lệnh `uv run mcp_client.py`.

**[05:11]** Và như thường lệ, nếu bạn không dùng `uv`, bạn chỉ cần chạy `python mcp_client.py`. Được rồi, tôi sẽ chạy lệnh đó. Và đây là danh sách các tool definition (định nghĩa công cụ) của chúng ta. Có thể thấy ở đây chúng ta có tool đọc nội dung tài liệu vừa tạo lúc nãy, cùng với tool chỉnh sửa tài liệu nữa. Mỗi tool đều có phần description và input schema. Đây chính là tool definition mà sau cùng sẽ được truyền cho Claude. Giờ thì có một điểm dễ gây vướng mắc rất nhỏ ở đây mà có thể bạn sẽ gặp phải khi bắt tay vào dự án của riêng mình. Khi nhìn vào input schema, nếu tinh ý quan sát, bạn sẽ nhận ra cấu trúc của nó không hoàn toàn giống với định dạng JSON schema mà Bedrock mong đợi.

**[05:54]** Nói cách khác, cấu trúc ở đây có hơi khác một chút. Xin nhắc lại, đây là một điểm dễ gây nhầm lẫn — giống như một cái bẫy nhỏ mà bạn chỉ cần lưu ý trước. Đặc tả MCP (MCP spec) có định nghĩa riêng về cấu trúc của một tool, và định nghĩa đó hơi khác so với cấu trúc tool definition mà Bedrock yêu cầu. Vì vậy, ở một chỗ nào đó trong code, chúng ta bắt buộc phải lấy tool definition này và chuyển đổi nó sang đúng cấu trúc mà Bedrock mong đợi. Tôi đã viết sẵn phần code xử lý việc đó cho chúng ta rồi. Hãy quay lại trình soạn thảo, mở thư mục `core` rồi mở file `bedrock.py` bên trong — đây là toàn bộ phần code liên quan đến việc chạy Bedrock, giao tiếp qua messages và các tác vụ tương tự.

**[06:33]** Nếu bạn cuộn xuống gần cuối file, bạn sẽ thấy có một hàm tên là `to_bedrock_tools`. Hàm này sẽ nhận vào danh sách các tool mà chúng ta vừa thấy được in ra, rồi chuyển đổi từng tool sang đúng cấu trúc mà Bedrock mong đợi. Một lần nữa, đây chỉ là một điểm nhỏ dễ vướng mà bạn cần nắm được. Quá trình chuyển đổi này đã được thực hiện tự động ở một nơi khác trong codebase cho chúng ta rồi. Do đó, chúng ta không cần phải tự gọi `to_bedrock_tools` trong phần code mà tôi và bạn đang viết lúc này. Tôi chỉ muốn bạn biết rằng đúng là chúng ta phải đi qua bước chuyển đổi nhỏ này. Bây giờ, trước khi đi tiếp, còn một thứ nữa tôi muốn kiểm tra thử.

**[07:11]** Hãy nhớ rằng chúng ta vừa triển khai xong hàm cho phép liệt kê các tool để truyền cho Claude, cũng như hàm cho phép gọi một tool do MCP server triển khai rồi truyền kết quả đó lại cho Claude. Tôi đã viết sẵn phần code gọi `list_tools` và `call_tool` ở một chỗ khác trong dự án này rồi. Vì vậy, giờ khi đã bổ sung xong tính năng này, tức là đã định nghĩa các tool và khả năng gọi một tool cụ thể, chúng ta có thể chạy lại CLI và thử yêu cầu Claude sử dụng các tool đó. Nói cách khác, chúng ta có thể nhờ Claude kiểm tra nội dung của một tài liệu cụ thể và thậm chí chỉnh sửa tài liệu đó.

**[07:47]** Để tôi chỉ cho bạn cách thực hiện việc đó nhé.
