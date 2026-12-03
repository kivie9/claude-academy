# 8.2 — Các MCP client

- **Khóa học:** Claude với Amazon Bedrock · **Chương 8:** Model Context Protocol (MCP)
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276793
- **Bản tiếng Anh gốc:** [`02-mcp-clients.en.md`](./02-mcp-clients.en.md)

---

MCP client đóng vai trò là cầu nối giao tiếp giữa server của bạn và các MCP server. Hãy xem nó như điểm truy cập của bạn tới toàn bộ các tool mà một MCP server cung cấp. Khi bạn cần sử dụng chức năng bên ngoài, client sẽ xử lý toàn bộ việc truyền message và các chi tiết giao thức thay cho bạn.

## Giao tiếp không phụ thuộc tầng truyền tải (Transport Agnostic)

Một trong những thế mạnh cốt lõi của MCP là tính không phụ thuộc vào phương thức truyền tải (transport agnostic) — cách nói hoa mỹ để diễn tả rằng client và server có thể giao tiếp với nhau qua nhiều phương thức khác nhau. Cách thiết lập phổ biến nhất là chạy cả MCP client lẫn MCP server trên cùng một máy, nơi chúng giao tiếp qua luồng nhập/xuất chuẩn (standard input/output).

Tuy nhiên, bạn không bị giới hạn ở cách tiếp cận đó. MCP client và MCP server cũng có thể kết nối qua:

- HTTP

- WebSockets

- Nhiều giao thức mạng khác

## Các loại thông điệp

Sau khi kết nối, client và server sẽ trao đổi các loại thông điệp cụ thể được định nghĩa trong đặc tả MCP. Những loại chính bạn sẽ làm việc cùng gồm:

ListToolsRequest/ListToolsResult: Client hỏi server "bạn cung cấp những tool nào?" và nhận lại danh sách đầy đủ các chức năng hiện có.

CallToolRequest/CallToolResult: Client yêu cầu server "chạy tool cụ thể này với các tham số này" và nhận kết quả thực thi.

## Ví dụ luồng hoạt động hoàn chỉnh

Dưới đây là cách tất cả các thành phần phối hợp với nhau trong một tình huống thực tế. Giả sử người dùng hỏi "Tôi có những repository nào?" — đây là toàn bộ luồng giao tiếp:

Quy trình bắt đầu khi người dùng gửi câu hỏi của họ đến server của bạn. Nhưng trước khi server của bạn có thể nhờ Claude hỗ trợ, nó cần biết những tool nào đang sẵn có.

Server của bạn yêu cầu MCP client cung cấp danh sách các tool. Client gửi một `ListToolsRequest` đến MCP server và nhận lại một `ListToolsResult` chứa tất cả các tool sẵn có.

Giờ đây, server của bạn đã có mọi thứ cần thiết để gửi request ban đầu tới Claude: câu hỏi của người dùng kèm theo danh sách các tool sẵn có.

Claude phân tích các tool và quyết định cần gọi một tool để trả lời câu hỏi. Nó phản hồi bằng một yêu cầu tool use.

Server của bạn nhận ra Claude muốn chạy một tool, nhưng server của bạn không còn trực tiếp thực thi tool nữa — đó là nhiệm vụ của MCP server. Vì vậy, nó yêu cầu MCP client chạy tool đó với các tham số do Claude chỉ định.

MCP client gửi một `CallToolRequest` tới MCP server, sau đó MCP server thực hiện request thực tế tới GitHub để lấy danh sách repository của người dùng.

GitHub phản hồi với dữ liệu repository, sau đó MCP server đóng gói dữ liệu đó trong một `CallToolResult` và gửi trả lại cho MCP client.

MCP client chuyển kết quả tool lại cho server của bạn, rồi server của bạn gửi kết quả đó cho Claude như một phần của message tiếp theo.

Cuối cùng, Claude đã có đủ mọi thông tin cần thiết và tạo ra câu trả lời kiểu như "Các repository của bạn là...", rồi câu trả lời này được gửi ngược qua server của bạn về cho người dùng.

Đúng là luồng xử lý này gồm nhiều bước, nhưng mỗi thành phần đều có trách nhiệm rõ ràng. MCP client ẩn đi sự phức tạp trong giao tiếp với server, giúp bạn tập trung xây dựng logic ứng dụng của mình mà vẫn có thể truy cập vào các tool và dịch vụ bên ngoài mạnh mẽ.

---

## Phụ đề / Lời giảng Video

**[00:00]** Phần tiếp theo của Model Context Protocol (MCP) mà chúng ta sẽ tìm hiểu là client. Mục đích của client là cung cấp phương thức giao tiếp giữa server của bạn và một MCP server. Client này sẽ là điểm truy cập của bạn tới toàn bộ các tool được triển khai bởi server đó. Hiện tại, MCP có tính độc lập với giao thức truyền tải (transport agnostic). Đây là một thuật ngữ nghe có vẻ cầu kỳ, nhưng thực chất chỉ có nghĩa là client và server có thể giao tiếp qua nhiều giao thức khác nhau. Một cách rất phổ biến để chạy MCP server hiện nay là chạy trên cùng máy vật lý với MCP client, và nếu cả hai thành phần này chạy trên cùng một máy thì chúng có thể giao tiếp qua standard input/output (nhập xuất chuẩn) — đó cũng là thứ chúng ta sẽ thiết lập ở phần sau của chương này. Tuy nhiên, vẫn có những cách khác để kết nối MCP client với MCP server, chẳng hạn như kết nối qua HTTP, WebSockets hoặc nhiều phương thức hay kỹ thuật khác nhau. Khi kết nối giữa client và server đã được thiết lập, chúng giao tiếp bằng cách trao đổi các message. Những message cụ thể nào được phép sử dụng đều được định nghĩa bên trong đặc tả MCP (MCP spec). Một số loại message mà chúng ta sẽ tập trung vào là

