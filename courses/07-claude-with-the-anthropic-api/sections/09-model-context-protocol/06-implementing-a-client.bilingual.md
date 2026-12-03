# 9.6 — Implementing a client
**Tiêu đề (VI):** Triển khai client
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287793
- **Bản tiếng Anh nguyên gốc:** [`06-implementing-a-client.en.md`](./06-implementing-a-client.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we have our MCP server working, it's time to build the client side. The client is what allows our application to communicate with the MCP server and access its functionality.

**VI:** Giờ đây khi MCP server đã hoạt động, đã đến lúc xây dựng phía client. Client là thành phần cho phép ứng dụng của chúng ta giao tiếp với MCP server và truy cập các chức năng của nó.

## Understanding the Client Architecture
## Tìm hiểu kiến trúc Client

> **EN:**
> In most real-world projects, you'll either implement an MCP client OR an MCP server - not both. We're building both in this project just so you can see how they work together.

**VI:** Trong hầu hết các dự án thực tế, bạn sẽ triển khai một MCP client HOẶC một MCP server — chứ không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn có thể thấy cách chúng phối hợp hoạt động với nhau.

> **EN:**
> The MCP client consists of two main components:

**VI:** MCP client gồm hai thành phần chính:

> **EN:**
> - MCP Client - A custom class we create to make using the session easier

**VI:** - MCP Client - Một class tùy chỉnh do chúng ta tạo ra để giúp việc sử dụng session trở nên dễ dàng hơn

> **EN:**
> - Client Session - The actual connection to the server (part of the MCP Python SDK)

**VI:** - Client Session - Kết nối thực tế tới server (thuộc MCP Python SDK)

> **EN:**
> The client session requires proper resource cleanup when we're done with it. That's why we wrap it in our custom MCP Client class - to handle all that cleanup automatically.

**VI:** Client session đòi hỏi phải dọn dẹp tài nguyên đúng cách sau khi sử dụng xong. Đó là lý do chúng ta bọc nó trong class MCP Client tùy chỉnh — để xử lý tự động toàn bộ quá trình dọn dẹp đó.

## How the Client Fits Into Our Application
## Vai trò của Client trong ứng dụng

> **EN:**
> Remember our application flow? Our CLI code needs to do two main things with the MCP server:

**VI:** Bạn còn nhớ luồng ứng dụng của chúng ta chứ? Code CLI của chúng ta cần thực hiện hai việc chính với MCP server:

> **EN:**
> - Get a list of available tools to send to Claude

**VI:** - Lấy danh sách các tool khả dụng để gửi cho Claude

> **EN:**
> - Execute tools when Claude requests them

**VI:** - Thực thi các tool khi Claude yêu cầu

> **EN:**
> The MCP client provides these capabilities through simple method calls that our application code can use.

**VI:** MCP client cung cấp các khả năng này thông qua những lời gọi phương thức đơn giản mà code ứng dụng của chúng ta có thể sử dụng.

## Implementing the Core Methods
## Triển khai các phương thức cốt lõi

> **EN:**
> We need to implement two key methods in our client: `list_tools()` and `call_tool()`.

**VI:** Chúng ta cần triển khai hai phương thức chính trong client: `list_tools()` và `call_tool()`.

### List Tools Method
### Phương thức List Tools

> **EN:**
> This method gets all available tools from the server:

**VI:** Phương thức này lấy tất cả các tool hiện có từ server:

```
async def list_tools(self) -> list[types.Tool]:
    result = await self.session().list_tools()
    return result.tools
```

> **EN:**
> It's straightforward - we access our session (the connection to the server), call the built-in `list_tools()` function, and return the tools from the result.

**VI:** Cách hoạt động rất đơn giản — chúng ta truy cập vào session (kết nối tới server), gọi hàm `list_tools()` tích hợp sẵn, và trả về danh sách các tool từ kết quả.

### Call Tool Method
### Phương thức Call Tool

> **EN:**
> This method executes a specific tool on the server:

**VI:** Phương thức này thực thi một tool cụ thể trên server:

```
async def call_tool(
    self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
    return await self.session().call_tool(tool_name, tool_input)
```

> **EN:**
> We pass the tool name and input parameters (provided by Claude) to the server and return the result.

**VI:** Chúng ta truyền tên tool và các tham số đầu vào (do Claude cung cấp) tới server rồi trả về kết quả.

## Testing the Client
## Kiểm thử Client

> **EN:**
> To test our implementation, we can run the client directly. The file includes a testing harness that connects to our MCP server and calls our methods:

**VI:** Để kiểm thử phần triển khai, chúng ta có thể chạy trực tiếp file client. File này đã bao gồm sẵn một khung kiểm thử (testing harness) dùng để kết nối tới MCP server và gọi các phương thức của chúng ta:

```
async with MCPClient(
    command="uv", args=["run", "mcp_server.py"]
) as client:
    result = await client.list_tools()
    print(result)
```

> **EN:**
> When we run this test, we should see our tool definitions printed out, including the `read_doc_contents` and `edit_document` tools we created earlier.

**VI:** Khi chạy kiểm thử này, chúng ta sẽ thấy các định nghĩa tool được in ra, bao gồm hai tool `read_doc_contents` và `edit_document` mà chúng ta đã tạo trước đó.

## Putting It All Together
## Tổng kết lại

> **EN:**
> Now that our client can list tools and call them, we can test the complete flow. When we run our main application and ask Claude about a document:

**VI:** Giờ đây khi client đã có thể liệt kê và gọi các tool, chúng ta có thể kiểm thử toàn bộ luồng hoạt động. Khi chạy ứng dụng chính và hỏi Claude về một tài liệu:

> **EN:**
> - Our code uses the client to get available tools

**VI:** - Code của chúng ta sử dụng client để lấy danh sách các tool hiện có

> **EN:**
> - These tools are sent to Claude along with the user's question

**VI:** - Các tool này được gửi tới Claude cùng với câu hỏi của người dùng

> **EN:**
> - Claude decides to use the `read_doc_contents` tool

**VI:** - Claude quyết định sử dụng tool `read_doc_contents`

> **EN:**
> - Our code uses the client to execute that tool

**VI:** - Code của chúng ta sử dụng client để thực thi tool đó

> **EN:**
> - The result is sent back to Claude, who then responds to the user

**VI:** - Kết quả được gửi ngược lại cho Claude, và Claude sẽ phản hồi cho người dùng

> **EN:**
> For example, asking "What is the contents of the report.pdf document?" will trigger Claude to use our document reading tool, and we'll get back information about the 20m condenser tower document we set up in our server.

**VI:** Ví dụ, khi hỏi "What is the contents of the report.pdf document?" (Nội dung của tài liệu report.pdf là gì?), Claude sẽ kích hoạt tool đọc tài liệu của chúng ta, và chúng ta sẽ nhận lại thông tin về tài liệu tháp ngưng tụ 20m (20m condenser tower) mà chúng ta đã thiết lập trong server.

> **EN:**
> The client acts as the bridge between our application logic and the MCP server, making it easy to access server functionality without worrying about the underlying connection details.

**VI:** Client đóng vai trò là cầu nối giữa logic ứng dụng của chúng ta và MCP server, giúp truy cập các chức năng của server một cách dễ dàng mà không cần lo lắng về các chi tiết kết nối bên dưới.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that our server is in a good place, we're going to shift gears a little bit and start working on our MCP client. The client can be found inside the MCP client.py file inside the root project directory. Now before we do anything inside this file, I just want to give you a very quick reminder here. Remember what I told you about earlier. Usually in a typical project, we are either making use of a client or we are implementing a server. It's just in this one particular project that we are working on that we are doing both. Again, just so you can see both sides of the puzzle. Now the MCP client itself inside of this file is consisting of a single class. You'll notice there is a lot of code inside of here and it doesn't look quite as pretty as some of the code we just wrote out inside of the server.

**VI [00:00]:** Giờ đây khi server đã ổn thỏa, chúng ta sẽ chuyển hướng một chút và bắt đầu làm việc với MCP client. Bạn có thể tìm thấy client trong file `mcp_client.py` ở thư mục gốc của dự án. Trước khi làm bất cứ điều gì trong file này, tôi chỉ muốn nhắc nhanh lại một điều. Hãy nhớ những gì tôi đã nói với bạn trước đó: thông thường trong một dự án điển hình, chúng ta sẽ hoặc là sử dụng một client, hoặc là triển khai một server. Chỉ riêng trong dự án này chúng ta mới làm cả hai. Một lần nữa, điều này chỉ để bạn có thể thấy cả hai mảnh ghép của bức tranh tổng thể. Bản thân MCP client trong file này bao gồm một class duy nhất. Bạn sẽ thấy có khá nhiều code bên trong đây và trông nó không được gọn đẹp bằng phần code chúng ta vừa viết bên trong server.

> **EN [00:39]:** So let me tell you exactly what's going on inside this file and exactly why it is so large. Okay, so inside this file, we are making the MCP client class. This class is going to wrap up something called a client session. The client session is the actual connection to our MCP server. This client session is a part of the Anthropic Python SDK. So again, this session is what gives us this connection to the outside server. The session itself requires a little bit of resource cleanup. In other words, whenever we close down our program or decide that we don't need the server anymore, we have to go through a little bit of a cleanup process. And I have already written out a lot of that cleanup code inside of the MCP client class. So that's really why this class exists at all, just to make that cleanup a little bit easier. You can see some of that cleanup code inside of the Connect function and down a little bit lower.

**VI [00:39]:** Vậy để tôi giải thích chính xác điều gì đang diễn ra bên trong file này và tại sao nó lại dài như vậy. Bên trong file này, chúng ta đang tạo class MCP client. Class này sẽ bọc lấy một thứ gọi là client session. Client session chính là kết nối thực tế tới MCP server của chúng ta. Client session này là một phần của Anthropic Python SDK. Vậy nên một lần nữa, chính session này mang lại cho chúng ta kết nối tới server bên ngoài. Bản thân session đòi hỏi một chút thao tác dọn dẹp tài nguyên. Nói cách khác, bất cứ khi nào chúng ta đóng chương trình hoặc quyết định không cần dùng server nữa, chúng ta phải thực hiện một quy trình dọn dẹp nhỏ. Và tôi đã viết sẵn rất nhiều đoạn code dọn dẹp đó bên trong class MCP client rồi. Đó chính là lý do class này tồn tại — chỉ để giúp việc dọn dẹp đó trở nên dễ dàng hơn một chút. Bạn có thể thấy một phần code dọn dẹp đó bên trong hàm `connect` và kéo xuống dưới thêm một chút nữa,

> **EN [01:30]:** at the cleanup, async enter, and async exit functions as well. So it's very common practice to not just make use of this client session directly, instead very common to wrap it up inside of a larger class that's going to manage some of this different resource stuff for you. The next thing I want to clarify is why this client exists at all. So in other words, what is the client really doing for us here? Well, remember, this full that we looked at a little bit ago. So we had our code right here. And at certain points in time, we needed, say, a list of tools to send off to Claude. And then later on after that, we also needed to run a tool that was requested by Claude. In order to reach out to our MCP server and get this list of tools or to run a tool, that's where we are making use of the MCP client. So we can imagine that this client is exposing some functionality that belongs to the server to the rest of our codebase. So inside of our codebase, inside this project, specifically inside of the core directory, there is a lot of code already inside there that I put together that is making use of this class. So there is some other code that's going to

**VI [01:30]:** ở các hàm `cleanup`, `__aenter__` (async enter) và `__aexit__` (async exit) nữa. Vì vậy, một thực hành rất phổ biến là không sử dụng trực tiếp client session này, mà thay vào đó thường bọc nó lại trong một class lớn hơn để giúp bạn quản lý những phần tài nguyên khác nhau đó. Điều tiếp theo tôi muốn làm rõ là tại sao client này lại tồn tại. Nói cách khác, client thực sự đang làm gì cho chúng ta ở đây? Hãy nhớ lại luồng xử lý mà chúng ta đã xem cách đây một lúc. Chúng ta có phần code của mình ở ngay đây. Và tại những thời điểm nhất định, chúng ta cần, chẳng hạn như, một danh sách các tool để gửi tới Claude. Sau đó, chúng ta cũng cần chạy một tool do Claude yêu cầu. Để liên hệ với MCP server của chúng ta nhằm lấy danh sách tool này hoặc chạy một tool, đó chính là lúc chúng ta sử dụng MCP client. Vì vậy, chúng ta có thể hình dung client này đang đưa một số chức năng vốn thuộc về server ra cho phần còn lại của codebase sử dụng. Trong codebase của chúng ta, trong dự án này, cụ thể là bên trong thư mục `core`, tôi đã viết sẵn rất nhiều code đang sử dụng class này. Vì vậy sẽ có những đoạn code khác

> **EN [02:34]:** call Some of the different functions you see inside of here, like list tools, call tool, list prompts, get prompt, and so on. For right now, in this video, we're going to focus on implementing two functions, list tools and call tool. So as you just saw in the diagram, we looked at a moment ago, these two functions are going to be used in different parts of our code base to get a list of tools to provide off to Claude, and then eventually call a tool whenever Claude requests to call a tool. Implementing these two functions is going to be really simple and straightforward. So let me show you how we're going to do it. We'll first begin with list tools. I'm going to remove the two do inside there and replace it with result is await self.session. I'm going to call that like a function list underscore tools. And then I will return result dot tools. And that's it. So this is going to get access to our session, which is our actual connection to the MCP server. It's going to call a built-in function to get a definition or a list of all the different tools that are implemented by that server. I'm going to get back result and then just return the tools and that's it. Then we can implement call

**VI [02:34]:** gọi một số hàm khác nhau mà bạn thấy bên trong đây, như `list_tools`, `call_tool`, `list_prompts`, `get_prompt`, v.v. Hiện tại, trong video này, chúng ta sẽ tập trung triển khai hai hàm là `list_tools` và `call_tool`. Như bạn vừa thấy trong sơ đồ cách đây một lát, hai hàm này sẽ được sử dụng ở nhiều nơi khác nhau trong codebase để lấy danh sách các tool cung cấp cho Claude, và sau đó gọi một tool bất cứ khi nào Claude yêu cầu gọi tool đó. Việc triển khai hai hàm này sẽ rất đơn giản và trực diện. Hãy để tôi chỉ cho bạn cách thực hiện. Trước tiên chúng ta sẽ bắt đầu với `list_tools`. Tôi sẽ xóa phần TODO bên trong đó và thay bằng `result = await self.session.list_tools()`, gọi nó như một hàm `list_tools`. Sau đó tôi sẽ `return result.tools`. Và thế là xong. Đoạn code này sẽ truy cập vào session của chúng ta, vốn là kết nối thực tế tới MCP server. Nó sẽ gọi một hàm tích hợp sẵn để lấy định nghĩa hoặc danh sách tất cả các tool khác nhau được triển khai bởi server đó. Tôi sẽ nhận lại `result` rồi chỉ việc trả về danh sách tool là xong. Tiếp theo, chúng ta có thể triển khai `call_tool`

> **EN [03:36]:** tool right here in a very similar fashion. So this will be return a waitself.session, call tool, tool name, and tool input. Once again, getting access to the session, that is our connection to the server, and I'm going to attempt to call a very specific tool, the name the tool we passed in, along with the input parameters or input arguments to it, that were provided by Claude. Now, at this point in time, I would like to test out these two functions really quickly. To do so, we're going to go down to the bottom of this file, where I put together a very small testing harness for us. So down here, you'll notice I put together this testing block, so we can run this MCP client.py file directly. And if we do so, we're going to form a connection to our MCP server, and then we can just run some commands against it and just see what we get back. Notice that in your version of the code, there's a comment in there about changing the command and args right here in case you are not making use of UV. So if you're not using UV, make sure you take a look at that comment.

**VI [03:36]:** ngay tại đây theo một cách rất tương tự. Nó sẽ là `return await self.session.call_tool(tool_name, tool_input)`. Một lần nữa, chúng ta truy cập vào session — tức kết nối tới server — và tôi sẽ thử gọi một tool rất cụ thể, với tên tool mà chúng ta truyền vào cùng với các tham số đầu vào dành cho nó do Claude cung cấp. Giờ thì, tại thời điểm này, tôi muốn kiểm thử nhanh hai hàm này. Để làm vậy, chúng ta sẽ kéo xuống cuối file này, nơi tôi đã chuẩn bị sẵn một khung kiểm thử (testing harness) rất nhỏ cho chúng ta. Ở dưới đây, bạn sẽ thấy tôi đã tạo sẵn khối kiểm thử này để chúng ta có thể chạy trực tiếp file `mcp_client.py`. Và nếu làm vậy, chúng ta sẽ thiết lập một kết nối tới MCP server, sau đó có thể chạy một vài lệnh với nó và xem kết quả trả về là gì. Lưu ý rằng trong phiên bản code của bạn, có một dòng comment về việc thay đổi `command` và `args` ngay tại đây phòng trường hợp bạn không sử dụng `uv`. Vì vậy nếu bạn không dùng `uv`, hãy nhớ xem qua dòng comment đó.

> **EN [04:37]:** Inside of this with block, I'm going to add in a little bit of testing code. So I'll say result is await underscore client list tools. And then I'm going to just print out the result that we get back. So this should start up a copy of our MCP server, then attempt to get a list of all the different tools that are defined by it, and then just print out the result. To test this out, I will flip back over to my terminal and do a UV run, MCP underscore client.py. And as usual, if you are not making use of UV, you'll just do a Python MCP client.py. Okay, so I'll run that, and there is our list of tool definitions. So I can see inside of here that I have the read.contents tool, which we put together a little bit ago, and our edit document tool as well. Each one has a description and a input schema as well.

**VI [04:37]:** Bên trong khối `with` này, tôi sẽ thêm một chút code kiểm thử. Tôi sẽ viết `result = await client.list_tools()`, rồi sau đó chỉ việc in ra kết quả mà chúng ta nhận được. Đoạn code này sẽ khởi động một bản sao của MCP server, rồi thử lấy danh sách tất cả các tool khác nhau được định nghĩa bởi server đó, và in kết quả ra. Để kiểm thử, tôi sẽ chuyển sang terminal và chạy `uv run mcp_client.py`. Và như thường lệ, nếu bạn không dùng `uv`, bạn chỉ cần chạy `python mcp_client.py`. Được rồi, tôi sẽ chạy lệnh đó, và đây là danh sách các định nghĩa tool của chúng ta. Tôi có thể thấy bên trong đây có tool `read_doc_contents` mà chúng ta đã tạo cách đây một lúc, và cả tool `edit_document` nữa. Mỗi tool đều có phần mô tả (description) và cả một input schema đi kèm.

> **EN [05:33]:** So this is our tool definition, which will eventually be passed off to Claude. Now before we move on, there's one other thing I want to test. Remember, we just implemented the function that's going to allow us to list out some tools and pass them off to Claude and the function that's going to allow us to call a tool that is implemented by the MCP server and then pass the result off to Claude as well. I have already implemented the code that is going to call list tools and call tool for us somewhere else inside this project. So now that we have added in this functionality, now that we have defined these tools and the ability to call a particular tool, we can now run our CLI again and attempt to get Claude to make use of these tools. In other words, we can ask Claude to inspect the contents of some particular document and even edit a document.

**VI [05:33]:** Vậy đây chính là định nghĩa tool (tool definition) của chúng ta, phần này sau cùng sẽ được chuyển cho Claude. Trước khi đi tiếp, còn một điều nữa tôi muốn kiểm thử. Hãy nhớ rằng chúng ta vừa triển khai hàm cho phép liệt kê các tool để chuyển cho Claude, cũng như hàm cho phép gọi một tool được triển khai bởi MCP server rồi chuyển kết quả đó cho Claude. Tôi đã viết sẵn đoạn mã gọi hàm liệt kê tool và hàm gọi tool giúp chúng ta ở một nơi khác trong dự án này rồi. Vì vậy, giờ đây khi đã bổ sung chức năng này — tức là đã định nghĩa các tool và khả năng gọi một tool cụ thể — chúng ta có thể chạy lại CLI của mình và thử để Claude sử dụng các tool đó. Nói cách khác, chúng ta có thể yêu cầu Claude kiểm tra nội dung của một tài liệu cụ thể nào đó và thậm chí chỉnh sửa một tài liệu.

> **EN [06:17]:** So let me show you how we do that. Inside of my MCP server, I just want to give you a reminder that there is a document with a ID of report.pdf, and it has some texture of something like a 20 meter condenser tower. I'm going to go back over to my terminal, and I'm going to run my project with a UV run main.py. And then I'm going to ask Claude what is the contents of the report.pdf document. And make sure you put in exactly report.pdf here. And when we run this, we're sending off along with the request our list of tools.

**VI [06:17]:** Để tôi chỉ cho bạn cách thực hiện nhé. Bên trong MCP server của tôi, tôi chỉ muốn nhắc bạn rằng có một tài liệu với ID là `report.pdf`, chứa nội dung đại loại như về một tháp ngưng tụ cao 20 mét. Tôi sẽ quay lại terminal và chạy dự án của mình bằng lệnh `uv run main.py`. Sau đó, tôi sẽ hỏi Claude xem nội dung của tài liệu `report.pdf` là gì. Và bạn nhớ nhập chính xác `report.pdf` ở đây nhé. Khi chạy lệnh này, chúng ta cũng sẽ gửi kèm danh sách các tool cùng với yêu cầu.

> **EN [06:55]:** Claude is going to decide to use the read document tool. And it's going to get the contents of the document. And then we will see that yes, Claude was able to get the contents of that document. We are told that the report is something about a 20 meter condenser tower. All right, so at this point, we have added in some functionality around our client. Remember, the client is what allows us to access some functionality that is implemented inside of the MCP server. At this point in time, we have been able to list out some tools that are created by the server and execute a tool that has been implemented by the server.

**VI [06:55]:** Claude sẽ quyết định sử dụng tool đọc tài liệu, và nó sẽ lấy được nội dung của tài liệu đó. Sau đó, chúng ta sẽ thấy rằng đúng là Claude đã lấy được nội dung tài liệu. Kết quả trả về cho biết bản báo cáo nói về một tháp ngưng tụ cao 20 mét. Được rồi, đến bước này, chúng ta đã bổ sung một số chức năng xoay quanh client của mình. Hãy nhớ rằng client chính là thành phần cho phép chúng ta truy cập vào các chức năng được triển khai bên trong MCP server. Đến thời điểm hiện tại, chúng ta đã có thể liệt kê các tool do server tạo ra và thực thi một tool được triển khai bởi server.
