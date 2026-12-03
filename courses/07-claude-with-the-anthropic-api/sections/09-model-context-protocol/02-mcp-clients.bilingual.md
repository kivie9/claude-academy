# 9.2 — MCP clients
**Tiêu đề (VI):** Các MCP client
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287775
- **Bản tiếng Anh nguyên gốc:** [`02-mcp-clients.en.md`](./02-mcp-clients.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The MCP client serves as the communication bridge between your server and MCP servers. Think of it as your access point to all the tools that an MCP server provides. When you need to use external tools or services, the client handles all the message passing and protocol details for you.

**VI:** MCP client đóng vai trò là cầu nối giao tiếp giữa server của bạn và các MCP server. Hãy hình dung nó như điểm truy cập của bạn tới toàn bộ các tool mà một MCP server cung cấp. Khi bạn cần sử dụng các tool hoặc dịch vụ bên ngoài, client sẽ xử lý toàn bộ việc truyền thông điệp và các chi tiết giao thức giúp bạn.

## Transport Agnostic Communication
## Giao tiếp không phụ thuộc tầng truyền tải (Transport Agnostic)

> **EN:**
> One of MCP's key strengths is being transport agnostic - a fancy way of saying the client and server can talk to each other using different communication methods. The most common setup runs both the MCP client and server on the same machine, where they communicate through standard input/output.

**VI:** Một trong những thế mạnh cốt lõi của MCP là tính không phụ thuộc vào phương thức truyền tải (transport agnostic) — cách nói hoa mỹ để diễn tả rằng client và server có thể giao tiếp với nhau qua nhiều phương thức khác nhau. Cách thiết lập phổ biến nhất là chạy cả MCP client lẫn MCP server trên cùng một máy, nơi chúng giao tiếp qua luồng nhập/xuất chuẩn (standard input/output).

> **EN:**
> But you're not limited to that approach. MCP clients and servers can also connect over:

**VI:** Tuy nhiên, bạn không bị giới hạn ở cách tiếp cận đó. MCP client và MCP server cũng có thể kết nối qua:

> **EN:**
> - HTTP

**VI:** - HTTP

> **EN:**
> - WebSockets

**VI:** - WebSockets

> **EN:**
> - Various other network protocols

**VI:** - Nhiều giao thức mạng khác

## Message Types
## Các loại thông điệp

> **EN:**
> Once connected, the client and server exchange specific message types defined in the MCP specification. The main message types you'll work with are:

**VI:** Sau khi kết nối, client và server sẽ trao đổi các loại thông điệp cụ thể được định nghĩa trong đặc tả MCP. Những loại thông điệp chính mà bạn sẽ làm việc cùng gồm:

> **EN:**
> ListToolsRequest/ListToolsResult: The client asks the server "what tools do you provide?" and gets back a list of available tools.

**VI:** ListToolsRequest/ListToolsResult: Client hỏi server "bạn cung cấp những tool nào?" và nhận lại danh sách các tool khả dụng.

> **EN:**
> CallToolRequest/CallToolResult: The client asks the server to run a specific tool with certain arguments, then receives the results.

**VI:** CallToolRequest/CallToolResult: Client yêu cầu server chạy một tool cụ thể với các đối số nhất định, sau đó nhận kết quả trả về.

## Complete Flow Example
## Ví dụ luồng hoạt động hoàn chỉnh

> **EN:**
> Here's how all the pieces work together in a real scenario. Let's say a user asks "What repositories do I have?" - here's the complete communication flow:

**VI:** Dưới đây là cách tất cả các thành phần phối hợp với nhau trong một tình huống thực tế. Giả sử người dùng hỏi "Tôi có những repository nào?" — đây là toàn bộ luồng giao tiếp:

> **EN:**
> The process starts when a user submits a query to your server. Your server realizes it needs to provide Claude with a list of available tools before making the request.

**VI:** Quá trình bắt đầu khi người dùng gửi một truy vấn đến server của bạn. Server nhận ra rằng nó cần cung cấp cho Claude danh sách các tool khả dụng trước khi gửi yêu cầu.

> **EN:**
> Your server asks the MCP client for tools, which sends a `ListToolsRequest` to the MCP server and receives a `ListToolsResult` back.

**VI:** Server của bạn yêu cầu MCP client lấy danh sách tool; MCP client gửi một `ListToolsRequest` đến MCP server và nhận lại một `ListToolsResult`.

> **EN:**
> Now your server has everything needed to make the initial request to Claude - both the user's question and the available tools.

**VI:** Lúc này, server của bạn đã có mọi thứ cần thiết để gửi yêu cầu đầu tiên tới Claude — bao gồm cả câu hỏi của người dùng lẫn các tool khả dụng.

> **EN:**
> Claude examines the tools and decides it needs to call one to answer the question. It responds with a tool use request.

**VI:** Claude xem xét các tool và quyết định cần gọi một tool để trả lời câu hỏi. Nó phản hồi bằng một yêu cầu tool use.

> **EN:**
> Your server asks the MCP client to execute the tool Claude requested. The MCP client sends a `CallToolRequest` to the MCP server, which then makes the actual request to GitHub.

**VI:** Server của bạn yêu cầu MCP client thực thi tool mà Claude đã đề nghị. MCP client gửi một `CallToolRequest` tới MCP server, sau đó MCP server thực hiện yêu cầu thực tế đến GitHub.

> **EN:**
> GitHub returns the repository data, which flows back through the MCP server as a `CallToolResult`, then to the MCP client, and finally to your server.

**VI:** GitHub trả về dữ liệu repository, dữ liệu này đi ngược lại qua MCP server dưới dạng `CallToolResult`, rồi đến MCP client và cuối cùng về server của bạn.

> **EN:**
> Your server sends the tool results back to Claude in a follow-up message. Claude now has all the information it needs to formulate a complete response.

**VI:** Server của bạn gửi kết quả tool trở lại cho Claude trong một thông điệp tiếp theo. Giờ đây Claude đã có đầy đủ thông tin cần thiết để xây dựng câu trả lời hoàn chỉnh.

> **EN:**
> Finally, Claude responds with the formatted answer, which your server passes back to the user.

**VI:** Cuối cùng, Claude phản hồi bằng câu trả lời đã được định dạng, và server của bạn chuyển tiếp câu trả lời đó lại cho người dùng.

> **EN:**
> Yes, this flow involves many steps, but each component has a clear responsibility. The MCP client abstracts away the complexity of server communication, letting you focus on building your application logic. As we implement our own MCP client and server, you'll see how each piece fits together in practice.

**VI:** Đúng là luồng xử lý này gồm khá nhiều bước, nhưng mỗi thành phần đều có trách nhiệm rõ ràng. MCP client trừu tượng hóa sự phức tạp của việc giao tiếp với server, giúp bạn tập trung xây dựng logic ứng dụng của mình. Khi chúng ta tự triển khai MCP client và MCP server riêng, bạn sẽ thấy từng mảnh ghép kết hợp với nhau như thế nào trong thực tế.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next portion of model context protocol that we're going to investigate is the client. The purpose of the client is to provide a means of communication between your server and a MCP server. This client is going to be your access point to all the tools implemented by that server. Now MCP is transport agnostic. This is a fancy term that just says that the client and the server can communicate over a variety of different protocols. A very common way to run a MCP server right now is on the same physical machine as the MCP client. And if these two things are running on the same machine, then they can communicate over standard input output. And that's what we are going to be setting up later on inside this section. There are, however, other ways we can connect the MCP client with the MCP server. So they can also connect over HTTP or Web Sockets or any of a number of other varieties or techniques.

**VI [00:00]:** Phần tiếp theo của Model Context Protocol mà chúng ta sẽ tìm hiểu là client. Mục đích của client là cung cấp phương thức giao tiếp giữa server của bạn và một MCP server. Client này sẽ là điểm truy cập của bạn tới toàn bộ các tool được triển khai bởi server đó. Điểm đáng chú ý là MCP không phụ thuộc vào phương thức truyền tải (transport agnostic). Đây là một thuật ngữ nghe có vẻ cầu kỳ, nhưng đơn giản là client và server có thể giao tiếp qua nhiều giao thức khác nhau. Hiện nay, một cách rất phổ biến để chạy MCP server là đặt nó trên cùng một máy vật lý với MCP client. Và nếu cả hai thành phần này chạy trên cùng một máy, chúng có thể giao tiếp qua luồng nhập/xuất chuẩn (standard input/output). Đó cũng là cách mà chúng ta sẽ thiết lập ở phần sau của chương này. Tuy nhiên, vẫn có những cách khác để kết nối MCP client với MCP server. Chẳng hạn, chúng cũng có thể kết nối qua HTTP, WebSockets hoặc nhiều phương thức hay kỹ thuật khác.

> **EN [00:50]:** Once a connection has been formed between the client and the server, they communicate by exchanging messages. The exact messages that are allowed are all defined inside of the MCP spec. Some of the message types that you and I are going to be focusing are the list tools request and the list tools result. As you guessed, list tools request is sent from the client to the server and asks the server to list out all the different tools that it provides. The server would then respond with a list tools result message, which contains a list of all the different tools that it can provide. Two other common message types that you and I are going to see are the call tool request and call tool result. The first will ask the server to run a tool with some particular arguments, and the second will contain the result of the tool run. Now, at this point in time, we've got this idea of a server and a client. But I suspect it's probably not really clear how all this stuff really works together. So here's what we're going to do in the remainder of this video. We are going to walk through a example call between a lot of different things. So it's going to be kind of an involved

**VI [00:50]:** Một khi kết nối đã được thiết lập giữa client và server, chúng sẽ giao tiếp bằng cách trao đổi các thông điệp. Những thông điệp cụ thể nào được phép sử dụng đều được định nghĩa rõ trong đặc tả MCP. Một số loại thông điệp mà bạn và tôi sẽ tập trung tìm hiểu là ListToolsRequest và ListToolsResult (yêu cầu và kết quả liệt kê tool). Đúng như bạn đoán, ListToolsRequest được gửi từ client tới server để yêu cầu server liệt kê tất cả các tool khác nhau mà nó cung cấp. Sau đó, server sẽ phản hồi bằng thông điệp ListToolsResult, chứa danh sách toàn bộ các tool mà nó có thể cung cấp. Hai loại thông điệp phổ biến khác mà chúng ta sẽ gặp là CallToolRequest và CallToolResult (yêu cầu và kết quả gọi tool). Loại đầu tiên yêu cầu server chạy một tool với một số đối số cụ thể, còn loại thứ hai chứa kết quả của lần chạy tool đó. Đến đây, chúng ta đã có hình dung về server và client. Nhưng tôi đoán có lẽ vẫn chưa thực sự rõ tất cả những thành phần này phối hợp với nhau như thế nào. Vì vậy, trong phần còn lại của video này, chúng ta sẽ cùng đi qua một ví dụ về lượt gọi giữa rất nhiều thành phần khác nhau. Quá trình này sẽ hơi phức tạp một chút,

> **EN [01:53]:** process. But we're going to imagine the communication that goes on between a user or a server that we're putting together. A MCP client, the MCP server, GitHub as some provider that we're trying to access some data from, and Claude. So let's get to it. Again, Stephen Grider, first thing we would expect to happen is a user to submit some kind of query or question to our server, like what repositories do I have? At this point, it would be up to our server to make a request off to Claude. But in that request, we want to list out all the different tools that Claude has access to. So before our server can make the request off to Claude, it's first going to go through a little side detour through the MCP client and the server. So here's what happens. The server is going to realize that it needs to see a list of tools to send off to Claude, along with the user's query. So it's going to ask the MCP client to get a list of tools. The MCP client, in turn, is going to send a list tools request off to the server, and the server will respond with a list tools result.

**VI [01:53]:** nhưng chúng ta sẽ hình dung quá trình giao tiếp diễn ra giữa người dùng, một server do chúng ta tự dựng, một MCP client, MCP server, GitHub đóng vai trò nhà cung cấp mà chúng ta muốn truy xuất dữ liệu, và Claude. Vậy hãy bắt đầu nhé. Một lần nữa, Stephen Grider — điều đầu tiên chúng ta kỳ vọng sẽ xảy ra là người dùng gửi một truy vấn hoặc câu hỏi nào đó đến server của chúng ta, ví dụ như "Tôi có những repository nào?". Lúc này, server của chúng ta có nhiệm vụ gửi yêu cầu tới Claude. Nhưng trong yêu cầu đó, chúng ta muốn liệt kê toàn bộ các tool khác nhau mà Claude có quyền truy cập. Vì vậy, trước khi server có thể gửi yêu cầu tới Claude, nó sẽ rẽ nhánh một chút qua MCP client và MCP server. Cụ thể, mọi thứ diễn ra như sau: Server nhận ra rằng nó cần có danh sách các tool để gửi kèm câu hỏi của người dùng tới Claude. Do đó, nó sẽ yêu cầu MCP client lấy danh sách tool. Đến lượt mình, MCP client sẽ gửi một ListToolsRequest tới MCP server, và MCP server sẽ phản hồi bằng một ListToolsResult.

> **EN [02:49]:** Now that our MCP client has a list of the tools, it will give that list of tools back to the server. And now our server has everything it needs to make an initial request off to Claude. It has both the original message from the user and a list of tools to include. So our server can make a request off to Claude with that query and the set of tools. Claude is going to take a look at the tools and realize, you know what, in order to answer the user's original question right here, I really want to call a tool. So Claude would respond with some tool use message part. At this point, our server is going to realize that Claude wants to run a tool. But our server is no longer really in charge of executing any tools. Instead, our tools are going to be executed by the MCP server.

**VI [02:49]:** Giờ đây khi MCP client đã có danh sách các tool, nó sẽ trả danh sách tool đó về cho server của chúng ta. Lúc này server đã có mọi thứ cần thiết để gửi yêu cầu ban đầu tới Claude: cả thông điệp gốc từ người dùng lẫn danh sách các tool đi kèm. Vì vậy, server có thể gửi yêu cầu tới Claude cùng truy vấn đó và tập hợp các tool. Claude sẽ xem qua các tool và nhận ra rằng, để trả lời được câu hỏi ban đầu của người dùng ở đây, mình thực sự cần gọi một tool. Do đó, Claude sẽ phản hồi bằng một phần thông điệp tool use. Tại thời điểm này, server của chúng ta nhận ra Claude muốn chạy một tool. Nhưng server của chúng ta không còn là bên trực tiếp thực thi bất kỳ tool nào nữa. Thay vào đó, các tool sẽ được thực thi bởi MCP server.

> **EN [03:32]:** So in order to run the tool that Claude is asking for, our server is going to ask the MCP client to run a tool with some particular arguments that were provided by Claude. The MCP client, however, doesn't actually run the tool. It's going to send a call tool request off to the MCP server. The MCP server will receive that request and make a follow request off to GitHub. So this is where we would actually be getting a list of repositories that belong to this particular user. GitHub would respond with that list of repositories. Then the MCP server would wrap up that data inside of a call tool result and send that back to the MCP client. Then the MCP client in turn would hand the result off to our server.

**VI [03:32]:** Vì thế, để chạy tool mà Claude đang yêu cầu, server của chúng ta sẽ nhờ MCP client chạy tool đó với các đối số cụ thể do Claude cung cấp. Tuy nhiên, bản thân MCP client không thực sự chạy tool. Nó sẽ gửi một CallToolRequest tới MCP server. MCP server nhận yêu cầu đó và thực hiện một yêu cầu tiếp theo tới GitHub. Đây chính là nơi chúng ta thực sự lấy được danh sách các repository thuộc về người dùng cụ thể này. GitHub sẽ phản hồi kèm danh sách repository đó. Sau đó, MCP server sẽ đóng gói dữ liệu đó vào trong một CallToolResult rồi gửi ngược lại cho MCP client. Tiếp đến, MCP client lại chuyển kết quả đó về cho server của chúng ta.

> **EN [04:15]:** Now our server has the list of repositories and it can make a follow up request to Claude with the tool result part inside of a user message. So this tool result would include the list of repositories that Claude was asking for. And now Claude has all the information it needs to formulate a final response. So it'll write out some text of something like your repositories are, and then send that back to our server, and our server would send it on back to our user. All right, so this flow, yes, it is rather complicated. The reason I want to show you this is that we are going to see all these different pieces as you and I start to implement our own custom MCP client and MCP server a little bit later on.

**VI [04:15]:** Giờ đây server của chúng ta đã có danh sách repository và có thể gửi một yêu cầu tiếp theo tới Claude kèm phần tool result nằm trong một user message. Phần tool result này sẽ bao gồm danh sách các repository mà Claude đã yêu cầu. Và bây giờ Claude đã có toàn bộ thông tin cần thiết để xây dựng phản hồi cuối cùng. Nó sẽ viết ra đoạn văn bản đại loại như "Các repository của bạn gồm...", rồi gửi lại cho server của chúng ta, và server sẽ chuyển tiếp câu trả lời đó về cho người dùng. Được rồi, đúng là luồng này khá phức tạp. Lý do tôi muốn trình bày cho bạn thấy toàn bộ quy trình này là vì chúng ta sẽ gặp lại tất cả các mảnh ghép này khi bạn và tôi bắt đầu tự triển khai MCP client và MCP server tùy chỉnh ở phần sau.