**[01:04]** list tools request và list tools result. Đúng như bạn đoán, list tools request được gửi từ client tới server để yêu cầu server liệt kê toàn bộ các tool khác nhau mà nó cung cấp. Sau đó, server sẽ phản hồi bằng một message list tools result chứa danh sách tất cả các tool mà nó có thể cung cấp. Hai loại message phổ biến khác mà chúng ta sẽ gặp là call tool request và call tool result. Loại đầu tiên yêu cầu server chạy một tool với một số tham số cụ thể, còn loại thứ hai chứa kết quả của lần chạy tool đó. Đến thời điểm này, chúng ta đã nắm được khái niệm về server và client, nhưng tôi đoán có lẽ vẫn chưa thật sự rõ mọi thứ phối hợp với nhau như thế nào. Vì vậy, đây là điều chúng ta sẽ làm trong phần còn lại của video này: chúng ta sẽ cùng đi qua một ví dụ về lượt gọi giữa nhiều thành phần khác nhau.

**[01:51]** Quy trình này sẽ hơi nhiều bước một chút, nhưng hãy cùng hình dung sự giao tiếp diễn ra giữa người dùng, server mà chúng ta đang xây dựng, một MCP client, MCP server, GitHub với vai trò là nhà cung cấp dữ liệu mà chúng ta muốn truy cập, và Claude. Vậy hãy cùng đi qua từng bước một nhé. Điều đầu tiên diễn ra là người dùng gửi một truy vấn hoặc câu hỏi nào đó đến server của chúng ta, ví dụ như "Tôi có những repository nào?". Lúc này, server của chúng ta sẽ cần gửi một request tới Claude, nhưng trong request đó chúng ta muốn liệt kê toàn bộ các tool khác nhau mà Claude có thể sử dụng. Vì vậy, trước khi server có thể gửi request tới Claude, nó sẽ đi vòng qua MCP client và MCP server trước một chút. Cụ thể diễn ra như sau.

**[02:30]** Server nhận ra rằng nó cần có danh sách các tool để gửi kèm câu hỏi của người dùng tới Claude. Vì vậy, nó yêu cầu MCP client lấy danh sách tool. Tiếp theo, MCP client sẽ gửi một list tools request tới MCP server, và MCP server sẽ phản hồi bằng một list tools result. Khi MCP client đã có danh sách tool, nó sẽ trả danh sách đó lại cho server của chúng ta. Lúc này, server của chúng ta đã có mọi thứ cần thiết để gửi request ban đầu tới Claude: cả message gốc từ người dùng lẫn danh sách các tool cần đính kèm. Vì vậy, server có thể gửi request tới Claude với truy vấn đó cùng bộ tool này. Claude sẽ xem xét các tool và nhận ra rằng, để trả lời câu hỏi ban đầu của người dùng ở đây, mình thực sự cần gọi một tool.

**[03:15]** Vì vậy, Claude sẽ phản hồi bằng một phần message tool use. Lúc này, server của chúng ta nhận ra Claude muốn chạy một tool, nhưng server của chúng ta không còn trực tiếp phụ trách việc thực thi bất kỳ tool nào nữa. Thay vào đó, các tool sẽ được thực thi bởi MCP server. Do đó, để chạy tool mà Claude yêu cầu, server của chúng ta sẽ yêu cầu MCP client chạy tool đó với các tham số cụ thể do Claude cung cấp. Tuy nhiên, MCP client không trực tiếp chạy tool mà sẽ gửi một call tool request tới MCP server. MCP server nhận request đó và gửi một request tiếp theo tới GitHub. Đây chính là bước lấy danh sách các repository thuộc về người dùng này. GitHub sẽ phản hồi bằng danh sách repository đó. Sau đó, MCP server đóng gói dữ liệu này vào bên trong một call tool result và gửi trả lại cho MCP client. Tiếp theo, MCP client lại chuyển kết quả đó cho server của chúng ta. Giờ đây server của chúng ta đã có danh sách repository và có thể gửi một request tiếp theo tới Claude

**[04:21]** kèm theo phần tool result bên trong một user message. Kết quả tool result này sẽ bao gồm danh sách các repository mà Claude đã yêu cầu. Và giờ đây Claude đã có đủ mọi thông tin cần thiết để tạo ra câu trả lời cuối cùng. Nó sẽ viết ra một đoạn nội dung kiểu như "Các repository của bạn là...", rồi gửi ngược lại cho server của chúng ta. Và server của chúng ta sẽ chuyển câu trả lời đó về cho người dùng. Vâng, luồng xử lý này đúng là khá phức tạp. Lý do tôi muốn trình bày cho bạn toàn bộ quy trình này là vì chúng ta sẽ bắt gặp tất cả những thành phần này khi bắt đầu tự triển khai MCP client và MCP server tùy chỉnh của riêng mình ở phần sau.
