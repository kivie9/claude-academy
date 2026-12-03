# 8.5 — The server inspector
**Tiêu đề (VI):** Trình kiểm tra server
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276796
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
> The MCP inspector is actively being developed, so the interface may look different by the time you use it. However, the core functionality remains consistent.

**VI:** MCP inspector đang được tích cực phát triển, nên giao diện có thể trông khác khi bạn sử dụng. Tuy nhiên, các chức năng cốt lõi vẫn giữ nguyên.

> **EN:**
> When you first open the inspector, you'll see a "Connect" button on the left side. Click this to start your MCP server and load your tools.

**VI:** Khi mới mở inspector, bạn sẽ thấy nút "Connect" ở phía bên trái. Nhấn vào nút này để khởi động MCP server và tải các tool của bạn.

## Testing Your Tools
## Kiểm thử các tool của bạn

> **EN:**
> Once connected, look for a navigation bar with sections like Resources, Prompts, and Tools. Click on the Tools section to see your available tools.

**VI:** Sau khi kết nối, hãy tìm thanh điều hướng gồm các mục như Resources, Prompts và Tools. Nhấn vào mục Tools để xem các tool hiện có.

> **EN:**
> Click "List Tools" to see all the tools your server provides. When you select a specific tool, the right panel updates to show a form where you can test that tool.

**VI:** Nhấn "List Tools" để xem toàn bộ các tool mà server của bạn cung cấp. Khi bạn chọn một tool cụ thể, bảng điều khiển bên phải sẽ cập nhật để hiển thị biểu mẫu cho phép bạn kiểm thử tool đó.

## Running Tool Tests
## Chạy kiểm thử Tool

> **EN:**
> For example, to test a document reading tool:

**VI:** Ví dụ, để kiểm thử một tool đọc tài liệu:

> **EN:**
> - Select the `read_doc_contents` tool

**VI:** - Chọn tool `read_doc_contents`

> **EN:**
> - Enter a document ID (like "deposition.md")

**VI:** - Nhập ID tài liệu (chẳng hạn như "deposition.md")

> **EN:**
> - Click "Run Tool"

**VI:** - Nhấp vào "Run Tool"

> **EN:**
> The inspector will execute your tool and show the results, including success status and any returned data.

**VI:** Inspector sẽ thực thi tool của bạn và hiển thị kết quả, bao gồm trạng thái thành công và mọi dữ liệu trả về.

## Testing Document Editing
## Kiểm thử chỉnh sửa tài liệu

> **EN:**
> You can also test more complex tools like document editing:

**VI:** Bạn cũng có thể kiểm thử các tool phức tạp hơn như chỉnh sửa tài liệu:

> **EN:**
> - Switch to the `edit_document` tool

**VI:** - Chuyển sang tool `edit_document`

> **EN:**
> - Fill in the document ID, old text to replace, and new text

**VI:** - Điền document ID, đoạn văn bản cũ cần thay thế và đoạn văn bản mới

> **EN:**
> - Run the tool to see if it succeeds

**VI:** - Chạy tool để xem có thành công hay không

> **EN:**
> - Use the read tool again to verify the changes were applied

**VI:** - Sử dụng lại tool đọc tài liệu để xác minh các thay đổi đã được áp dụng

## Development Workflow
## Quy trình phát triển

> **EN:**
> The inspector shows a history of your tool calls on the left side, making it easy to track what you've tested and repeat previous operations. This creates an efficient development loop where you can:

**VI:** Inspector hiển thị lịch sử các tool call của bạn ở phía bên trái, giúp dễ dàng theo dõi những gì bạn đã kiểm thử và lặp lại các thao tác trước đó. Điều này tạo ra một vòng lặp phát triển hiệu quả, nơi bạn có thể:

> **EN:**
> - Make changes to your server code

**VI:** - Chỉnh sửa mã nguồn server của bạn

> **EN:**
> - Restart the inspector

**VI:** - Khởi động lại inspector

> **EN:**
> - Test your tools immediately

**VI:** - Kiểm thử ngay các tool của bạn

> **EN:**
> - Verify the results

**VI:** - Xác minh kết quả

> **EN:**
> This inspector tool becomes essential as you build more complex MCP servers. It eliminates the need to wire up your server to a full application just to test basic functionality, making development much faster and more reliable.

