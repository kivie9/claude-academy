# 8.4 — Defining tools with MCP
**Tiêu đề (VI):** Định nghĩa tool với MCP
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276800
- **Bản tiếng Anh nguyên gốc:** [`04-defining-tools-with-mcp.en.md`](./04-defining-tools-with-mcp.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Building an MCP server becomes much simpler when you use the official Python SDK. Instead of manually writing complex JSON schemas for tools, you can define them with decorators and let the SDK handle the heavy lifting.

**VI:** Việc xây dựng một MCP server trở nên đơn giản hơn rất nhiều khi bạn sử dụng Python SDK chính thức. Thay vì phải tự viết thủ công các JSON schema phức tạp cho tool, bạn có thể định nghĩa chúng bằng các decorator và để SDK xử lý phần việc nặng nhọc.

> **EN:**
> In this example, we're creating an MCP server that manages document operations. The server will have two main tools: one to read document contents and another to update them. All documents exist in memory as a simple dictionary where keys are document IDs and values are the content strings.

**VI:** Trong ví dụ này, chúng ta sẽ tạo một MCP server quản lý các thao tác trên tài liệu. Server sẽ có hai tool chính: một để đọc nội dung tài liệu và một để cập nhật chúng. Tất cả tài liệu đều được lưu trong bộ nhớ dưới dạng một dictionary đơn giản, trong đó key là ID tài liệu và value là các chuỗi nội dung.

## MCP Python SDK Benefits
## Lợi ích của MCP Python SDK

> **EN:**
> The MCP project provides official SDKs for building servers and clients across multiple programming languages. Using the Python SDK offers several advantages:

**VI:** Dự án MCP cung cấp các SDK chính thức để xây dựng server và client trên nhiều ngôn ngữ lập trình khác nhau. Việc sử dụng Python SDK mang lại một số lợi thế sau:

> **EN:**
> - Creates MCP servers with minimal boilerplate code

**VI:** - Tạo MCP server với lượng mã khung (boilerplate code) tối thiểu

> **EN:**
> - Automatically generates JSON schemas from Python function signatures

**VI:** - Tự động sinh JSON schema từ signature của hàm Python

> **EN:**
> - Simplifies tool definition through decorators

**VI:** - Đơn giản hóa việc định nghĩa tool thông qua decorator

> **EN:**
> - Handles type validation and error handling

**VI:** - Đảm nhận việc kiểm tra kiểu dữ liệu (type validation) và xử lý lỗi

> **EN:**
> Here's how easy it is to define a tool with the SDK. The `@mcp.tool` decorator, combined with type hints and field descriptions, automatically creates the proper tool schema that Claude can understand and use.

**VI:** Dưới đây là cách định nghĩa một tool dễ dàng với SDK. Decorator `@mcp.tool`, kết hợp với type hint và mô tả trường (field description), sẽ tự động tạo ra tool schema chuẩn chỉnh để Claude có thể hiểu và sử dụng.

## Setting Up the Server
## Thiết lập Server

> **EN:**
> The basic server setup requires just a few lines:

**VI:** Phần thiết lập server cơ bản chỉ cần vài dòng mã:

```
from mcp.server.fastmcp import FastMCP
from pydantic import Field

mcp = FastMCP("DocumentMCP", log_level="ERROR")

docs = {
    "deposition.md": "This deposition covers the testimony of Angela Smith, P.E.",
    "report.pdf": "The report details the state of a 20m condenser tower.",
    "financials.docx": "These financials outline the project's budget and expenditures",
    "outlook.pdf": "This document presents the projected future performance of the system",
    "plan.md": "The plan outlines the steps for the project's implementation.",
    "spec.txt": "These specifications define the technical requirements for the equipment"
}
```

## Implementing the Read Tool
## Triển khai Tool đọc tài liệu

> **EN:**
> The first tool allows Claude to read document contents by providing a document ID:

**VI:** Tool đầu tiên cho phép Claude đọc nội dung tài liệu bằng cách cung cấp một ID tài liệu:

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
> The tool definition includes:

**VI:** Định nghĩa tool bao gồm:

> **EN:**
> - A clear name that describes the action

**VI:** - Tên gọi rõ ràng, mô tả đúng hành động

> **EN:**
> - A description explaining what the tool does

**VI:** - Phần mô tả giải thích chức năng của tool

> **EN:**
> - Typed parameters with field descriptions

**VI:** - Các tham số có định kiểu kèm mô tả trường

> **EN:**
> - Error handling for invalid document IDs

**VI:** - Cơ chế xử lý lỗi cho các ID tài liệu không hợp lệ

## Implementing the Edit Tool
## Triển khai Tool chỉnh sửa tài liệu

> **EN:**
> The second tool performs simple find-and-replace operations on document content:

**VI:** Tool thứ hai thực hiện các thao tác tìm và thay thế đơn giản trên nội dung tài liệu:

```
@mcp.tool(
    name="edit_document",
    description="Edit a document by replacing a string in the documents content with a new string."
)
def edit_document(
    doc_id: str = Field(description="Id of the document that will be edited"),
    old_str: str = Field(description="The text to replace. Must match exactly, including whitespace."),
    new_str: str = Field(description="The new text to insert in place of the old text.")
):
    if doc_id not in docs:
        raise ValueError(f"Doc with id {doc_id} not found")

    docs[doc_id] = docs[doc_id].replace(old_str, new_str)
```

> **EN:**
> This tool takes three parameters: the document ID, the text to find, and the replacement text. The implementation uses Python's built-in string `replace()` method for simplicity.

**VI:** Tool này nhận ba tham số: ID tài liệu, đoạn văn bản cần tìm và đoạn văn bản thay thế. Để đơn giản, phần triển khai sử dụng phương thức `replace()` tích hợp sẵn cho chuỗi trong Python.

## Key Implementation Details
## Các điểm lưu ý chính khi triển khai

> **EN:**
> When defining tools with the MCP SDK, remember these important points:

**VI:** Khi định nghĩa tool với MCP SDK, bạn hãy ghi nhớ những điểm quan trọng sau:

> **EN:**
> - Import `Field` from pydantic to add parameter descriptions

**VI:** - Import `Field` từ pydantic để thêm mô tả cho tham số

> **EN:**
> - Use type hints to specify parameter types

**VI:** - Sử dụng type hint để chỉ định kiểu dữ liệu cho tham số

> **EN:**
> - Include error handling for edge cases

**VI:** - Bổ sung xử lý lỗi cho các trường hợp ngoại lệ (edge case)

> **EN:**
> - Write clear, descriptive tool names and descriptions

**VI:** - Đặt tên và viết mô tả tool rõ ràng, mang tính mô tả cao

> **EN:**
> - The SDK automatically converts your function signature into the proper JSON schema

**VI:** - SDK sẽ tự động chuyển đổi signature của hàm thành JSON schema phù hợp

> **EN:**
> The MCP Python SDK dramatically reduces the complexity of creating tools compared to manually writing JSON schemas. What used to require dozens of lines of schema definition now takes just a few lines of decorated Python functions.

**VI:** MCP Python SDK giúp giảm đáng kể độ phức tạp khi tạo tool so với việc tự viết JSON schema thủ công. Những gì trước đây đòi hỏi hàng chục dòng định nghĩa schema giờ đây chỉ cần vài dòng hàm Python gắn decorator.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's start to make an MCP server for our CLI chatbot. As you saw, the CLI itself already works, and we can already chat with Claude, but there's no additional functionality around the MCP server tied to it just yet. So we're gonna work on adding in this MCP server that is gonna have two tools in it for right now. It is gonna have one tool to read a document and one tool to update the contents of a document. The implementation of the server is gonna be placed into the MCP server.py file inside of the root project directory. Inside of here, I've already gone through a little bit of work to set up a basic MCP server. And then I defined a collection of documents that are going to exist only in memory.

**VI [00:00]:** Hãy bắt đầu tạo một MCP server cho chatbot CLI của chúng ta. Như bạn đã thấy, bản thân CLI đã hoạt động và chúng ta đã có thể trò chuyện với Claude, nhưng hiện vẫn chưa có thêm tính năng nào gắn với MCP server đi kèm cả. Vì vậy, chúng ta sẽ thêm vào MCP server này với hai tool trước mắt: một tool để đọc tài liệu và một tool để cập nhật nội dung tài liệu. Phần triển khai server sẽ được đặt trong file MCP server.py nằm ở thư mục gốc của dự án. Bên trong file này, tôi đã làm sẵn một vài bước để thiết lập một MCP server cơ bản, rồi định nghĩa một tập hợp các tài liệu chỉ tồn tại trong bộ nhớ.

> **EN [00:38]:** And then finally, I put together some different to-do items. So these are different tasks that you and I are gonna complete inside of this file. For right now, as I just mentioned, we're gonna be working only on these first two items, writing out two tools. Now we have authored tools in the past, and we saw that, well, there's a lot of syntax there. There's those big JSON schemas, but I got good news for you here. In this project, we're making use of the official MCP Python SDK. So that's what this MCP packages that we're making use inside of here. This MCP package is going to create our MCP server for us with just one line of code, like what you see right there.

**VI [00:38]:** Và cuối cùng, tôi cũng đã liệt kê sẵn một số mục TODO. Đây là những nhiệm vụ mà bạn và tôi sẽ cùng hoàn thành trong file này. Ngay lúc này, như tôi vừa đề cập, chúng ta sẽ chỉ tập trung vào hai mục đầu tiên là viết ra hai tool. Trước đây chúng ta từng tự viết tool và thấy rằng cú pháp khá rườm rà với những JSON schema lớn, nhưng tôi có tin vui cho bạn đây. Trong dự án này, chúng ta sử dụng MCP Python SDK chính thức — đó chính là gói MCP mà chúng ta đang dùng ở đây. Gói MCP này sẽ tạo MCP server cho chúng ta chỉ với một dòng mã, đúng như những gì bạn đang thấy trên màn hình.

> **EN [01:17]:** This SDK also makes it really easy to define tools. To define a tool, all we have to do is write out what you see on the right-hand side over here. This will make a tool named Add integers with this description and two arguments that are going to be required to be passed into it. Once we write out a tool definition like this, behind the scenes, MCP is gonna generate a tool JSON schema for us, which we can then take and then pass off to bedrock. So right away, as you can see, it starts to get a lot easier to do some basic things like define tools. Now, as I mentioned, our first task is going to be to implement these two different tools. So let's go back over to our MCP server.py file right away, and we're gonna start to implement the first tool of reading a document.

**VI [01:17]:** SDK này cũng giúp việc định nghĩa tool trở nên cực kỳ dễ dàng. Để định nghĩa một tool, tất cả những gì chúng ta cần làm là viết đoạn mã như bạn thấy ở phía bên phải đây. Đoạn mã này sẽ tạo ra một tool tên là Add integers với phần mô tả này cùng hai đối số bắt buộc phải truyền vào. Một khi viết xong định nghĩa tool như vậy, ở phía sau, MCP sẽ tự động sinh ra một JSON schema cho tool, sau đó chúng ta có thể lấy schema đó và truyền cho Bedrock. Như bạn thấy đấy, ngay lập tức việc làm những thứ cơ bản như định nghĩa tool đã trở nên dễ hơn rất nhiều. Giờ thì như tôi đã nói, nhiệm vụ đầu tiên của chúng ta là triển khai hai tool này. Hãy quay lại ngay file MCP server.py và bắt đầu triển khai tool đầu tiên để đọc tài liệu.

> **EN [01:59]:** So the only goal here is to take in the name of some document and return the contents of it. All of our documents are already placed inside of this docs dictionary. The keys are the IDs or essentially names of a document and the value is a document's contents. So our tool is really simple. We're gonna take in one of these strings, look at the appropriate value inside this docs dictionary and then return it. That's all we need to do. So to implement this, I'm gonna find the first to do and right underneath it, I'm going to define a new tool by writing out @mcp.tool. I'm going to give this tool a name of read doc contents and a description of read the contents of a document and return it as a string.

**VI [01:59]:** Mục tiêu duy nhất ở đây là nhận vào tên của một tài liệu nào đó và trả về nội dung của nó. Toàn bộ tài liệu của chúng ta đều đã được đặt trong dictionary docs này. Các key chính là ID — hay về cơ bản là tên tài liệu — còn value là nội dung của tài liệu đó. Vì vậy tool của chúng ta rất đơn giản: nhận vào một chuỗi như vậy, tra cứu value tương ứng trong dictionary docs rồi trả về. Chỉ có thế thôi. Để triển khai, tôi sẽ tìm đến mục TODO đầu tiên và ngay bên dưới nó, tôi sẽ định nghĩa một tool mới bằng cách viết @mcp.tool. Tôi sẽ đặt tên cho tool này là read doc contents và mô tả là đọc nội dung của một tài liệu rồi trả về dưới dạng chuỗi.

> **EN [02:45]:** And remember, in a perfect world, we put in a really fleshed out description right here to make sure it's super clear to Claude exactly when to use this tool. But right now, just as usual to save a little bit of time and keep you from having to type out a bunch of text here, I'm just gonna leave in a very simple description. Then I will define my actual tool function. So this is the function to run whenever we decide to run this tool. I will call it read document. It's going to take in a argument of doc ID that is going to be a string. I'm going to set that to a field with a description of ID of the document to read. And then we need to make sure that we import this field class at the top.

**VI [02:45]:** Và hãy nhớ rằng, trong kịch bản lý tưởng, chúng ta nên viết một phần mô tả thật đầy đủ và chi tiết ở đây để đảm bảo Claude hiểu cực kỳ rõ khi nào cần dùng tool này. Nhưng hiện tại, như thường lệ để tiết kiệm chút thời gian và đỡ cho bạn phải gõ quá nhiều chữ, tôi sẽ chỉ để một mô tả thật đơn giản. Tiếp theo, tôi sẽ định nghĩa hàm thực thi cho tool — tức là hàm sẽ chạy mỗi khi chúng ta quyết định gọi tool này. Tôi sẽ đặt tên nó là read document. Hàm sẽ nhận vào một đối số là doc ID có kiểu chuỗi. Tôi sẽ gán nó bằng một Field với mô tả là ID của tài liệu cần đọc. Và chúng ta cần đảm bảo đã import lớp Field này ở đầu file.

> **EN [03:27]:** So I'm going to go up to the top and add an import from pydantic import field. Then back down here, inside of the function body, I'm gonna put in my actual implementation. So the first thing I'm going to do is just make sure I handle the case in which Claude asks for a document that doesn't actually exist. So I'll say if doc ID not in docs, so in other words, if the provided document ID is not found as a key inside of this dictionary, then I'm going to raise a value error with a F string of doc with ID, doc ID not found. And then if we get past that check, I'll go ahead and return the actual document.

**VI [03:27]:** Vì vậy tôi sẽ cuộn lên đầu file và thêm dòng import: from pydantic import Field. Sau đó quay lại bên dưới, trong phần thân hàm, tôi sẽ viết phần xử lý thực tế. Việc đầu tiên tôi làm là đảm bảo xử lý trường hợp Claude yêu cầu một tài liệu thực sự không tồn tại. Vì vậy tôi sẽ viết if doc ID not in docs — nói cách khác, nếu ID tài liệu được cung cấp không có trong các key của dictionary này — thì tôi sẽ raise một ValueError với f-string báo rằng tài liệu có ID doc ID không được tìm thấy. Và nếu vượt qua được bước kiểm tra đó, tôi sẽ trả về tài liệu thực tế.

> **EN [04:10]:** So I'll return docs at doc ID. And that's it, that's all it takes to define a tool. So we've specified the name of the tool, its description, the argument that is expected, its type and a description for that argument as well. All these different decorators and field types and whatnot are all gonna be taken together by this Python MCP SDK and it's going to generate a JSON schema for us. Now that we've implemented this first tool, I'm going to remove the to-do right there and then we will implement our other tool, the one to edit a document. So we're going to repeat the exact same process.

**VI [04:10]:** Nên tôi sẽ trả về phần tử tại doc ID trong docs. Và thế là xong, chỉ cần bấy nhiêu là đủ để định nghĩa một tool. Chúng ta đã chỉ định tên của tool, phần mô tả, đối số kỳ vọng, kiểu dữ liệu cũng như mô tả cho đối số đó. Tất cả các decorator, kiểu trường (field type) và những thành phần này sẽ được Python MCP SDK tổng hợp lại để tự động sinh ra một JSON schema cho chúng ta. Giờ thì khi đã triển khai xong tool đầu tiên này, tôi sẽ xóa dòng TODO ở đó đi rồi chúng ta sẽ triển khai tool còn lại — tool dùng để chỉnh sửa tài liệu. Chúng ta sẽ lặp lại quy trình y hệt như vậy.

> **EN [04:47]:** I'll say MCP.tool, I'll give it a name of edit document with a description of edit a document by replacing a string in the document's context or semi-content with a new string. Then for the implementation, I'll call this function edit doc, actually we'll be consistent called edit document. And then we're going to take in a couple of different arguments here, first is going to be a document ID and then a old string to find and then a new string to replace the old string with. So let's write this all out, we're going to have a doc ID that will be a string with a description of ID of the document that will be edited.

**VI [04:47]:** Tôi sẽ viết mcp.tool, đặt tên là edit document với mô tả là chỉnh sửa tài liệu bằng cách thay thế một chuỗi trong nội dung tài liệu bằng một chuỗi mới. Tiếp theo về phần triển khai, tôi sẽ đặt tên hàm là edit doc — à thôi, để thống nhất thì gọi là edit document. Sau đó chúng ta sẽ nhận vào một vài đối số ở đây: đầu tiên là ID tài liệu, tiếp theo là chuỗi cũ cần tìm, và cuối cùng là chuỗi mới để thay thế cho chuỗi cũ. Hãy viết tất cả ra nhé: chúng ta sẽ có doc ID kiểu chuỗi với mô tả là ID của tài liệu sẽ được chỉnh sửa.

> **EN [05:36]:** Old string will be a string with a description of the text to replace, must match exactly including white space. And then our new string, the new text to insert in place of the old text. So our document editing here is just a very simple find and replace, that's it. Once again inside of here, I'm going to make sure that Claude is asking for a document that actually exists. So if doc ID not in docs, raise value error with a f string of doc with ID not found.

**VI [05:36]:** Old string sẽ có kiểu chuỗi với mô tả là đoạn văn bản cần thay thế, phải khớp chính xác bao gồm cả khoảng trắng. Và tiếp theo là new string, đoạn văn bản mới sẽ được chèn vào thay cho văn bản cũ. Vậy thao tác chỉnh sửa tài liệu ở đây chỉ đơn thuần là tìm và thay thế rất đơn giản, thế thôi. Một lần nữa bên trong hàm này, tôi sẽ đảm bảo Claude đang yêu cầu một tài liệu thực sự tồn tại. Vì vậy nếu doc ID không có trong docs, hãy raise ValueError với f-string báo không tìm thấy tài liệu có ID đó.

> **EN [06:24]:** And then if we do find the correct document, here's how we will do our edit, we'll say docs at doc ID is docs at doc ID, replace old string with the new string. And that's it. All right, so just like that, we have put together two tool implementations really, really quickly. I can't repeat it enough. The finding tools with this MCP Python SDK is a lot easier than writing out the schema definition manually. Now that we've got both tools put together, I'm going to delete the to-do right there. Okay, so this is a good start. We have put together our MCP server and we've implemented two tools inside of it.

**VI [06:24]:** Và sau đó, nếu tìm thấy đúng tài liệu, đây là cách chúng ta sẽ thực hiện chỉnh sửa: ta viết docs tại doc ID bằng docs tại doc ID, thay thế chuỗi cũ bằng chuỗi mới. Chỉ vậy thôi. Được rồi, chỉ đơn giản như vậy là chúng ta đã hoàn thành việc triển khai hai tool một cách cực kỳ nhanh chóng. Tôi nhấn mạnh mãi cũng không thừa: việc định nghĩa tool bằng MCP Python SDK này dễ hơn rất nhiều so với việc viết thủ công phần định nghĩa schema. Giờ khi đã hoàn thiện cả hai tool, tôi sẽ xóa dòng to-do ngay tại đây. Rồi, đây là một khởi đầu tốt. Chúng ta đã dựng xong MCP server và triển khai hai tool bên trong nó.
