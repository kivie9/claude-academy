# 9.2 — Các MCP client

- **Khóa học:** Xây dựng ứng dụng với Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287775
- **Bản tiếng Anh gốc:** [`02-mcp-clients.en.md`](./02-mcp-clients.en.md)

---

MCP client đóng vai trò là cầu nối giao tiếp giữa server của bạn và các MCP server. Hãy hình dung nó như điểm truy cập của bạn tới toàn bộ các tool mà một MCP server cung cấp. Khi bạn cần sử dụng các tool hoặc dịch vụ bên ngoài, client sẽ xử lý toàn bộ việc truyền thông điệp và các chi tiết giao thức giúp bạn.

## Giao tiếp không phụ thuộc tầng truyền tải (Transport Agnostic)

Một trong những thế mạnh cốt lõi của MCP là tính không phụ thuộc vào phương thức truyền tải (transport agnostic) — cách nói hoa mỹ để diễn tả rằng client và server có thể giao tiếp với nhau qua nhiều phương thức khác nhau. Cách thiết lập phổ biến nhất là chạy cả MCP client lẫn MCP server trên cùng một máy, nơi chúng giao tiếp qua luồng nhập/xuất chuẩn (standard input/output).

Tuy nhiên, bạn không bị giới hạn ở cách tiếp cận đó. MCP client và MCP server cũng có thể kết nối qua:

- HTTP

- WebSockets

- Nhiều giao thức mạng khác

## Các loại thông điệp

Sau khi kết nối, client và server sẽ trao đổi các loại thông điệp cụ thể được định nghĩa trong đặc tả MCP. Những loại thông điệp chính mà bạn sẽ làm việc cùng gồm:

ListToolsRequest/ListToolsResult: Client hỏi server "bạn cung cấp những tool nào?" và nhận lại danh sách các tool khả dụng.

CallToolRequest/CallToolResult: Client yêu cầu server chạy một tool cụ thể với các đối số nhất định, sau đó nhận kết quả trả về.

## Ví dụ luồng hoạt động hoàn chỉnh

Dưới đây là cách tất cả các thành phần phối hợp với nhau trong một tình huống thực tế. Giả sử người dùng hỏi "Tôi có những repository nào?" — đây là toàn bộ luồng giao tiếp:

Quá trình bắt đầu khi người dùng gửi một truy vấn đến server của bạn. Server nhận ra rằng nó cần cung cấp cho Claude danh sách các tool khả dụng trước khi gửi yêu cầu.

Server của bạn yêu cầu MCP client lấy danh sách tool; MCP client gửi một `ListToolsRequest` đến MCP server và nhận lại một `ListToolsResult`.

Lúc này, server của bạn đã có mọi thứ cần thiết để gửi yêu cầu đầu tiên tới Claude — bao gồm cả câu hỏi của người dùng lẫn các tool khả dụng.

Claude xem xét các tool và quyết định cần gọi một tool để trả lời câu hỏi. Nó phản hồi bằng một yêu cầu tool use.

Server của bạn yêu cầu MCP client thực thi tool mà Claude đã đề nghị. MCP client gửi một `CallToolRequest` tới MCP server, sau đó MCP server thực hiện yêu cầu thực tế đến GitHub.

GitHub trả về dữ liệu repository, dữ liệu này đi ngược lại qua MCP server dưới dạng `CallToolResult`, rồi đến MCP client và cuối cùng về server của bạn.

Server của bạn gửi kết quả tool trở lại cho Claude trong một thông điệp tiếp theo. Giờ đây Claude đã có đầy đủ thông tin cần thiết để xây dựng câu trả lời hoàn chỉnh.

Cuối cùng, Claude phản hồi bằng câu trả lời đã được định dạng, và server của bạn chuyển tiếp câu trả lời đó lại cho người dùng.

Đúng là luồng xử lý này gồm khá nhiều bước, nhưng mỗi thành phần đều có trách nhiệm rõ ràng. MCP client trừu tượng hóa sự phức tạp của việc giao tiếp với server, giúp bạn tập trung xây dựng logic ứng dụng của mình. Khi chúng ta tự triển khai MCP client và MCP server riêng, bạn sẽ thấy từng mảnh ghép kết hợp với nhau như thế nào trong thực tế.

---

## Phụ đề / Lời giảng Video

**[00:00]** Phần tiếp theo của Model Context Protocol mà chúng ta sẽ tìm hiểu là client. Mục đích của client là cung cấp phương thức giao tiếp giữa server của bạn và một MCP server. Client này sẽ là điểm truy cập của bạn tới toàn bộ các tool được triển khai bởi server đó. Điểm đáng chú ý là MCP không phụ thuộc vào phương thức truyền tải (transport agnostic). Đây là một thuật ngữ nghe có vẻ cầu kỳ, nhưng đơn giản là client và server có thể giao tiếp qua nhiều giao thức khác nhau. Hiện nay, một cách rất phổ biến để chạy MCP server là đặt nó trên cùng một máy vật lý với MCP client. Và nếu cả hai thành phần này chạy trên cùng một máy, chúng có thể giao tiếp qua luồng nhập/xuất chuẩn (standard input/output). Đó cũng là cách mà chúng ta sẽ thiết lập ở phần sau của chương này. Tuy nhiên, vẫn có những cách khác để kết nối MCP client với MCP server. Chẳng hạn, chúng cũng có thể kết nối qua HTTP, WebSockets hoặc nhiều phương thức hay kỹ thuật khác.

