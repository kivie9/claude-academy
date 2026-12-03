# 8.6 — Implementing a client
**Tiêu đề (VI):** Triển khai client
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276802
- **Bản tiếng Anh nguyên gốc:** [`06-implementing-a-client.en.md`](./06-implementing-a-client.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Now that we have our MCP server working, it's time to build the client side. The client is what allows our application to communicate with the MCP server and access its functionality.

**VI:** Giờ đây khi MCP server đã hoạt động, đã đến lúc xây dựng phía client. Client là thành phần cho phép ứng dụng của chúng ta giao tiếp với MCP server và truy cập các chức năng của nó.

## Understanding the Client Architecture
## Tìm hiểu kiến trúc Client

> **EN:**
> Before diving into the code, let's clarify an important point about MCP projects. Normally, you'd implement either an MCP client or an MCP server - not both. We're building both in this project just so you can see how they work together.

**VI:** Trước khi đi sâu vào phần code, hãy làm rõ một điểm quan trọng về các dự án MCP. Thông thường, bạn sẽ chỉ triển khai một MCP client hoặc một MCP server — không phải cả hai. Trong dự án này, chúng ta xây dựng cả hai chỉ để bạn thấy cách chúng phối hợp với nhau.

> **EN:**
> The MCP client consists of two main components working together:

**VI:** MCP client bao gồm hai thành phần chính phối hợp cùng nhau:

> **EN:**
> - MCP Client - A custom class we create to make using the session easier

**VI:** - MCP Client - Một class tùy chỉnh do chúng ta tạo ra để giúp việc sử dụng session trở nên dễ dàng hơn

> **EN:**
> - Client Session - The actual connection to the server (part of the MCP Python SDK)

**VI:** - Client Session - Kết nối thực tế tới server (thuộc MCP Python SDK)

> **EN:**
> The client session handles the low-level communication but requires careful resource cleanup when your program shuts down. That's why we wrap it in our own class - to manage that cleanup automatically.

**VI:** Client session xử lý giao tiếp ở tầng thấp nhưng đòi hỏi việc dọn dẹp tài nguyên cẩn thận khi chương trình kết thúc. Đó là lý do chúng ta bọc nó trong một class riêng — để tự động quản lý quá trình dọn dẹp đó.

## How the Client Fits Into Our Application
## Vai trò của Client trong ứng dụng

> **EN:**
> Remember our application flow diagram? The client plays a crucial role in two key moments:

**VI:** Bạn còn nhớ sơ đồ luồng ứng dụng của chúng ta không? Client đóng vai trò then chốt ở hai thời điểm quan trọng:

> **EN:**
> Our CLI code uses the client to:

**VI:** Mã nguồn CLI của chúng ta sử dụng client để:

> **EN:**
> - Get a list of available tools to send to Claude

**VI:** - Lấy danh sách các tool khả dụng để gửi cho Claude

> **EN:**
> - Execute tools when Claude requests them

**VI:** - Thực thi các tool khi Claude yêu cầu

## Implementing Core Client Functions
## Triển khai các hàm cốt lõi của Client

> **EN:**
> Let's implement the two essential functions: `list_tools` and `call_tool`.

**VI:** Hãy triển khai hai hàm thiết yếu: `list_tools` và `call_tool`.

> **EN:**
> For `list_tools`, we need to connect to our session and request the available tools:

**VI:** Với `list_tools`, chúng ta cần kết nối tới session và yêu cầu danh sách các tool hiện có:

```
async def list_tools(self) -> list[types.Tool]:
    result = await self.session().list_tools()
    return result.tools
```

> **EN:**
> For `call_tool`, we pass the tool name and input parameters to the server:

**VI:** Với `call_tool`, chúng ta truyền tên tool và các tham số đầu vào tới server:

```
async def call_tool(
    self, tool_name: str, tool_input: dict
) -> types.CallToolResult | None:
    return await self.session().call_tool(tool_name, tool_input)
```

> **EN:**
> That's it! The session handles all the complex communication details for us.

**VI:** Vậy là xong! Session đã xử lý toàn bộ các chi tiết giao tiếp phức tạp giúp chúng ta.

## Testing the Client
## Kiểm thử Client

> **EN:**
> The client file includes a simple test harness at the bottom. You can run it directly to verify everything works:

**VI:** Tệp client có sẵn một bộ kiểm thử đơn giản ở cuối tệp. Bạn có thể chạy trực tiếp để xác nhận mọi thứ hoạt động bình thường:

```
uv run mcp_client.py
```

> **EN:**
> This will connect to your MCP server and print out the available tools. You should see output showing your tool definitions, including names, descriptions, and input schemas.

**VI:** Lệnh này sẽ kết nối tới MCP server của bạn và in ra các tool hiện có. Bạn sẽ thấy kết quả đầu ra hiển thị định nghĩa các tool, bao gồm tên, mô tả và input schema.

## Important Schema Differences
## Những khác biệt quan trọng về Schema

> **EN:**
> Here's a gotcha you need to know about: MCP tool definitions don't exactly match what Claude expects. The MCP spec has its own format for tool schemas, which is slightly different from what Bedrock requires.

**VI:** Đây là một điểm cần lưu ý: các định nghĩa tool của MCP không hoàn toàn khớp với những gì Claude mong đợi. Đặc tả MCP có định dạng riêng cho tool schema, hơi khác một chút so với yêu cầu của Bedrock.

> **EN:**
> Don't worry - there's already code in the project that handles this conversion automatically. The `to_bedrock_tools` function in `core/bedrock.py` translates MCP tool definitions into the format Claude understands.

**VI:** Đừng lo — trong dự án đã có sẵn code tự động xử lý việc chuyển đổi này. Hàm `to_bedrock_tools` trong `core/bedrock.py` sẽ chuyển đổi các định nghĩa tool MCP sang định dạng mà Claude hiểu được.

## Testing with Claude
## Kiểm thử với Claude

> **EN:**
> Now that both the server and client are working, you can test the complete flow. Try running your main application and asking Claude to read a document:

**VI:** Giờ đây khi cả server và client đều đã hoạt động, bạn có thể kiểm thử toàn bộ luồng. Hãy thử chạy ứng dụng chính và yêu cầu Claude đọc một tài liệu:

```
uv run main.py
```

> **EN:**
> Then ask: "What is the contents of the report.pdf document?"

**VI:** Sau đó hãy hỏi: "Nội dung của tài liệu report.pdf là gì?"

> **EN:**
> Claude will:

**VI:** Claude sẽ:

> **EN:**
> - Receive the list of available tools from your client

**VI:** - Nhận danh sách các tool hiện có từ client của bạn

> **EN:**
> - Decide to use the read_doc_contents tool

**VI:** - Quyết định sử dụng tool read_doc_contents

> **EN:**
> - Your client will execute that tool on the MCP server

**VI:** - Client của bạn sẽ thực thi tool đó trên MCP server

> **EN:**
> - Claude will receive the document contents and respond

**VI:** - Claude sẽ nhận nội dung tài liệu và phản hồi lại

> **EN:**
> The client acts as the bridge between your application code and the MCP server, making it easy to expose server functionality to Claude and other parts of your system.

**VI:** Client đóng vai trò là cầu nối giữa mã nguồn ứng dụng của bạn và MCP server, giúp dễ dàng cung cấp các chức năng của server cho Claude cũng như các phần khác trong hệ thống.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that our server is in a good place, we're going to shift gears a little bit and start working on our MCP client. The client can be found inside the MCP client, the .py file inside the root project directory. Now before we do anything inside this file, I just want to give you a very quick reminder here. Remember what I told you about earlier. Usually in a typical project, we are either making use of a client or we are implementing a server. It's just in this one particular project that we are working on that we are doing both. Again, just you can see both sides of the puzzle. The MCP client itself inside of this file is consisting of a single class. You'll notice there is a lot of code inside of here and it doesn't look quite as pretty as some of the code we just wrote out inside of the server.

**VI [00:00]:** Giờ đây khi server đã ổn thỏa, chúng ta sẽ chuyển hướng một chút và bắt đầu làm việc với MCP client. Bạn có thể tìm thấy client này trong file .py của MCP client nằm ở thư mục gốc của dự án. Trước khi thao tác gì trong file này, mình muốn nhắc lại nhanh một điều. Hãy nhớ những gì mình đã nói trước đó: thông thường trong một dự án điển hình, chúng ta chỉ sử dụng một client hoặc triển khai một server. Chỉ riêng trong dự án này chúng ta mới làm cả hai, một lần nữa là để bạn thấy được cả hai mảnh ghép của bức tranh. Bản thân MCP client trong file này chỉ gồm một class duy nhất. Bạn sẽ thấy bên trong có khá nhiều code và trông không gọn đẹp bằng phần code chúng ta vừa viết bên trong server.

> **EN [00:39]:** Let me tell you exactly what's going on inside this file and exactly why it is so large. Okay. So inside this file, we are making the MCP client class. This class is going to wrap up something called a client session. The client session is the actual connection to our MCP server. This client session is a part of the MCP Python SDK. So again, this session is what gives us this connection to the outside server. The session itself requires a little bit of resource cleanup. In other words, whenever we close down our program or decide that we don't need the server anymore, we have to go through a little bit of a cleanup process.

**VI [00:39]:** Hãy để mình giải thích chính xác chuyện gì đang diễn ra trong file này và tại sao nó lại dài như vậy. Trong file này, chúng ta tạo class MCP client. Class này sẽ bọc lấy một thứ gọi là client session. Client session chính là kết nối thực tế tới MCP server của chúng ta, và nó là một phần của MCP Python SDK. Nhắc lại là session này mang lại cho chúng ta kết nối tới server bên ngoài. Bản thân session đòi hỏi một chút công việc dọn dẹp tài nguyên. Nói cách khác, bất cứ khi nào chúng ta tắt chương trình hoặc xác định không cần dùng server nữa, chúng ta phải trải qua một quy trình dọn dẹp.

> **EN [01:14]:** And I have already written out a lot of that cleanup code inside of the MCP client class. So that's really why this class exists at all. Just to make that cleanup a little bit easier. You can see some of that cleanup code inside the connect function and down a little bit lower at the cleanup, async enter and async exit functions as well. So it's very common practice to not just make use of this client session directly. Instead, very common to a rapid up inside of a larger class that's going to manage some of this different resource stuff for you. The next thing I want to clarify is why this client exists at all. So in other words, what is the client really doing for us here?

**VI [01:14]:** Và mình đã viết sẵn rất nhiều đoạn code dọn dẹp đó bên trong class MCP client. Đó thực sự là lý do class này tồn tại — chỉ để giúp việc dọn dẹp đó trở nên dễ dàng hơn. Bạn có thể thấy một phần code dọn dẹp trong hàm connect và phía dưới một chút ở các hàm cleanup, async enter và async exit nữa. Vì vậy, thông lệ rất phổ biến là không sử dụng trực tiếp client session này, mà thường bọc nó vào bên trong một class lớn hơn để quản lý các phần tài nguyên khác nhau giúp bạn. Điều tiếp theo mình muốn làm rõ là tại sao client này lại tồn tại ngay từ đầu. Nói cách khác, client thực sự đang làm gì cho chúng ta ở đây?

> **EN [01:53]:** Well, remember this full that we looked at a little bit ago. So we had our code right here and at certain points in time, we needed, say, a list of tools to send off to Claude. And then later on after that, we also needed to run a tool that was requested by Claude. In order to reach out to our MCP server and get this list of tools or to run a tool, that's where we are making use of the MCP client. So we can imagine that this client is exposing some functionality that belongs to the server to the rest of our code base. So inside of our code base, inside this project, specifically inside of the core directory, there is a lot of code already inside there that I put together that is making use of this class.

**VI [01:53]:** Hãy nhớ lại luồng hoạt động mà chúng ta vừa xem lúc nãy. Chúng ta có phần code ở đây, và tại một số thời điểm nhất định, chúng ta cần chẳng hạn như danh sách các tool để gửi cho Claude. Sau đó, chúng ta cũng cần chạy một tool do Claude yêu cầu. Để liên hệ với MCP server và lấy danh sách tool này hoặc chạy một tool, đó chính là lúc chúng ta sử dụng MCP client. Vì vậy, bạn có thể hình dung client này đang cung cấp một số chức năng thuộc về server cho phần còn lại của codebase. Trong codebase của chúng ta, trong dự án này, cụ thể là bên trong thư mục core, có rất nhiều code mình đã chuẩn bị sẵn đang sử dụng class này.

> **EN [02:32]:** So there's some other code that's going to call some of the different functions you see inside of here, like list tools, call tool, list prompts, get prompt and so on. For right now in this video, we're going to focus on implementing two functions, list tools and call tool. So as you just saw in the diagram, we looked at a moment ago, these two functions are going to be used in different parts of our code base to get a list of tools to provide off to Claude, and eventually call a tool whenever Claude requests to call a tool. Implementing these two functions is going to be really simple and straightforward. So let me show you how we're going to do it. We'll first begin with list tools. I'm going to remove the to do inside there and replace it with result is await self dot session.

**VI [02:32]:** Do đó, có những đoạn code khác sẽ gọi các hàm khác nhau mà bạn thấy ở đây, như list tools, call tool, list prompts, get prompt, v.v. Hiện tại trong video này, chúng ta sẽ tập trung triển khai hai hàm là list tools và call tool. Như bạn vừa thấy trong sơ đồ lúc nãy, hai hàm này sẽ được dùng ở nhiều phần khác nhau trong codebase để lấy danh sách tool cung cấp cho Claude, và cuối cùng là gọi một tool bất cứ khi nào Claude yêu cầu thực hiện tool call. Việc triển khai hai hàm này cực kỳ đơn giản và trực diện. Hãy để mình chỉ cho bạn cách thực hiện. Trước tiên chúng ta sẽ bắt đầu với list tools. Mình sẽ xóa phần TODO bên trong đó và thay bằng result là await self chấm session...

> **EN [03:12]:** I'm going to call that like a function list underscore tools. And then I will return result dot tools. And that's it. So this is going to get access to our session, which is our actual connection to the MCP server. It's going to call a built-in function to get a definition or a list of all the different tools that are implemented by that server, I'm going to get back result and then just return the tools and that's it. Then we can implement call tool right here in a very similar fashion. So this will be return await self dot session, call tool, tool name and tool input.

**VI [03:12]:** Mình sẽ gọi nó như một hàm `list_tools`. Sau đó mình sẽ trả về `result.tools`. Vậy là xong. Đoạn này sẽ truy cập vào session — tức là kết nối thực tế tới MCP server của chúng ta. Nó sẽ gọi một hàm dựng sẵn để lấy định nghĩa hoặc danh sách tất cả các tool khác nhau do server đó triển khai, nhận về `result` rồi chỉ việc trả về phần `tools` là hoàn tất. Tiếp theo, chúng ta có thể triển khai `call_tool` ngay tại đây theo cách rất tương tự. Đoạn này sẽ là return await `self.session` gọi `call_tool` với `tool_name` và `tool_input`.

> **EN [03:49]:** Once again, getting access to the session, that is our connection to the server. And I'm going to attempt to call a very specific tool. The name, the tool will be passed in along with the input parameters or input arguments to it that were provided by Claude. Now at this point in time, I would like to test out these two functions really quickly. To do so, we're going to go down to the bottom of this file where I put together a very small testing harness for us. So down here, you'll notice I put together this testing block. So we can run this MCP client.py file directly. And if we do so, we're going to form a connection to our MCP server and then we can just run some commands against it and just see what we get back. Notice that in your version of the code, there's a comment in there about changing the command in ARGS right here in case you are not making use of UV.

**VI [03:49]:** Một lần nữa, chúng ta truy cập vào session — kết nối tới server — và thử gọi một tool rất cụ thể. Tên của tool sẽ được truyền vào cùng với các tham số đầu vào hoặc đối số đầu vào do Claude cung cấp. Giờ đây, mình muốn kiểm thử nhanh hai hàm này. Để làm vậy, chúng ta sẽ kéo xuống cuối file, nơi mình đã chuẩn bị sẵn một phần khung kiểm thử nhỏ. Ở dưới này, bạn sẽ thấy mình đã viết một khối kiểm thử để có thể chạy trực tiếp file `mcp_client.py` này. Khi làm vậy, chúng ta sẽ thiết lập kết nối tới MCP server rồi chạy một vài lệnh trên đó để xem kết quả trả về. Lưu ý rằng trong phiên bản code của bạn có một dòng chú thích về việc thay đổi `command` và `args` ngay tại đây trong trường hợp bạn không sử dụng `uv`.

> **EN [04:33]:** So if you're not using UV, make sure you take a look at that comment. Inside of this with block, I'm going to add in a little bit of testing code. So I'll say result is await underscore client list tools. And then I'm going to just print out the result that we get back. So this should start up a copy of our MCP server, then attempt to get a list of all the different tools that are defined by it and then just print out the result. To test this out, I will flip back over to my terminal and do a UV run MCP underscore client.py.

**VI [04:33]:** Vì vậy, nếu bạn không dùng `uv`, nhớ xem kỹ dòng chú thích đó nhé. Bên trong khối `with` này, mình sẽ thêm một chút code kiểm thử. Mình sẽ viết biến `result` nhận giá trị `await` từ lệnh gọi `list_tools` của client, rồi in ra kết quả trả về. Đoạn code này sẽ khởi chạy một bản sao của MCP server, thử lấy danh sách toàn bộ các tool được định nghĩa trong đó rồi in ra kết quả. Để kiểm thử, mình sẽ quay lại terminal và chạy lệnh `uv run mcp_client.py`.

> **EN [05:11]:** And as usual, if you are not making use of UV, you'll just do a Python MCP client.py. Okay, so I'll run that. And there is our list of tool definitions. So I can see inside of here that I have the read it doc contents tool , which we put together a little bit ago, and our edit document tool as well. Each one has a description and a input schema as well. So this is our tool definition, which will eventually be passed off to Claude. Now there's one very small gotcha here that you're probably going to run into when you start working on your own project. When you take a look at input schema, you might notice that the structure of it, if you've got a really careful eye, it doesn't really look exactly like what a bedrock Jason schema is expected to look like.

**VI [05:11]:** Và như thường lệ, nếu bạn không dùng `uv`, bạn chỉ cần chạy `python mcp_client.py`. Được rồi, tôi sẽ chạy lệnh đó. Và đây là danh sách các tool definition (định nghĩa công cụ) của chúng ta. Có thể thấy ở đây chúng ta có tool đọc nội dung tài liệu vừa tạo lúc nãy, cùng với tool chỉnh sửa tài liệu nữa. Mỗi tool đều có phần description và input schema. Đây chính là tool definition mà sau cùng sẽ được truyền cho Claude. Giờ thì có một điểm dễ gây vướng mắc rất nhỏ ở đây mà có thể bạn sẽ gặp phải khi bắt tay vào dự án của riêng mình. Khi nhìn vào input schema, nếu tinh ý quan sát, bạn sẽ nhận ra cấu trúc của nó không hoàn toàn giống với định dạng JSON schema mà Bedrock mong đợi.

> **EN [05:54]:** In other words, the structure here is just a little bit different. So again, this is a gotcha. It's some little bit of a trap that you just need to be aware of. The MCP spec has its own definition of what a tool looks like. And that is slightly different than what bedrock considers a tool definition to look like. So somewhere inside of our code, we really have to take this tool definition right here and convert it into the exact structure that is expected by bedrock. I have already written out the code to do that for us. So back inside of our editor, if you open up the core directory and then bedrock.py inside of here, this is all of our code related to running bedrock and communicating with messages and so on.

**VI [05:54]:** Nói cách khác, cấu trúc ở đây có hơi khác một chút. Xin nhắc lại, đây là một điểm dễ gây nhầm lẫn — giống như một cái bẫy nhỏ mà bạn chỉ cần lưu ý trước. Đặc tả MCP (MCP spec) có định nghĩa riêng về cấu trúc của một tool, và định nghĩa đó hơi khác so với cấu trúc tool definition mà Bedrock yêu cầu. Vì vậy, ở một chỗ nào đó trong code, chúng ta bắt buộc phải lấy tool definition này và chuyển đổi nó sang đúng cấu trúc mà Bedrock mong đợi. Tôi đã viết sẵn phần code xử lý việc đó cho chúng ta rồi. Hãy quay lại trình soạn thảo, mở thư mục `core` rồi mở file `bedrock.py` bên trong — đây là toàn bộ phần code liên quan đến việc chạy Bedrock, giao tiếp qua messages và các tác vụ tương tự.

> **EN [06:33]:** And if you scroll down towards the bottom, you will notice that there is a function side here called two bedrock tools. So this will take in that list of tools that we just saw printed out. And then for each tool, it's going to convert it into the structure that is expected by bedrock. Once again, this is just a little bit of a gotcha. Just something you need to be aware of. This conversion process is already being done automatically somewhere else in the code based for us. So we don't have to worry about calling to bedrock tools inside of the code that you and I are writing right now. I just want you to be aware that yes, we do have to go through this little bit of a translation step. Now, before we move on, there's one other thing I want to test.

**VI [06:33]:** Nếu bạn cuộn xuống gần cuối file, bạn sẽ thấy có một hàm tên là `to_bedrock_tools`. Hàm này sẽ nhận vào danh sách các tool mà chúng ta vừa thấy được in ra, rồi chuyển đổi từng tool sang đúng cấu trúc mà Bedrock mong đợi. Một lần nữa, đây chỉ là một điểm nhỏ dễ vướng mà bạn cần nắm được. Quá trình chuyển đổi này đã được thực hiện tự động ở một nơi khác trong codebase cho chúng ta rồi. Do đó, chúng ta không cần phải tự gọi `to_bedrock_tools` trong phần code mà tôi và bạn đang viết lúc này. Tôi chỉ muốn bạn biết rằng đúng là chúng ta phải đi qua bước chuyển đổi nhỏ này. Bây giờ, trước khi đi tiếp, còn một thứ nữa tôi muốn kiểm tra thử.

> **EN [07:11]:** Remember, we just implemented the function that's going to allow us to list out some tools and pass them off to Claude and the function that's going to allow us to call a tool that is implemented by the MCP server and then pass the result off to Claude as well. I've already implemented the code that is going to call list tools and call tool for us somewhere else inside this project. So now that we have added in this functionality, now that we have defined these tools and the ability to call a particular tool, we can now run our CLI again and attempt to get Claude to make use of these tools. In other words, we can ask Claude to inspect the contents of some particular document and even edit a document.

**VI [07:11]:** Hãy nhớ rằng chúng ta vừa triển khai xong hàm cho phép liệt kê các tool để truyền cho Claude, cũng như hàm cho phép gọi một tool do MCP server triển khai rồi truyền kết quả đó lại cho Claude. Tôi đã viết sẵn phần code gọi `list_tools` và `call_tool` ở một chỗ khác trong dự án này rồi. Vì vậy, giờ khi đã bổ sung xong tính năng này, tức là đã định nghĩa các tool và khả năng gọi một tool cụ thể, chúng ta có thể chạy lại CLI và thử yêu cầu Claude sử dụng các tool đó. Nói cách khác, chúng ta có thể nhờ Claude kiểm tra nội dung của một tài liệu cụ thể và thậm chí chỉnh sửa tài liệu đó.

> **EN [07:47]:** So let me show you how we do that.

**VI [07:47]:** Để tôi chỉ cho bạn cách thực hiện việc đó nhé.
