# 8.2 — MCP clients
**Tiêu đề (VI):** Các MCP client
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276793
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

## Complete Flow Example
## Ví dụ luồng hoạt động hoàn chỉnh

> **EN:**
> Here's how all the pieces work together in a real scenario. Let's say a user asks "What repositories do I have?" - here's the complete communication flow:

**VI:** Dưới đây là cách tất cả các thành phần phối hợp với nhau trong một tình huống thực tế. Giả sử người dùng hỏi "Tôi có những repository nào?" — đây là toàn bộ luồng giao tiếp:

> **EN:**
> The process starts when a user submits their question to your server. But before your server can ask Claude for help, it needs to know what tools are available.

**VI:** Quy trình bắt đầu khi người dùng gửi câu hỏi của họ đến server của bạn. Nhưng trước khi server của bạn có thể nhờ Claude hỗ trợ, nó cần biết những tool nào đang sẵn có.

> **EN:**
> Your server asks the MCP client for a list of tools. The client sends a `ListToolsRequest` to the MCP server and gets back a `ListToolsResult` with all available tools.

**VI:** Server của bạn yêu cầu MCP client cung cấp danh sách các tool. Client gửi một `ListToolsRequest` đến MCP server và nhận lại một `ListToolsResult` chứa tất cả các tool sẵn có.

> **EN:**
> Now your server has everything needed to make the initial request to Claude: the user's question plus the list of available tools.

**VI:** Giờ đây, server của bạn đã có mọi thứ cần thiết để gửi request ban đầu tới Claude: câu hỏi của người dùng kèm theo danh sách các tool sẵn có.

> **EN:**
> Claude analyzes the tools and decides it needs to call one to answer the question. It responds with a tool use request.

**VI:** Claude phân tích các tool và quyết định cần gọi một tool để trả lời câu hỏi. Nó phản hồi bằng một yêu cầu tool use.

> **EN:**
> Your server recognizes that Claude wants to run a tool, but your server doesn't execute tools directly anymore - that's the MCP server's job. So it asks the MCP client to run the tool with Claude's specified arguments.

**VI:** Server của bạn nhận ra Claude muốn chạy một tool, nhưng server của bạn không còn trực tiếp thực thi tool nữa — đó là nhiệm vụ của MCP server. Vì vậy, nó yêu cầu MCP client chạy tool đó với các tham số do Claude chỉ định.

> **EN:**
> The MCP client sends a `CallToolRequest` to the MCP server, which then makes the actual request to GitHub to fetch the user's repositories.

**VI:** MCP client gửi một `CallToolRequest` tới MCP server, sau đó MCP server thực hiện request thực tế tới GitHub để lấy danh sách repository của người dùng.

> **EN:**
> GitHub responds with the repository data, which the MCP server wraps in a `CallToolResult` and sends back to the MCP client.

**VI:** GitHub phản hồi với dữ liệu repository, sau đó MCP server đóng gói dữ liệu đó trong một `CallToolResult` và gửi trả lại cho MCP client.

> **EN:**
> The MCP client passes the tool result back to your server, which then sends it to Claude as part of a follow-up message.

**VI:** MCP client chuyển kết quả tool lại cho server của bạn, rồi server của bạn gửi kết quả đó cho Claude như một phần của message tiếp theo.

> **EN:**
> Finally, Claude has all the information it needs and formulates a response like "Your repositories are..." which gets sent back through your server to the user.

**VI:** Cuối cùng, Claude đã có đủ mọi thông tin cần thiết và tạo ra câu trả lời kiểu như "Các repository của bạn là...", rồi câu trả lời này được gửi ngược qua server của bạn về cho người dùng.

> **EN:**
> Yes, this flow involves many steps, but each component has a clear responsibility. The MCP client abstracts away the complexity of server communication, letting you focus on building your application logic while still having access to powerful external tools and services.

**VI:** Đúng là luồng xử lý này gồm nhiều bước, nhưng mỗi thành phần đều có trách nhiệm rõ ràng. MCP client ẩn đi sự phức tạp trong giao tiếp với server, giúp bạn tập trung xây dựng logic ứng dụng của mình mà vẫn có thể truy cập vào các tool và dịch vụ bên ngoài mạnh mẽ.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next portion of model context protocol that we're going to investigate is the client. The purpose of the client is to provide a means of communication between your server and a MCP server. This client is going to be your access point to all the tools implemented by that server. Now MCP is transport agnostic. This is a fancy term that just says that the client and the server can communicate over a variety of different protocols. A very common way to run a MCP server right now is on the same physical machine as the MCP client and if these two things are running on the same machine then they can communicate over standard input output and that's what we are going to be setting up later on inside this section. There are however other ways we can connect the MCP client with the MCP server so they can also connect over HTTP or WebSockets or any of a number of other varieties or techniques. Once a connection has been formed between the client and the server they communicate by exchanging messages. The exact messages that are allowed are all defined inside of the MCP spec. Some of the message types that you and I are going to be focusing are the

