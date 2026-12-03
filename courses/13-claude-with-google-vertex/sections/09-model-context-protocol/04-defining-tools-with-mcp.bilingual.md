# 9.4 — Defining tools with MCP
**Tiêu đề (VI):** Định nghĩa tool với MCP
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289235
- **Bản tiếng Anh nguyên gốc:** [`04-defining-tools-with-mcp.en.md`](./04-defining-tools-with-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building an MCP server becomes much simpler when you use the official Python SDK. Instead of writing complex JSON schemas by hand, you can define tools with decorators and let the SDK handle the heavy lifting.

**VI:** Việc xây dựng một MCP server trở nên đơn giản hơn rất nhiều khi bạn sử dụng Python SDK chính thức. Thay vì phải tự tay viết các JSON schema phức tạp, bạn có thể định nghĩa các tool bằng decorator và để SDK lo phần việc nặng nhọc.

> **EN:**
> In this example, we're creating a document management server with two core tools: one to read documents and another to update them. All documents exist in memory as a simple dictionary where keys are document IDs and values are the content.

**VI:** Trong ví dụ này, chúng ta sẽ tạo một server quản lý tài liệu với hai tool cốt lõi: một tool để đọc tài liệu và một tool khác để cập nhật chúng. Tất cả tài liệu đều được lưu trong bộ nhớ dưới dạng một dictionary đơn giản, trong đó key là ID tài liệu và value là nội dung.

## Setting Up the MCP Server
## Thiết lập MCP Server

> **EN:**
> The Python MCP SDK makes server creation straightforward. You can initialize a server with just one line:

**VI:** Python MCP SDK giúp việc tạo server trở nên đơn giản. Bạn có thể khởi tạo một server chỉ với một dòng:

```
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("DocumentMCP", log_level="ERROR")
```

> **EN:**
> This creates a fully functional MCP server that can handle tool definitions, client connections, and message routing.

**VI:** Điều này tạo ra một MCP server hoàn chỉnh có thể xử lý các định nghĩa tool, kết nối từ client và định tuyến thông điệp.

## Tool Definition with Decorators
## Định nghĩa Tool bằng Decorator

> **EN:**
> The SDK's decorator approach eliminates the need for manual JSON schema writing. Here's how you define a simple tool:

**VI:** Cách tiếp cận bằng decorator của SDK giúp bạn không cần phải viết JSON schema thủ công. Dưới đây là cách định nghĩa một tool đơn giản:

```
@mcp.tool(
name="add_ints",
description="Add two integers together",
)
def tool_fn(
a=Field(description="First number to add"),
b=Field(description="Second number to add"),
) -> int:
return a + b
```

> **EN:**
> Behind the scenes, MCP generates the complete tool schema that Claude needs to understand when and how to use your tool.

**VI:** Ở phía sau, MCP tự động tạo ra bộ tool schema hoàn chỉnh mà Claude cần để hiểu khi nào và làm thế nào để sử dụng tool của bạn.

## Building the Document Reader Tool
## Xây dựng Tool Đọc Tài liệu

> **EN:**
> The first tool reads document contents by ID. It takes a document identifier and returns the corresponding content from our in-memory dictionary:

**VI:** Tool đầu tiên đọc nội dung tài liệu theo ID. Nó nhận vào một mã định danh tài liệu và trả về nội dung tương ứng từ dictionary lưu trong bộ nhớ:

```
@mcp.tool(
name="read_doc_contents",
description="Read the contents of a document and return it as a string."
)
def read_document(
doc_id: str = Field(description="Id of the document to read")
):
if doc_id not in docs:
raise ValueError(f"Doc with id {doc_id} not found")

return docs[doc_id]
```

> **EN:**
> The function includes basic error handling to catch requests for non-existent documents. When Claude calls this tool with a valid document ID, it receives the full document content as a string.

**VI:** Hàm này bao gồm phần xử lý lỗi cơ bản để bắt các yêu cầu truy xuất tài liệu không tồn tại. Khi Claude gọi tool này với một document ID hợp lệ, nó sẽ nhận được toàn bộ nội dung tài liệu dưới dạng chuỗi (string).

## Creating the Document Editor Tool
## Tạo Tool Chỉnh sửa Tài liệu

> **EN:**
> The second tool performs simple find-and-replace operations on documents. It requires three parameters: the document ID, the text to find, and the replacement text:

**VI:** Tool thứ hai thực hiện thao tác tìm và thay thế đơn giản trên tài liệu. Nó yêu cầu ba tham số: document ID, đoạn văn bản cần tìm và đoạn văn bản thay thế:

```
@mcp.tool(
name="edit_document",
description="Edit a document by replacing a string in the documents content with a new string."
)
def edit_document(
doc_id: str = Field(description="Id of the document that will be edited"),
old_str: str = Field(description="The text to replace. Must match exactly, including white space."),
new_str: str = Field(description="The new text to insert in place of the old text.")
):
if doc_id not in docs:
raise ValueError(f"Doc with id {doc_id} not found")

docs[doc_id] = docs[doc_id].replace(old_str, new_str)
```

> **EN:**
> This implementation uses Python's built-in string replace method, which requires exact matches including whitespace. The tool modifies the document in place within our dictionary.

**VI:** Cách triển khai này sử dụng phương thức thay thế chuỗi tích hợp sẵn của Python, đòi hỏi khớp chính xác từng ký tự bao gồm cả khoảng trắng. Tool sẽ chỉnh sửa trực tiếp tài liệu ngay trong dictionary của chúng ta.

## Key Benefits of the SDK Approach
## Những lợi ích chính của hướng tiếp cận bằng SDK

> **EN:**
> - No manual JSON schema writing required

**VI:** - Không cần tự viết JSON schema thủ công

> **EN:**
> - Type hints provide automatic parameter validation

**VI:** - Type hint giúp tự động xác thực tham số

> **EN:**
> - Field descriptions help Claude understand tool usage

**VI:** - Mô tả trường (field description) giúp Claude hiểu cách sử dụng tool

> **EN:**
> - Error handling integrates naturally with Python exceptions

**VI:** - Việc xử lý lỗi tích hợp tự nhiên với các exception của Python

> **EN:**
> - Tool registration happens automatically through decorators

**VI:** - Việc đăng ký tool diễn ra tự động thông qua các decorator

> **EN:**
> The MCP Python SDK transforms tool creation from a complex schema-writing exercise into straightforward Python function definitions. Your tools become more maintainable and easier to test, while Claude gets all the metadata it needs to use them effectively.

**VI:** MCP Python SDK biến việc tạo tool từ một bài toán viết schema phức tạp thành việc định nghĩa các hàm Python đơn giản. Các tool của bạn trở nên dễ bảo trì và dễ kiểm thử hơn, đồng thời Claude vẫn có đầy đủ metadata cần thiết để sử dụng chúng hiệu quả.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's start to make an MCP server for our CLI chatbot. As you saw, the CLI itself already works, and we can already chat with Claude, but there's no additional functionality around the MCP server tied to it just yet. So we're going to work on adding in this MCP server that is going to have two tools in it for right now. It's going to have one tool to read a document and one tool to update the contents of a document. The implementation of the server is going to be placed into the MCP server.py file inside of the root project directory. Inside of here, I've already gone through a little bit of work to set up a basic MCP server. And then I defined a collection of documents that are going to exist only in memory. And then finally, I put together some different to-do items. So these are different tasks that you and I are going to complete inside of this file. For right now, as I just mentioned, we're going to be working only on these first two items, writing out two tools. Now we have authored tools in the past, and we saw that, oh, there's a lot of syntax there. There's those big JSON schemas. But I got good news for you here. In this project, we're making use of the official MCP

**VI [00:00]:** Hãy bắt đầu tạo một MCP server cho CLI chatbot của chúng ta. Như bạn đã thấy, bản thân CLI hiện đã hoạt động và chúng ta đã có thể trò chuyện với Claude, nhưng vẫn chưa có thêm chức năng nào xoay quanh MCP server được gắn vào đó cả. Vì vậy, chúng ta sẽ bổ sung MCP server này với hai tool ngay bây giờ. Server sẽ có một tool để đọc tài liệu và một tool để cập nhật nội dung tài liệu. Phần triển khai của server sẽ được đặt trong file MCP server.py nằm ở thư mục gốc của dự án. Bên trong file này, tôi đã chuẩn bị sẵn một chút để thiết lập một MCP server cơ bản. Sau đó tôi đã định nghĩa một tập hợp các tài liệu sẽ chỉ tồn tại trong bộ nhớ. Và cuối cùng, tôi đã ghi chú lại một số mục cần làm (to-do). Đây là các tác vụ mà bạn và tôi sẽ cùng hoàn thiện bên trong file này. Ngay lúc này, như tôi vừa đề cập, chúng ta sẽ chỉ làm việc với hai mục đầu tiên, tức là viết ra hai tool. Trước đây chúng ta từng tự viết các tool và thấy rằng ôi, có quá nhiều cú pháp rườm rà, cùng những JSON schema khổng lồ. Nhưng tôi có một tin vui cho bạn đây. Trong dự án này, chúng ta sẽ sử dụng MCP chính thức.

> **EN [01:03]:** Python SDK. So that's what this MCP packages we're making use inside of here. This MCP package is going to create our MCP server for us with just one line of code, like what you see right there. This SDK also makes it really easy to define tools. To define a tool, all we have to do is write out what you see on the right-hand side over here. This will make a tool named add integers with this description and two arguments that are going to be required to be passed into it. Once we write out a tool definition like this, behind the scenes, MCP is going to generate a tool JSON schema for us, which we can take and pass off to Claude. So right away, as you can see, it starts to get a lot easier to do some basic things like defined tools. Now, as I mentioned, our first task is going to be to implement these two different tools. So let's go back over to our MCP server.py file right away, and we're going to start to implement the first tool of reading a document. So the only goal here is to take in the name of some document and return the contents of it. All of our

**VI [01:03]:** Python SDK. Đó chính là gói MCP mà chúng ta đang sử dụng ở đây. Gói MCP này sẽ tạo ra MCP server cho chúng ta chỉ với một dòng code, giống như những gì bạn thấy ngay trên màn hình. SDK này cũng giúp việc định nghĩa tool trở nên cực kỳ dễ dàng. Để định nghĩa một tool, tất cả những gì chúng ta cần làm là viết ra đoạn code như ở phía bên phải đây. Đoạn code này sẽ tạo ra một tool tên là add integers với phần mô tả này và hai đối số bắt buộc phải truyền vào. Một khi chúng ta viết định nghĩa tool như vậy, ở phía hậu trường, MCP sẽ tự động tạo ra một tool JSON schema giúp chúng ta để có thể lấy và truyền cho Claude. Vậy nên ngay lập tức, như bạn thấy đấy, mọi thao tác cơ bản như định nghĩa tool đã bắt đầu dễ dàng hơn rất nhiều. Bây giờ, như tôi đã nói, nhiệm vụ đầu tiên của chúng ta là triển khai hai tool khác nhau này. Hãy quay lại ngay file MCP server.py của chúng ta, và chúng ta sẽ bắt đầu triển khai tool đầu tiên dùng để đọc tài liệu. Mục tiêu duy nhất ở đây là nhận vào tên của một tài liệu nào đó và trả về nội dung của nó. Toàn bộ các

> **EN [02:05]:** documents are already placed inside of this docs dictionary. The keys are the IDs or essentially names of a document, and the value is a document's contents. So our tool is really simple. We're going to take in one of these strings, look up the appropriate value inside this docs dictionary, and then return it. That's all we need to do. So to implement this, I'm going to find the first to do and right underneath it, I'm going to define a new tool by writing out at mcp.tool. I'm going to give this tool a name of read_contents and a description of read the contents of a document and return it as a string. And remember, in a perfect world, we put in a really fleshed out description right here to make sure it's super clear to Claude, exactly when to use this tool. But right now, just as usual, to save a little bit of time and keep you from having to type out a bunch of text here, I'm just going to leave in a very simple description. then I will define my actual tool function. So this is the function to run whenever we decide to run this tool. I will call it read_document. It's

**VI [02:05]:** tài liệu của chúng ta đều đã được đặt sẵn trong dictionary docs này. Các key là ID hoặc về cơ bản là tên của tài liệu, còn value là nội dung của tài liệu đó. Vì vậy tool của chúng ta rất đơn giản. Chúng ta sẽ nhận vào một trong những chuỗi này, tra cứu giá trị tương ứng trong dictionary docs này, rồi trả về giá trị đó. Chỉ cần như vậy thôi. Để triển khai phần này, tôi sẽ tìm đến mục to-do đầu tiên và ngay bên dưới nó, tôi sẽ định nghĩa một tool mới bằng cách viết `@mcp.tool`. Tôi sẽ đặt tên cho tool này là `read_contents` và phần mô tả là đọc nội dung của một tài liệu và trả về dưới dạng chuỗi. Và hãy nhớ rằng, trong một kịch bản lý tưởng, chúng ta sẽ viết phần mô tả thật chi tiết tại đây để đảm bảo Claude hiểu cực kỳ rõ khi nào nên dùng tool này. Nhưng lúc này, như thường lệ, để tiết kiệm một chút thời gian và giúp bạn không phải gõ quá nhiều chữ ở đây, tôi sẽ chỉ để một mô tả rất ngắn gọn thôi. Tiếp theo tôi sẽ định nghĩa hàm thực tế của tool. Đây là hàm sẽ chạy mỗi khi chúng ta quyết định gọi tool này. Tôi sẽ đặt tên nó là `read_document`. Hàm này sẽ

> **EN [03:10]:** going to take in a argument of doc_id that is going to be a string. I'm going to set that to a field with a description of ID of the document to read. And then we need to make sure that we import this field class at the top. So I'm going to go up to the top and add an import from pydantic import field. then back down here inside of the function body, I'm going to put in my actual implementation. So the first thing I'm going to do is just make sure I handle the case in which Claude asks for a document that doesn't actually exist. So I'll say if doc_id not in docs. So in other words, if the provided document ID is not found as a key inside of this dictionary, then I'm going to raise a value error with a f-string of doc with id {doc_id} not found. And then if we get past that check, I'll go ahead and return the actual document. So I'll return docs[doc_id].

**VI [03:10]:** sẽ nhận vào một tham số là doc_id có kiểu chuỗi. Tôi sẽ gán nó bằng một Field với phần mô tả là ID của tài liệu cần đọc. Và chúng ta cần đảm bảo đã import lớp Field này ở đầu tệp. Vì vậy, tôi sẽ lên phần đầu tệp và thêm dòng import from pydantic import field. Sau đó quay lại phần thân hàm ở đây, tôi sẽ viết phần triển khai thực tế. Việc đầu tiên tôi làm là đảm bảo xử lý trường hợp Claude yêu cầu một tài liệu thực sự không tồn tại. Vậy nên tôi sẽ viết if doc_id not in docs. Nói cách khác, nếu document ID được cung cấp không được tìm thấy dưới dạng key trong dictionary này, thì tôi sẽ ném ra một ValueError với f-string là doc with id {doc_id} not found. Và nếu vượt qua được bước kiểm tra đó, tôi sẽ trả về tài liệu thực tế bằng lệnh return docs[doc_id].

> **EN [04:13]:** And that's it, that's all it takes to define a tool. So we've specified the name of the tool, its description, the argument that is expected, its type, and a description for that argument as well. All these different decorators and field types and whatnot are all going to be taken together by this Python MCP SDK, and it's going to generate a JSON schema for us. Now that we've implemented this first tool, I'm going to remove the to-do right there. And then we will implement our other tool, the one to edit a document. So we're going to repeat the exact same process. I'll say MCP dot tool. I'll give it a name of edit_document with a description of edit a document by replacing a string in the document's contents or semi-content with a new string.

**VI [04:13]:** Và thế là xong, chỉ cần vậy thôi để định nghĩa một tool. Chúng ta đã chỉ định tên của tool, mô tả của nó, tham số đầu vào dự kiến, kiểu dữ liệu của tham số và cả mô tả cho tham số đó. Tất cả các decorator, kiểu field và những thành phần này sẽ được Python MCP SDK tổng hợp lại để tự động tạo ra một JSON schema cho chúng ta. Bây giờ khi đã triển khai xong tool đầu tiên này, tôi sẽ xóa dòng to-do ngay tại đó. Tiếp theo, chúng ta sẽ triển khai tool còn lại, tức là tool dùng để chỉnh sửa tài liệu. Chúng ta sẽ lặp lại chính xác quy trình tương tự. Tôi sẽ viết MCP.tool, đặt tên cho nó là edit_document với phần mô tả là chỉnh sửa tài liệu bằng cách thay thế một chuỗi trong nội dung (hoặc một phần nội dung) của tài liệu bằng một chuỗi mới.

> **EN [05:06]:** Then for the implementation, I'll call this function edit_doc. Or so we'll be consistent, call it edit_document. And then we're going to take in a couple of different arguments here. First is going to be a document ID and then a old string to find and then a new string to replace the old string with. So let's write this all out. We're going to have a doc_id. That will be a string with a description of ID of the document. that will be edited. old_string will be a string with a description of the text to replace. Must match exactly, including white space. And then our new_string, the new text to insert in place of the old text. So our document editing here is just a very simple find and replace. That's it. Once again, inside of here, I'm going to make sure that Claude

**VI [05:06]:** Tiếp đến phần triển khai, tôi sẽ đặt tên hàm này là edit_doc. Hoặc để nhất quán, chúng ta sẽ gọi nó là edit_document. Sau đó, chúng ta sẽ nhận vào một vài tham số khác nhau ở đây. Đầu tiên là document ID, tiếp theo là old string cần tìm, và cuối cùng là new string để thay thế cho old string đó. Hãy cùng viết đầy đủ ra nhé. Chúng ta sẽ có doc_id, đây sẽ là một chuỗi với mô tả là ID của tài liệu sẽ được chỉnh sửa. old_string sẽ là một chuỗi với mô tả là đoạn văn bản cần thay thế, phải khớp chính xác bao gồm cả khoảng trắng. Và sau đó là new_string, đoạn văn bản mới để chèn vào vị trí của đoạn văn bản cũ. Như vậy, thao tác chỉnh sửa tài liệu của chúng ta ở đây chỉ đơn giản là tìm và thay thế. Chỉ có vậy thôi. Một lần nữa, bên trong hàm này, tôi sẽ đảm bảo rằng Claude

> **EN [06:11]:** is asking for a document that actually exists. So if doc_id not in docs, raise value error with an f-string of doc with id {doc_id} not found. And then if we do find the correct document, here's how we will do our edit. We'll say docs [doc_id] = docs[doc_id].replace(old_string, new_string) And that's it. All right. So just like that, we have put together two tool implementations really, really quickly. I can't repeat it enough, defining tools with this MCP Python SDK is a lot easier than writing out the schema definition manually.

**VI [06:11]:** đang yêu cầu một tài liệu thực sự tồn tại. Vì vậy, if doc_id not in docs, raise ValueError với một f-string là doc with id {doc_id} not found. Và nếu chúng ta tìm thấy đúng tài liệu, đây là cách chúng ta thực hiện chỉnh sửa. Chúng ta sẽ viết docs[doc_id] = docs[doc_id].replace(old_string, new_string) và thế là xong. Được rồi. Vậy là chỉ trong chốc lát, chúng ta đã hoàn thành phần triển khai cho hai tool cực kỳ nhanh chóng. Tôi không thể nhấn mạnh điều này đủ nhiều: việc định nghĩa tool bằng MCP Python SDK này dễ dàng hơn rất nhiều so với việc viết định nghĩa schema thủ công.

> **EN [06:53]:** Now that we've got both tools put together, I'm going to delete the Tudu right there. Okay, so this is a good start. We have put together our MCP server and we've implemented two tools inside of it.

**VI [06:53]:** Giờ khi đã hoàn thiện cả hai tool, mình sẽ xóa phần TODO ngay tại đó. Được rồi, đây là một khởi đầu tốt. Chúng ta đã dựng xong MCP server và triển khai hai tool bên trong nó.