**VI:** Công cụ inspector này trở nên thiết yếu khi bạn xây dựng các MCP server phức tạp hơn. Nó loại bỏ nhu cầu phải kết nối server vào một ứng dụng hoàn chỉnh chỉ để kiểm thử các chức năng cơ bản, giúp quá trình phát triển nhanh hơn và đáng tin cậy hơn nhiều.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We have put together some functionality inside of our MCP server, but we have no idea if it works. So it'd be really great if we could test this out somehow. It turns out that by using this Python SDK, we automatically get access to an in browser debugger so we can make sure that this server is working as expected. Let me show you how to use it really quickly. Back inside my terminal, I want to make sure that I have my Python environment activated. Remember the read me document goes into detail on the exact command to run to make sure that you have activated that environment. Once you are sure that it is activated, we'll run MCP, dev, and then the name of the file that contains our server. In this case, it is MCP server.py.

**VI [00:00]:** Chúng ta đã xây dựng một số chức năng bên trong MCP server của mình, nhưng vẫn chưa biết liệu chúng có hoạt động hay không. Vì vậy, sẽ rất tuyệt nếu có cách nào đó để kiểm thử chúng. Hóa ra khi sử dụng Python SDK này, chúng ta tự động được cấp quyền truy cập vào một trình gỡ lỗi ngay trên trình duyệt để đảm bảo server hoạt động đúng như mong đợi. Để tôi hướng dẫn nhanh cho bạn cách sử dụng nhé. Quay lại trong terminal, tôi muốn đảm bảo rằng môi trường Python của mình đã được kích hoạt. Hãy nhớ rằng tài liệu readme có ghi chi tiết câu lệnh chính xác cần chạy để đảm bảo bạn đã kích hoạt môi trường đó. Khi bạn chắc chắn đã kích hoạt xong, chúng ta sẽ chạy MCP dev, rồi đến tên file chứa server của mình. Trong trường hợp này, đó là MCP server.py.

> **EN [00:41]:** Once I run that, I'll then be told that I have a server listening on port 6277 and I'll be given a direct address to actually access it. I'm going to open up that address inside my browser. And once you go there, you'll see something that looks like this. This is the MCP inspector. Now, right away, there's something important I want you to understand here. This inspector is in active development. So by the time you are watching this video, what you see on the screen right now might be very, very different than what I am showing. Nonetheless, it's probably still going to have some very similar functionality. On the left hand side, you'll see a connect button that is going to start up your MCP server. So that file that we just edited, I'm going to click on connect, and then right away, we'll see a couple of different things on the screen up here. I first want you to notice the top menu bar up here. It lists out resources, prompts, tools, and some other stuff. Again, the UI might change by the time you watch this video. So if you do not see this menu bar up here, all we are really looking for here is some tools section. Once I click on tools, I will click on

**VI [00:41]:** Sau khi chạy lệnh đó, tôi sẽ nhận được thông báo rằng có một server đang lắng nghe ở cổng 6277 và được cung cấp một địa chỉ trực tiếp để truy cập. Tôi sẽ mở địa chỉ đó trong trình duyệt. Khi truy cập vào đó, bạn sẽ thấy giao diện trông như thế này. Đây chính là MCP inspector. Ngay lập tức, có một điều quan trọng tôi muốn bạn lưu ý. Inspector này đang trong quá trình phát triển tích cực. Vì vậy, vào thời điểm bạn xem video này, những gì hiển thị trên màn hình có thể rất khác so với những gì tôi đang trình bày. Dù vậy, nó vẫn sẽ có các chức năng rất tương đồng. Ở phía bên trái, bạn sẽ thấy nút Connect dùng để khởi động MCP server của bạn — tức là file chúng ta vừa chỉnh sửa. Tôi sẽ nhấn vào Connect, và ngay lập tức chúng ta sẽ thấy một vài thành phần khác nhau trên màn hình ở đây. Trước tiên, tôi muốn bạn để ý thanh menu phía trên này. Nó liệt kê các mục Resources, Prompts, Tools và một số mục khác. Một lần nữa, giao diện có thể thay đổi khi bạn xem video này. Vì vậy, nếu bạn không thấy thanh menu ở phía trên, thứ chúng ta thực sự cần tìm chỉ là mục Tools. Sau khi nhấn vào Tools, tôi sẽ nhấn vào