**VI [00:00]:** Phần tiếp theo của Model Context Protocol (MCP) mà chúng ta sẽ tìm hiểu là client. Mục đích của client là cung cấp phương thức giao tiếp giữa server của bạn và một MCP server. Client này sẽ là điểm truy cập của bạn tới toàn bộ các tool được triển khai bởi server đó. Hiện tại, MCP có tính độc lập với giao thức truyền tải (transport agnostic). Đây là một thuật ngữ nghe có vẻ cầu kỳ, nhưng thực chất chỉ có nghĩa là client và server có thể giao tiếp qua nhiều giao thức khác nhau. Một cách rất phổ biến để chạy MCP server hiện nay là chạy trên cùng máy vật lý với MCP client, và nếu cả hai thành phần này chạy trên cùng một máy thì chúng có thể giao tiếp qua standard input/output (nhập xuất chuẩn) — đó cũng là thứ chúng ta sẽ thiết lập ở phần sau của chương này. Tuy nhiên, vẫn có những cách khác để kết nối MCP client với MCP server, chẳng hạn như kết nối qua HTTP, WebSockets hoặc nhiều phương thức hay kỹ thuật khác nhau. Khi kết nối giữa client và server đã được thiết lập, chúng giao tiếp bằng cách trao đổi các message. Những message cụ thể nào được phép sử dụng đều được định nghĩa bên trong đặc tả MCP (MCP spec). Một số loại message mà chúng ta sẽ tập trung vào là

> **EN [01:04]:** list tools request and the list tools result. As you guessed list tools request is sent from the client to the server and it asks the server to list out all the different tools that it provides. The server will then respond with a list tools result message which contains a list of all the different tools that it can provide. Two other common message types that you and I are going to see are the call tool request and call tool result. The first will ask the server to run a tool with some particular arguments and the second will contain the result of the tool run. Now at this point in time we've got this idea of a server and a client but I suspect it's probably not really clear how all this stuff really works together. So here's what we're going to do in the remainder of this video. We are going to walk through an example call between a lot of different things.

**VI [01:04]:** list tools request và list tools result. Đúng như bạn đoán, list tools request được gửi từ client tới server để yêu cầu server liệt kê toàn bộ các tool khác nhau mà nó cung cấp. Sau đó, server sẽ phản hồi bằng một message list tools result chứa danh sách tất cả các tool mà nó có thể cung cấp. Hai loại message phổ biến khác mà chúng ta sẽ gặp là call tool request và call tool result. Loại đầu tiên yêu cầu server chạy một tool với một số tham số cụ thể, còn loại thứ hai chứa kết quả của lần chạy tool đó. Đến thời điểm này, chúng ta đã nắm được khái niệm về server và client, nhưng tôi đoán có lẽ vẫn chưa thật sự rõ mọi thứ phối hợp với nhau như thế nào. Vì vậy, đây là điều chúng ta sẽ làm trong phần còn lại của video này: chúng ta sẽ cùng đi qua một ví dụ về lượt gọi giữa nhiều thành phần khác nhau.

> **EN [01:51]:** So this will be kind of an involved process but we're going to imagine the communication that goes on between a user, our server that we're putting together, a MCP client, the MCP server, GitHub as some provider that we're trying to access some data from, and Claude. So let's get to it again step by step. First thing we would expect to happen is a user to submit some kind of query or question to our server, like what repositories do I have? At this point it would be up to our server to make a request off to Claude, but in that request we want to list out all the different tools that Claude has access to. So before our server can make the request off to Claude, it's first going to go through a little side detour through the MCP client and the server. So here's what happens.

**VI [01:51]:** Quy trình này sẽ hơi nhiều bước một chút, nhưng hãy cùng hình dung sự giao tiếp diễn ra giữa người dùng, server mà chúng ta đang xây dựng, một MCP client, MCP server, GitHub với vai trò là nhà cung cấp dữ liệu mà chúng ta muốn truy cập, và Claude. Vậy hãy cùng đi qua từng bước một nhé. Điều đầu tiên diễn ra là người dùng gửi một truy vấn hoặc câu hỏi nào đó đến server của chúng ta, ví dụ như "Tôi có những repository nào?". Lúc này, server của chúng ta sẽ cần gửi một request tới Claude, nhưng trong request đó chúng ta muốn liệt kê toàn bộ các tool khác nhau mà Claude có thể sử dụng. Vì vậy, trước khi server có thể gửi request tới Claude, nó sẽ đi vòng qua MCP client và MCP server trước một chút. Cụ thể diễn ra như sau.