**[00:50]** Một khi kết nối đã được thiết lập giữa client và server, chúng sẽ giao tiếp bằng cách trao đổi các thông điệp. Những thông điệp cụ thể nào được phép sử dụng đều được định nghĩa rõ trong đặc tả MCP. Một số loại thông điệp mà bạn và tôi sẽ tập trung tìm hiểu là ListToolsRequest và ListToolsResult (yêu cầu và kết quả liệt kê tool). Đúng như bạn đoán, ListToolsRequest được gửi từ client tới server để yêu cầu server liệt kê tất cả các tool khác nhau mà nó cung cấp. Sau đó, server sẽ phản hồi bằng thông điệp ListToolsResult, chứa danh sách toàn bộ các tool mà nó có thể cung cấp. Hai loại thông điệp phổ biến khác mà chúng ta sẽ gặp là CallToolRequest và CallToolResult (yêu cầu và kết quả gọi tool). Loại đầu tiên yêu cầu server chạy một tool với một số đối số cụ thể, còn loại thứ hai chứa kết quả của lần chạy tool đó. Đến đây, chúng ta đã có hình dung về server và client. Nhưng tôi đoán có lẽ vẫn chưa thực sự rõ tất cả những thành phần này phối hợp với nhau như thế nào. Vì vậy, trong phần còn lại của video này, chúng ta sẽ cùng đi qua một ví dụ về lượt gọi giữa rất nhiều thành phần khác nhau. Quá trình này sẽ hơi phức tạp một chút,

**[01:53]** nhưng chúng ta sẽ hình dung quá trình giao tiếp diễn ra giữa người dùng, một server do chúng ta tự dựng, một MCP client, MCP server, GitHub đóng vai trò nhà cung cấp mà chúng ta muốn truy xuất dữ liệu, và Claude. Vậy hãy bắt đầu nhé. Một lần nữa, Stephen Grider — điều đầu tiên chúng ta kỳ vọng sẽ xảy ra là người dùng gửi một truy vấn hoặc câu hỏi nào đó đến server của chúng ta, ví dụ như "Tôi có những repository nào?". Lúc này, server của chúng ta có nhiệm vụ gửi yêu cầu tới Claude. Nhưng trong yêu cầu đó, chúng ta muốn liệt kê toàn bộ các tool khác nhau mà Claude có quyền truy cập. Vì vậy, trước khi server có thể gửi yêu cầu tới Claude, nó sẽ rẽ nhánh một chút qua MCP client và MCP server. Cụ thể, mọi thứ diễn ra như sau: Server nhận ra rằng nó cần có danh sách các tool để gửi kèm câu hỏi của người dùng tới Claude. Do đó, nó sẽ yêu cầu MCP client lấy danh sách tool. Đến lượt mình, MCP client sẽ gửi một ListToolsRequest tới MCP server, và MCP server sẽ phản hồi bằng một ListToolsResult.

**[02:49]** Giờ đây khi MCP client đã có danh sách các tool, nó sẽ trả danh sách tool đó về cho server của chúng ta. Lúc này server đã có mọi thứ cần thiết để gửi yêu cầu ban đầu tới Claude: cả thông điệp gốc từ người dùng lẫn danh sách các tool đi kèm. Vì vậy, server có thể gửi yêu cầu tới Claude cùng truy vấn đó và tập hợp các tool. Claude sẽ xem qua các tool và nhận ra rằng, để trả lời được câu hỏi ban đầu của người dùng ở đây, mình thực sự cần gọi một tool. Do đó, Claude sẽ phản hồi bằng một phần thông điệp tool use. Tại thời điểm này, server của chúng ta nhận ra Claude muốn chạy một tool. Nhưng server của chúng ta không còn là bên trực tiếp thực thi bất kỳ tool nào nữa. Thay vào đó, các tool sẽ được thực thi bởi MCP server.

**[03:32]** Vì thế, để chạy tool mà Claude đang yêu cầu, server của chúng ta sẽ nhờ MCP client chạy tool đó với các đối số cụ thể do Claude cung cấp. Tuy nhiên, bản thân MCP client không thực sự chạy tool. Nó sẽ gửi một CallToolRequest tới MCP server. MCP server nhận yêu cầu đó và thực hiện một yêu cầu tiếp theo tới GitHub. Đây chính là nơi chúng ta thực sự lấy được danh sách các repository thuộc về người dùng cụ thể này. GitHub sẽ phản hồi kèm danh sách repository đó. Sau đó, MCP server sẽ đóng gói dữ liệu đó vào trong một CallToolResult rồi gửi ngược lại cho MCP client. Tiếp đến, MCP client lại chuyển kết quả đó về cho server của chúng ta.

**[04:15]** Giờ đây server của chúng ta đã có danh sách repository và có thể gửi một yêu cầu tiếp theo tới Claude kèm phần tool result nằm trong một user message. Phần tool result này sẽ bao gồm danh sách các repository mà Claude đã yêu cầu. Và bây giờ Claude đã có toàn bộ thông tin cần thiết để xây dựng phản hồi cuối cùng. Nó sẽ viết ra đoạn văn bản đại loại như "Các repository của bạn gồm...", rồi gửi lại cho server của chúng ta, và server sẽ chuyển tiếp câu trả lời đó về cho người dùng. Được rồi, đúng là luồng này khá phức tạp. Lý do tôi muốn trình bày cho bạn thấy toàn bộ quy trình này là vì chúng ta sẽ gặp lại tất cả các mảnh ghép này khi bạn và tôi bắt đầu tự triển khai MCP client và MCP server tùy chỉnh ở phần sau.