> **EN [01:45]:** list tools, and we'll see the name of the tools that we just put together. If I click on one, the right hand panel is then going to change. And I can use this panel over here to manually invoke one of my tools to make sure that it is working as expected. So this is how we can do some live development on our MCP server without actually having to wire it up to a real application. In order to use the read dot contents tool, all we have to do is put in a document ID. If I go back over to my editor and go up to the docs dictionary right here, I can copy one of these document IDs. So I will take out deposition.md. I will put it in as the doc ID and then click on run tool. I should then see run tool of success with the contents of the document. That is it right there. I can verify it. It's the same exact string as what I see right there. We can use this same exact technique to test out the other tool as well. So I will change over to the edit document tool.

**VI [01:45]:** List Tools, và chúng ta sẽ thấy tên các tool mình vừa tạo. Nếu tôi nhấn vào một tool, bảng điều khiển bên phải sẽ thay đổi. Và tôi có thể dùng bảng này để gọi thủ công một trong các tool của mình nhằm đảm bảo nó hoạt động đúng như mong đợi. Đây chính là cách chúng ta có thể phát triển trực tiếp trên MCP server mà chưa cần phải kết nối nó với một ứng dụng thực tế. Để sử dụng tool read dot contents, tất cả những gì chúng ta cần làm là nhập một document ID. Nếu quay lại trình soạn thảo và lên phần dictionary docs ngay đây, tôi có thể sao chép một trong các document ID này. Vì vậy tôi sẽ lấy `deposition.md`, nhập vào ô doc ID rồi nhấn Run Tool. Sau đó, tôi sẽ thấy thông báo chạy tool thành công kèm theo nội dung của tài liệu. Chính là nó ngay đây. Tôi có thể xác nhận lại, đó chính xác là cùng một chuỗi ký tự như những gì tôi thấy ở bên kia. Chúng ta cũng có thể dùng chính kỹ thuật này để kiểm thử tool còn lại. Vậy nên tôi sẽ chuyển sang tool edit document.

> **EN [02:46]:** Now I'll put in my document ID, my old string that I want to replace. How about we replace the word deposition actually about an easier word to type out about just this. That'll be a little bit easier. So my old string is this member that is going to be capital sensitive. And I'm going to replace it with a report. And if I run the tool, I'll then be given a success. Remember that tool does not actually return the document's contents. It just edits the document. So now to verify that the edit was done correctly, I can go back over to the read doc contents tool, run that one again with the same document ID. And I should see a report deposition and then blah, blah, blah.

**VI [02:46]:** Bây giờ tôi sẽ nhập document ID và chuỗi cũ muốn thay thế. Hay là chúng ta thay thế từ "deposition" — à khoan, chọn một từ dễ gõ hơn nhé, ví dụ từ "this" chẳng hạn. Như vậy sẽ dễ hơn một chút. Vậy chuỗi cũ của tôi là "this" — lưu ý là chuỗi này có phân biệt chữ hoa chữ thường nhé. Và tôi sẽ thay thế nó bằng "a report". Khi chạy tool, tôi sẽ nhận được kết quả thành công. Hãy nhớ rằng tool này không thực sự trả về nội dung tài liệu, mà chỉ chỉnh sửa tài liệu thôi. Vì vậy, để xác minh việc chỉnh sửa đã được thực hiện đúng chưa, tôi có thể quay lại tool read doc contents, chạy lại với cùng document ID đó. Và tôi sẽ thấy "a report deposition" rồi phần nội dung phía sau.

> **EN [03:28]:** All right, so as you can see, this MCP inspector allows us to very easily debug a MCP server that we are implementing without actually having to wire the server up to an actual application. As you start building your own MCP servers, I expect you will be using this inspector tool quite a bit. And we'll probably use it a little bit more inside of this module, just to make sure that our server development is going along pretty well.

**VI [03:28]:** Được rồi, như bạn có thể thấy, MCP inspector này cho phép chúng ta gỡ lỗi một MCP server đang triển khai một cách rất dễ dàng mà không cần phải kết nối server đó với một ứng dụng thực tế. Khi bạn bắt đầu tự xây dựng các MCP server của riêng mình, tôi tin rằng bạn sẽ sử dụng công cụ inspector này khá thường xuyên. Và có lẽ chúng ta cũng sẽ dùng nó thêm một chút nữa trong học phần này để đảm bảo quá trình phát triển server diễn ra suôn sẻ.
