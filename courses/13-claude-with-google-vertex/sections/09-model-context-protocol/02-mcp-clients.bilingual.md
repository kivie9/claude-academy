# 9.2 — MCP clients
**Tiêu đề (VI):** Các MCP client
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289204
- **Bản tiếng Anh nguyên gốc:** [`02-mcp-clients.en.md`](./02-mcp-clients.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The MCP client serves as the communication bridge between your server and MCP servers. Think of it as your access point to all the tools that an MCP server provides. When you need to use external functionality, the client handles all the message passing and protocol details for you.

**VI:** MCP client đóng vai trò là cầu nối giao tiếp giữa server của bạn và các MCP server. Hãy xem nó như điểm truy cập của bạn tới toàn bộ các tool mà một MCP server cung cấp. Khi bạn cần sử dụng chức năng bên ngoài, client sẽ xử lý toàn bộ việc truyền message và các chi tiết giao thức thay cho bạn.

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
> Once connected, the client and server exchange specific message types defined in the MCP specification. The main ones you'll work with are:

**VI:** Sau khi kết nối, client và server sẽ trao đổi các loại thông điệp cụ thể được định nghĩa trong đặc tả MCP. Những loại chính bạn sẽ làm việc cùng gồm:

> **EN:**
> ListToolsRequest/ListToolsResult: The client asks the server "what tools do you provide?" and gets back a complete list of available functionality.

**VI:** ListToolsRequest/ListToolsResult: Client hỏi server "bạn cung cấp những tool nào?" và nhận lại danh sách đầy đủ các chức năng hiện có.

> **EN:**
> CallToolRequest/CallToolResult: The client tells the server "run this specific tool with these arguments" and receives the execution results.

**VI:** CallToolRequest/CallToolResult: Client yêu cầu server "chạy tool cụ thể này với các tham số này" và nhận kết quả thực thi.

## Real-World Example Flow
## Luồng Ví dụ Thực tế

> **EN:**
> Let's walk through a complete example to see how all these pieces work together. Imagine a user asks "What repositories do I have?" - here's the entire communication chain:

**VI:** Hãy cùng đi qua một ví dụ hoàn chỉnh để xem tất cả các thành phần này phối hợp với nhau như thế nào. Giả sử người dùng hỏi "Tôi có những repository nào?" — dưới đây là toàn bộ chuỗi giao tiếp:

> **EN:**
> The process starts when a user submits their question to your server. Your server realizes it needs to provide Claude with available tools before making the AI request.

**VI:** Quy trình bắt đầu khi người dùng gửi câu hỏi đến server của bạn. Server nhận thấy nó cần cung cấp cho Claude các tool khả dụng trước khi gửi yêu cầu tới AI.

> **EN:**
> Your server asks the MCP client for a tool list, which triggers a `ListToolsRequest` to the MCP server. The server responds with `ListToolsResult` containing all available tools.

**VI:** Server của bạn yêu cầu MCP client lấy danh sách tool, việc này kích hoạt một `ListToolsRequest` gửi tới MCP server. MCP server phản hồi bằng `ListToolsResult` chứa toàn bộ các tool khả dụng.

> **EN:**
> Now your server has everything needed to make the initial Claude request: the user's question plus the available tools. Claude analyzes the tools and decides it needs to call one to answer the question properly.

**VI:** Lúc này server của bạn đã có mọi thứ cần thiết để thực hiện yêu cầu ban đầu tới Claude: câu hỏi của người dùng cùng với các tool khả dụng. Claude phân tích các tool và quyết định cần gọi một tool để trả lời chính xác câu hỏi.

> **EN:**
> Claude responds with a tool use request. Your server recognizes this and asks the MCP client to execute the tool with Claude's specified arguments.

**VI:** Claude phản hồi bằng một yêu cầu tool use. Server của bạn nhận biết điều này và yêu cầu MCP client thực thi tool với các tham số mà Claude đã chỉ định.

> **EN:**
> The MCP client sends a `CallToolRequest` to the MCP server, which then makes the actual API call to GitHub to fetch the user's repositories.

**VI:** MCP client gửi một `CallToolRequest` tới MCP server, sau đó MCP server thực hiện lời gọi API thực tế tới GitHub để lấy danh sách repository của người dùng.

> **EN:**
> GitHub returns the repository data, which the MCP server wraps in a `CallToolResult` and sends back through the chain. Your server receives this data and can now make a follow-up request to Claude.

**VI:** GitHub trả về dữ liệu repository, và MCP server đóng gói dữ liệu đó trong một `CallToolResult` rồi gửi ngược lại qua chuỗi giao tiếp. Server của bạn nhận được dữ liệu này và giờ có thể gửi yêu cầu tiếp theo tới Claude.

> **EN:**
> The final step sends the tool results to Claude as part of a user message. Claude now has all the information needed to formulate a complete response about the user's repositories.

**VI:** Bước cuối cùng sẽ gửi kết quả của tool tới Claude như một phần của tin nhắn người dùng. Lúc này Claude đã có đầy đủ thông tin cần thiết để tổng hợp câu trả lời hoàn chỉnh về các repository của người dùng.

> **EN:**
> Yes, this flow involves many steps, but understanding it prepares you for implementing your own MCP clients and servers. Each component has a specific role, and the standardized message types ensure everything works together smoothly regardless of the underlying transport mechanism.

**VI:** Đúng là luồng này gồm khá nhiều bước, nhưng việc hiểu rõ nó sẽ giúp bạn sẵn sàng tự triển khai MCP client và MCP server của riêng mình. Mỗi thành phần đều có một vai trò cụ thể, và các kiểu thông điệp được chuẩn hóa giúp mọi thứ vận hành trơn tru với nhau bất kể cơ chế truyền tải (transport) bên dưới là gì.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next portion of model context protocol that we're going to investigate is the client. The purpose of the client is to provide a means of communication between your server and an MCP server. This client is going to be your access point to all the tools implemented by that server. Now MCP is transport agnostic. This is a fancy term that just says that the client and the server can communicate over a variety of different protocols. A very common way to run a MCP server right now is on the same physical machine as the MCP client. And if these two things are running on the same machine, then they can communicate over standard input output. And that's what we are going to be setting up later on inside this section. There are, however, other ways we can connect the MCP client with the MCP server. So they can also connect over HTTP or Web Sockets or any of a number of other varieties or techniques.

**VI [00:00]:** Phần tiếp theo của Model Context Protocol mà chúng ta sẽ tìm hiểu là client. Mục đích của client là cung cấp phương thức giao tiếp giữa server của bạn và một MCP server. Client này sẽ đóng vai trò là điểm truy cập của bạn tới toàn bộ các tool được triển khai bởi server đó. Hiện tại, MCP có tính độc lập với giao thức truyền tải (transport agnostic). Đây là một thuật ngữ chuyên môn chỉ việc client và server có thể giao tiếp qua nhiều giao thức khác nhau. Một cách rất phổ biến để chạy MCP server hiện nay là đặt trên cùng máy vật lý với MCP client. Và nếu cả hai thành phần này chạy trên cùng một máy, chúng có thể giao tiếp qua standard input/output (luồng nhập/xuất chuẩn). Đó cũng chính là cách chúng ta sẽ thiết lập ở phần sau của chương này. Tuy nhiên, vẫn có những cách khác để kết nối MCP client với MCP server. Chúng cũng có thể kết nối qua HTTP, WebSockets hoặc bất kỳ kỹ thuật hay phương thức đa dạng nào khác.

> **EN [00:50]:** Once a connection has been formed between the client and the server, they communicate by exchanging messages. The exact messages that are allowed are all defined inside of the MCP spec. Some of the message types that you and I are going to be focusing are the list tools request and the list tools result. As you guessed, list tools request is sent from the client to the server and asks the server to list out all the different tools that it provides. The server would then respond with a list tools result message, which contains a list of all the different tools that it can provide. Two other common message types that you and I are going to see are the call tool request and call tool result. The first will ask the server to run a tool with some particular arguments, and the second will contain the result of the tool run. Now, at this point in time, we've got this idea of a server and a client. But I suspect it's probably not really clear how all this stuff really works together. So here's what we're going to do in the remainder of this video. We are going to walk through a example call between a lot of different things. So it's going to be kind of an involved

**VI [00:50]:** Một khi kết nối đã được thiết lập giữa client và server, chúng sẽ giao tiếp bằng cách trao đổi các thông điệp. Những thông điệp cụ thể nào được phép sử dụng đều được định nghĩa rõ trong đặc tả MCP. Một số loại thông điệp mà bạn và tôi sẽ tập trung tìm hiểu là ListToolsRequest và ListToolsResult (yêu cầu và kết quả liệt kê tool). Đúng như bạn đoán, ListToolsRequest được gửi từ client tới server để yêu cầu server liệt kê tất cả các tool khác nhau mà nó cung cấp. Sau đó, server sẽ phản hồi bằng thông điệp ListToolsResult, chứa danh sách toàn bộ các tool mà nó có thể cung cấp. Hai loại thông điệp phổ biến khác mà chúng ta sẽ gặp là CallToolRequest và CallToolResult (yêu cầu và kết quả gọi tool). Loại đầu tiên yêu cầu server chạy một tool với một số đối số cụ thể, còn loại thứ hai chứa kết quả của lần chạy tool đó. Đến đây, chúng ta đã có hình dung về server và client. Nhưng tôi đoán có lẽ vẫn chưa thực sự rõ tất cả những thành phần này phối hợp với nhau như thế nào. Vì vậy, trong phần còn lại của video này, chúng ta sẽ cùng đi qua một ví dụ về lượt gọi giữa rất nhiều thành phần khác nhau. Quá trình này sẽ hơi phức tạp một chút,

> **EN [01:53]:** process. But we're going to imagine the communication that goes on between a user or a server that we're putting together. An MCP client, the MCP server, GitHub as some provider that we're trying to access some data from, and Claude. So let's get to it. Again, Stephen Grider. First thing we would expect to happen is a user to submit some kind of query or question to our server, like what repositories do I have? At this point, it would be up to our server to make a request off to Claude. But in that request, we want to list out all the different tools that Claude has access to. So before our server can make the request off to Claude, it's first going to go through a little side detour through the MCP client and the server. So here's what happens. The server is going to realize that it needs to see a list of tools to send off to Claude, along with the user's query. So it's going to ask the MCP client to get a list of tools. The MCP client, in turn, is going to send a list tools request off to the server, and the server will respond with a list tools result.

**VI [01:53]:** quy trình. Nhưng chúng ta sẽ hình dung quá trình giao tiếp diễn ra giữa người dùng, một server do chúng ta xây dựng, một MCP client, MCP server, GitHub đóng vai trò là bên cung cấp mà chúng ta đang muốn truy xuất dữ liệu, và Claude. Vậy hãy bắt đầu thôi. Một lần nữa, Stephen Grider. Điều đầu tiên chúng ta kỳ vọng sẽ xảy ra là người dùng gửi một truy vấn hoặc câu hỏi nào đó tới server của chúng ta, chẳng hạn như tôi có những repository nào? Tại thời điểm này, server của chúng ta sẽ có nhiệm vụ gửi một yêu cầu tới Claude. Nhưng trong yêu cầu đó, chúng ta muốn liệt kê tất cả các tool khác nhau mà Claude có quyền truy cập. Vì vậy, trước khi server có thể gửi yêu cầu tới Claude, nó sẽ đi qua một nhánh phụ nhỏ thông qua MCP client và MCP server. Cụ thể diễn ra như sau: server sẽ nhận thấy mình cần có một danh sách tool để gửi kèm câu hỏi của người dùng tới Claude. Do đó, nó sẽ yêu cầu MCP client lấy danh sách tool. Đổi lại, MCP client sẽ gửi một yêu cầu liệt kê tool tới server, và server sẽ phản hồi bằng một kết quả danh sách tool.

> **EN [02:49]:** Now that our MCP client has a list of the tools, it will give that list of tools back to the server. And now our server has everything it needs to make an initial request off to Claude. It has both the original message from the user and a list of tools to include. So our server can make a request off to Claude with that query and the set of tools. Claude is going to take a look at the tools and realize, you know what, in order to answer the user's original question right here, I really want to call a tool. So Claude would respond with some tool use message part. At this point, our server is going to realize that Claude wants to run a tool. But our server is no longer really in charge of executing any tools. Instead, our tools are going to be executed by the MCP server.

**VI [02:49]:** Giờ đây khi MCP client đã có danh sách các tool, nó sẽ trả danh sách tool đó về cho server của chúng ta. Lúc này server đã có mọi thứ cần thiết để gửi yêu cầu ban đầu tới Claude: cả thông điệp gốc từ người dùng lẫn danh sách các tool đi kèm. Vì vậy, server có thể gửi yêu cầu tới Claude cùng truy vấn đó và tập hợp các tool. Claude sẽ xem qua các tool và nhận ra rằng, để trả lời được câu hỏi ban đầu của người dùng ở đây, mình thực sự cần gọi một tool. Do đó, Claude sẽ phản hồi bằng một phần thông điệp tool use. Tại thời điểm này, server của chúng ta nhận ra Claude muốn chạy một tool. Nhưng server của chúng ta không còn là bên trực tiếp thực thi bất kỳ tool nào nữa. Thay vào đó, các tool sẽ được thực thi bởi MCP server.

> **EN [03:32]:** So in order to run the tool that Claude is asking for, our server is going to ask the MCP client to run a tool with some particular arguments that were provided by Claude. The MCP client, however, doesn't actually run the tool. It's going to send a call tool request off to the MCP server. The MCP server will receive that request and make a follow request off to GitHub. So this is where we would actually be getting a list of repositories that belong to this particular user. GitHub would respond with that list of repositories. Then the MCP server would wrap up that data inside of a call tool result and send that back to the MCP client. Then the MCP client in turn would hand the result off to our server.

**VI [03:32]:** Vì thế, để chạy tool mà Claude đang yêu cầu, server của chúng ta sẽ nhờ MCP client chạy tool đó với các đối số cụ thể do Claude cung cấp. Tuy nhiên, bản thân MCP client không thực sự chạy tool. Nó sẽ gửi một CallToolRequest tới MCP server. MCP server nhận yêu cầu đó và thực hiện một yêu cầu tiếp theo tới GitHub. Đây chính là nơi chúng ta thực sự lấy được danh sách các repository thuộc về người dùng cụ thể này. GitHub sẽ phản hồi kèm danh sách repository đó. Sau đó, MCP server sẽ đóng gói dữ liệu đó vào trong một CallToolResult rồi gửi ngược lại cho MCP client. Tiếp đến, MCP client lại chuyển kết quả đó về cho server của chúng ta.

> **EN [04:15]:** Now our server has the list of repositories and it can make a follow up request to Claude with the tool result part inside of a user message. So this tool result would include the list of repositories that Claude was asking for. And now Claude has all the information it needs to formulate a final response. So it'll write out some text of something like your repositories are, and then send that back to our server, and our server would send it on back to our user. All right, so this flow, yes, it is rather complicated. The reason I want to show you this is that we are going to see all these different pieces as you and I start to implement our own custom MCP client and MCP server a little bit later on.

**VI [04:15]:** Giờ đây server của chúng ta đã có danh sách repository và có thể gửi một yêu cầu tiếp theo tới Claude kèm phần tool result nằm trong một user message. Phần tool result này sẽ bao gồm danh sách các repository mà Claude đã yêu cầu. Và bây giờ Claude đã có toàn bộ thông tin cần thiết để xây dựng phản hồi cuối cùng. Nó sẽ viết ra đoạn văn bản đại loại như "Các repository của bạn gồm...", rồi gửi lại cho server của chúng ta, và server sẽ chuyển tiếp câu trả lời đó về cho người dùng. Được rồi, đúng là luồng này khá phức tạp. Lý do tôi muốn trình bày cho bạn thấy toàn bộ quy trình này là vì chúng ta sẽ gặp lại tất cả các mảnh ghép này khi bạn và tôi bắt đầu tự triển khai MCP client và MCP server tùy chỉnh ở phần sau.
