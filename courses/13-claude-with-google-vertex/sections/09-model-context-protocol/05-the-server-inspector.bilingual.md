# 9.5 — The server inspector
**Tiêu đề (VI):** Trình kiểm tra server
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289207
- **Bản tiếng Anh nguyên gốc:** [`05-the-server-inspector.en.md`](./05-the-server-inspector.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building MCP servers, you need a way to test your functionality without connecting to a full application. The Python MCP SDK includes a built-in browser-based inspector that lets you debug and test your server in real-time.

**VI:** Khi xây dựng các MCP server, bạn cần một cách để kiểm thử chức năng mà không phải kết nối với một ứng dụng hoàn chỉnh. Python MCP SDK tích hợp sẵn một trình kiểm tra chạy trên trình duyệt, cho phép bạn debug và kiểm thử server theo thời gian thực.

## Starting the Inspector
## Khởi động Inspector

> **EN:**
> First, make sure your Python environment is activated (check your project's README for the exact command). Then run the inspector with:

**VI:** Trước tiên, hãy đảm bảo môi trường Python của bạn đã được kích hoạt (kiểm tra file README của dự án để xem lệnh chính xác). Sau đó, chạy inspector bằng lệnh:

```
mcp dev mcp_server.py
```

> **EN:**
> This starts a development server and gives you a local URL (typically on port 6277) to access the inspector in your browser.

**VI:** Lệnh này khởi chạy một development server và cung cấp cho bạn một URL cục bộ (thường ở cổng 6277) để truy cập inspector trong trình duyệt.

## Using the Inspector Interface
## Sử dụng giao diện Inspector

> **EN:**
> The MCP inspector is actively being developed, so the interface may look different when you use it. However, the core functionality remains consistent.

**VI:** MCP inspector đang được tích cực phát triển, nên giao diện có thể trông khác đi khi bạn sử dụng. Tuy nhiên, các chức năng cốt lõi vẫn nhất quán.

> **EN:**
> After clicking "Connect" to start your MCP server, you'll see a navigation bar with sections for:

**VI:** Sau khi nhấn "Connect" để khởi chạy MCP server của bạn, bạn sẽ thấy một thanh điều hướng với các mục:

> **EN:**
> - Resources

**VI:** - Resources

> **EN:**
> - Prompts

**VI:** - Prompts

> **EN:**
> - Tools

**VI:** - Tools

> **EN:**
> - Other server capabilities

**VI:** - Các tính năng khác của server

## Testing Your Tools
## Kiểm thử các tool của bạn

> **EN:**
> The Tools section is where you'll spend most of your debugging time. Click "List Tools" to see all the tools your server provides.

**VI:** Mục Tools là nơi bạn sẽ dành phần lớn thời gian để debug. Nhấn "List Tools" để xem tất cả các tool mà server của bạn cung cấp.

> **EN:**
> When you select a tool, the right panel shows its details and provides input fields for testing. For example, to test the `read_doc_contents` tool:

**VI:** Khi bạn chọn một tool, bảng bên phải sẽ hiển thị chi tiết của tool đó và cung cấp các trường nhập liệu để kiểm thử. Ví dụ, để kiểm thử tool `read_doc_contents`:

> **EN:**
> - Select the tool from the list

**VI:** - Chọn tool từ danh sách

> **EN:**
> - Enter a document ID (like "deposition.md")

**VI:** - Nhập ID tài liệu (chẳng hạn như "deposition.md")

> **EN:**
> - Click "Run Tool"

**VI:** - Nhấp vào "Run Tool"

> **EN:**
> - Check the results for success and expected output

**VI:** - Kiểm tra kết quả xem có thành công và trả về đúng đầu ra mong đợi hay không

## Testing Tool Interactions
## Kiểm thử sự tương tác giữa các tool

> **EN:**
> You can test multiple tools in sequence to verify they work together correctly. For instance, after using the `edit_document` tool to modify content:

**VI:** Bạn có thể kiểm thử nhiều tool liên tiếp để xác minh chúng phối hợp hoạt động đúng với nhau. Chẳng hạn, sau khi dùng tool `edit_document` để chỉnh sửa nội dung:

> **EN:**
> Run the `read_doc_contents` tool again with the same document ID to confirm your changes were applied:

**VI:** Chạy lại tool `read_doc_contents` với cùng document ID đó để xác nhận các thay đổi của bạn đã được áp dụng:

## Development Workflow
## Quy trình phát triển

> **EN:**
> The inspector creates an efficient development loop:

**VI:** Inspector tạo ra một vòng lặp phát triển hiệu quả:

> **EN:**
> - Make changes to your MCP server code

**VI:** - Chỉnh sửa mã nguồn MCP server của bạn

> **EN:**
> - Test individual tools with various inputs

**VI:** - Kiểm thử từng tool riêng lẻ với nhiều đầu vào khác nhau

> **EN:**
> - Verify tool interactions work as expected

**VI:** - Xác minh sự tương tác giữa các tool hoạt động đúng như mong đợi

> **EN:**
> - Debug issues without needing a full application setup

**VI:** - Debug sự cố mà không cần thiết lập một ứng dụng hoàn chỉnh

> **EN:**
> This browser-based testing environment is essential for MCP server development. It saves time by letting you catch issues early and verify functionality before integrating with Claude or other applications.

**VI:** Môi trường kiểm thử trên trình duyệt này rất cần thiết cho quá trình phát triển MCP server. Nó giúp bạn tiết kiệm thời gian nhờ khả năng phát hiện sớm vấn đề và xác minh chức năng trước khi tích hợp với Claude hoặc các ứng dụng khác.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have put together some functionality inside of our MCP server, but we have no idea if it works, so it'd be really great if we could test this out somehow. It turns out that by using this Python SDK, we automatically get access to an in-browser debugger, so we can make sure that this server is working as expected. Let me show you how to use it really quickly. Back inside my terminal, I went to make sure that I have my Python environment activated. Remember, the ReadMe document goes into detail on the exact command to run to make sure that you have activated that environment. Once you are sure that it is activated, we'll run MCP, Dev, and then the name of the file that contains our server. In this case, it is MCPServer.py.

**VI [00:00]:** Chúng ta đã xây dựng một số chức năng bên trong MCP server, nhưng vẫn chưa biết liệu chúng có hoạt động không, vì vậy sẽ rất tuyệt nếu có cách nào đó để kiểm thử. Hóa ra khi sử dụng Python SDK này, chúng ta mặc định được cấp quyền truy cập vào một trình gỡ lỗi ngay trên trình duyệt, giúp đảm bảo server hoạt động đúng như mong đợi. Hãy để tôi hướng dẫn bạn cách sử dụng nó thật nhanh nhé. Quay lại trong terminal, tôi muốn đảm bảo rằng môi trường Python của mình đã được kích hoạt. Hãy nhớ rằng tài liệu ReadMe có hướng dẫn chi tiết câu lệnh chính xác cần chạy để đảm bảo bạn đã kích hoạt môi trường đó. Khi chắc chắn môi trường đã được kích hoạt, chúng ta sẽ chạy MCP Dev cùng tên file chứa server của mình. Trong trường hợp này, đó là MCPServer.py.

> **EN [00:42]:** Once I run that, I'll then be told that I have a server listening on port 6277, and I'll be given a direct address to actually access it. I'm going to open up that address inside my browser. And once you go there, you'll see something that looks like this. This is the MCP Inspector. Now right away, there's something important I want you to understand here. This inspector is in active development. So by the time you are watching this video, what you see on the screen right now might be very, very different than what I am showing. Nonetheless, it's probably still going to have some very similar functionality. On the left-hand side, you'll see a Connect button. That is going to start up your MCP server, so that file that we just edited. I'm going to click on Connect, and then right away, we'll see a couple of different things on the screen appear. I first want you to notice the top menu bar up here. It lists out resources, prompts, tools, and some other stuff. Again, the UI might change by the time you watch this video, so if you do not see this menu bar up here, all we are really looking for here is some Tools section.

**VI [00:42]:** Sau khi chạy lệnh đó, hệ thống sẽ thông báo rằng tôi có một server đang lắng nghe trên cổng 6277 và cung cấp một địa chỉ trực tiếp để truy cập vào đó. Tôi sẽ mở địa chỉ đó trong trình duyệt của mình. Khi truy cập vào, bạn sẽ thấy giao diện trông như thế này. Đây chính là MCP Inspector. Ngay bây giờ, có một điều quan trọng tôi muốn bạn lưu ý. Trình inspector này đang được phát triển tích cực. Vì vậy, vào thời điểm bạn xem video này, những gì bạn thấy trên màn hình có thể sẽ rất khác so với những gì tôi đang trình bày. Dù vậy, nó vẫn sẽ có các chức năng rất tương đồng. Ở phía bên trái, bạn sẽ thấy nút Connect. Nút này sẽ khởi chạy MCP server của bạn, chính là file chúng ta vừa chỉnh sửa. Tôi sẽ nhấp vào Connect, và ngay lập tức sẽ thấy một vài thành phần khác nhau xuất hiện trên màn hình. Trước tiên, tôi muốn bạn để ý thanh menu phía trên này. Nó liệt kê các mục resources, prompts, tools và một số thứ khác. Một lần nữa, giao diện người dùng (UI) có thể thay đổi khi bạn xem video này, nên nếu bạn không thấy thanh menu phía trên này, thứ chúng ta thực sự cần tìm ở đây chỉ là một mục Tools.

> **EN [01:43]:** Once I click on Tools, I will click on List Tools, and I'll see the name of the tools that we just put together. If I click on one, the right-hand panel is then going to change. And I can use this panel over here to manually invoke one of my tools to make sure that it is working as expected. So this is how we can do some live development on our MCP server without actually having to wire it up to a real application. In order to use the Read.Contents tool, all we have to do is put in a document ID. If I go back over to my editor and go up to the docs dictionary right here, I can copy one of these document IDs so I will take out deposition.md. I will put it in as the doc ID and then click on run tool. I should then see run tool of success with the contents of the document.

**VI [01:43]:** Sau khi nhấp vào Tools, tôi sẽ nhấp tiếp vào List Tools và sẽ thấy tên của các tool mà chúng ta vừa tạo. Nếu tôi nhấp vào một tool, bảng điều khiển bên phải sẽ thay đổi. Và tôi có thể dùng bảng bên này để gọi thủ công một trong các tool của mình nhằm đảm bảo nó hoạt động đúng như mong đợi. Đây chính là cách chúng ta có thể phát triển trực tiếp trên MCP server mà không cần phải kết nối nó với một ứng dụng thực tế. Để sử dụng tool Read.Contents, tất cả những gì chúng ta cần làm là nhập vào một document ID. Nếu quay lại trình soạn thảo mã và di chuyển lên dictionary docs ngay tại đây, tôi có thể sao chép một trong các document ID này, nên tôi sẽ lấy deposition.md. Tôi sẽ điền nó vào trường doc ID rồi nhấp vào run tool. Sau đó tôi sẽ thấy thông báo chạy tool thành công kèm theo nội dung của tài liệu.

> **EN [02:34]:** And that is it right there. I can verify it. So same exact string is what I see right there. We can use this same exact technique to test out the other tool as well. So I will change over to the edit document tool. Now I'll put in my document ID. My old string that I want to replace, how about replace the word deposition? Actually, I have an easier word to type out. How about just this? That'll be a little bit easier. So my old string is this. Remember, that is going to be a capital sensitive, and I'm going to replace it with a report. And if I run the tool, I'll then be given a success. Remember, that tool does not actually return the document's contents. It just edits the document. So now to verify that the edit was done correctly, I can go back over to the redock contents tool, run that one again with the same document ID, and I should see a report deposition, and then blah, blah, blah. All right, so as you can see, this MCP inspector allows us to very easily debug a MCP server that we are implementing without actually having to wire

**VI [02:34]:** Và nó hiện ngay ở đây rồi. Tôi có thể kiểm tra lại. Chính xác là chuỗi giống hệt như vậy hiện ra ngay đây. Chúng ta cũng có thể áp dụng đúng kỹ thuật này để kiểm thử tool còn lại. Vậy tôi sẽ chuyển sang tool edit document. Bây giờ tôi sẽ nhập document ID của mình vào. Chuỗi cũ mà tôi muốn thay thế, hay là thay từ "deposition" nhỉ? Thực ra tôi có một từ dễ gõ hơn. Thử chỉ dùng từ "this" xem sao? Như vậy sẽ dễ hơn một chút. Vậy chuỗi cũ của tôi là "this". Nhớ rằng phần này có phân biệt chữ hoa chữ thường, và tôi sẽ thay thế nó bằng "a report". Khi chạy tool này, tôi sẽ nhận được kết quả thành công. Nhớ là tool này không thực sự trả về nội dung tài liệu đâu. Nó chỉ chỉnh sửa tài liệu thôi. Vậy nên bây giờ để xác minh việc chỉnh sửa đã được thực hiện đúng chưa, tôi có thể quay lại tool read doc contents, chạy lại tool đó với cùng document ID, và tôi sẽ thấy "a report deposition", rồi vân vân phía sau. Được rồi, như bạn có thể thấy, MCP inspector này cho phép chúng ta debug một MCP server đang triển khai cực kỳ dễ dàng mà không cần phải thực sự kết nối

> **EN [03:38]:** the server up to an actual application. As you start building your own MCP servers, I expect you'll be using this inspector tool quite a bit. And we'll probably use it a little bit more inside of this module, just to make sure that our server development is going along pretty well.

**VI [03:38]:** server với một ứng dụng thực tế. Khi bắt đầu tự xây dựng các MCP server của riêng mình, tôi đoán bạn sẽ sử dụng công cụ inspector này khá thường xuyên đấy. Và có lẽ chúng ta cũng sẽ dùng nó thêm một chút nữa trong học phần này, chỉ để đảm bảo quá trình phát triển server của chúng ta diễn ra suôn sẻ.