> **EN [02:30]:** The server is going to realize that it needs to see a list of tools to send off to Claude, along with the user's query. So it's going to ask the MCP client to get a list of tools. The MCP client in turn is going to send a list tools request off to the server, and the server will respond with a list tools result. Now that our M CP client has a list of the tools, it will give that list of tools back to the server. And now our server has everything it needs to make an initial request off to Claude. It has both the original message from the user and a list of tools to include. So our server can make request off to Claude with that query and the set of tools. Claude is going to take a look at the tools and realize, you know what, in order to answer the user's original question right here, I really want to call a tool.

**VI [02:30]:** Server nhận ra rằng nó cần có danh sách các tool để gửi kèm câu hỏi của người dùng tới Claude. Vì vậy, nó yêu cầu MCP client lấy danh sách tool. Tiếp theo, MCP client sẽ gửi một list tools request tới MCP server, và MCP server sẽ phản hồi bằng một list tools result. Khi MCP client đã có danh sách tool, nó sẽ trả danh sách đó lại cho server của chúng ta. Lúc này, server của chúng ta đã có mọi thứ cần thiết để gửi request ban đầu tới Claude: cả message gốc từ người dùng lẫn danh sách các tool cần đính kèm. Vì vậy, server có thể gửi request tới Claude với truy vấn đó cùng bộ tool này. Claude sẽ xem xét các tool và nhận ra rằng, để trả lời câu hỏi ban đầu của người dùng ở đây, mình thực sự cần gọi một tool.

> **EN [03:15]:** So Claude would respond with some tool use message part. At this point, our server is going to realize that Claude wants to run a tool, but our server is no longer really in charge of executing any tools. Instead, our tools are going to be executed by the MCP server. So in order to run the tool that Claude is asking for, our server is going to ask the M CP client to run a tool with some particular arguments that were provided by Claude. The MCP client, however, doesn't actually run the tool is going to send a call tool request off to the MCP server. The MCP server will receive that request and make a follow request off to GitHub. So this is where we would actually be getting a list of repositories that belong to this particular user. GitHub would respond with that list of repositories. Then the MCP server would wrap up that data inside of a call tool result and send that back to the MCP client. Then the MCP client, in turn, would hand the result off to our server. Now our server has the list of repositories, and it can make a follow up request to Claude

**VI [03:15]:** Vì vậy, Claude sẽ phản hồi bằng một phần message tool use. Lúc này, server của chúng ta nhận ra Claude muốn chạy một tool, nhưng server của chúng ta không còn trực tiếp phụ trách việc thực thi bất kỳ tool nào nữa. Thay vào đó, các tool sẽ được thực thi bởi MCP server. Do đó, để chạy tool mà Claude yêu cầu, server của chúng ta sẽ yêu cầu MCP client chạy tool đó với các tham số cụ thể do Claude cung cấp. Tuy nhiên, MCP client không trực tiếp chạy tool mà sẽ gửi một call tool request tới MCP server. MCP server nhận request đó và gửi một request tiếp theo tới GitHub. Đây chính là bước lấy danh sách các repository thuộc về người dùng này. GitHub sẽ phản hồi bằng danh sách repository đó. Sau đó, MCP server đóng gói dữ liệu này vào bên trong một call tool result và gửi trả lại cho MCP client. Tiếp theo, MCP client lại chuyển kết quả đó cho server của chúng ta. Giờ đây server của chúng ta đã có danh sách repository và có thể gửi một request tiếp theo tới Claude

> **EN [04:21]:** with the tool result part inside of a user message. So this tool result would include the list of repositories that Claude was asking for. And now Claude has all the information it needs to formulate a final response. So it'll write out some text of something like your repositories are, and then send that back to our server. And our server would send it on back to our user. All right, so this flow, yes, it is rather complicated. The reason I want to show you this is that we are going to see all these different pieces as you and I start to implement our own custom MCP client and MCP server a little bit later on.

**VI [04:21]:** kèm theo phần tool result bên trong một user message. Kết quả tool result này sẽ bao gồm danh sách các repository mà Claude đã yêu cầu. Và giờ đây Claude đã có đủ mọi thông tin cần thiết để tạo ra câu trả lời cuối cùng. Nó sẽ viết ra một đoạn nội dung kiểu như "Các repository của bạn là...", rồi gửi ngược lại cho server của chúng ta. Và server của chúng ta sẽ chuyển câu trả lời đó về cho người dùng. Vâng, luồng xử lý này đúng là khá phức tạp. Lý do tôi muốn trình bày cho bạn toàn bộ quy trình này là vì chúng ta sẽ bắt gặp tất cả những thành phần này khi bắt đầu tự triển khai MCP client và MCP server tùy chỉnh của riêng mình ở phần sau.
