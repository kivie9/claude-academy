# 8.9 — Defining prompts
**Tiêu đề (VI):** Định nghĩa prompt
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276801
- **Bản tiếng Anh nguyên gốc:** [`09-defining-prompts.en.md`](./09-defining-prompts.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> MCP servers can define prompts - pre-written, high-quality instructions that clients can use instead of writing their own prompts from scratch. Think of prompts as carefully crafted templates that give better results than what users might write on their own.

**VI:** MCP server có thể định nghĩa các prompt — những chỉ dẫn chất lượng cao được viết sẵn để client sử dụng thay vì phải tự viết prompt từ đầu. Hãy hình dung prompt như những khuôn mẫu được thiết kế kỹ lưỡng, mang lại kết quả tốt hơn so với những gì người dùng thường tự viết.

## Why Use Prompts?
## Vì sao nên dùng Prompt?

> **EN:**
> Let's say you want Claude to reformat a document into markdown. You could just ask "Convert report.pdf to markdown" and it would work fine. But you'd probably get much better results with a thoroughly tested, detailed prompt that covers edge cases and gives specific formatting instructions.

**VI:** Giả sử bạn muốn Claude định dạng lại một tài liệu sang markdown. Bạn có thể chỉ cần yêu cầu "Chuyển report.pdf sang markdown" và kết quả vẫn ổn. Nhưng bạn sẽ nhận được kết quả tốt hơn nhiều nếu dùng một prompt chi tiết, được kiểm thử kỹ lưỡng, bao quát các trường hợp biên và đưa ra hướng dẫn định dạng cụ thể.

> **EN:**
> The idea is simple: as MCP server developers, we can spend time crafting and testing really good prompts, then make them available to anyone using our server. Users get better results without having to become prompt engineering experts themselves.

**VI:** Ý tưởng rất đơn giản: với tư cách là nhà phát triển MCP server, chúng ta có thể dành thời gian xây dựng và kiểm thử những prompt thực sự tốt, rồi cung cấp sẵn cho bất kỳ ai sử dụng server của mình. Người dùng sẽ có kết quả tốt hơn mà không cần tự trở thành chuyên gia prompt engineering.

## Defining a Prompt
## Định nghĩa Prompt

> **EN:**
> Prompts use a similar decorator pattern to tools and resources. Here's the basic structure:

**VI:** Prompt sử dụng mẫu decorator tương tự như tool và resource. Dưới đây là cấu trúc cơ bản:

```
@mcp.prompt(
    name="format",
    description="Rewrites the contents of the document in Markdown format."
)
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    # Return a list of messages
```

> **EN:**
> The function returns a list of messages that can be sent directly to Claude. This lets you build complex prompts with multiple user and assistant messages if needed.

**VI:** Hàm này trả về một danh sách các message có thể gửi trực tiếp tới Claude. Nhờ đó, bạn có thể xây dựng các prompt phức tạp gồm nhiều user message và assistant message nếu cần.

## Building the Format Prompt
## Xây dựng Format Prompt

> **EN:**
> For our document server, we'll create a prompt that reformats documents into markdown. The prompt needs to:

**VI:** Đối với document server của chúng ta, ta sẽ tạo một prompt để định dạng lại tài liệu sang markdown. Prompt này cần:

> **EN:**
> - Take a document ID as input

**VI:** - Nhận một document ID làm đầu vào

> **EN:**
> - Use the read_doc_contents tool to get the document

**VI:** - Sử dụng tool read_doc_contents để lấy nội dung tài liệu

> **EN:**
> - Reformat it with proper markdown syntax

**VI:** - Định dạng lại tài liệu theo đúng cú pháp markdown

> **EN:**
> - Save the changes back to the document

**VI:** - Lưu các thay đổi trở lại tài liệu

> **EN:**
> Here's how the implementation looks:

**VI:** Dưới đây là cách triển khai:

```
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    prompt = f"""
Your goal is to reformat a document to be written with markdown syntax.

The id of the document you need to reformat is:

{doc_id}

Add in headers, bullet points, tables, etc as necessary. Feel free to add in structure.
Use the 'edit_document' tool to edit the document. After the document has been reformatted...
"""

    return [
        base.UserMessage(prompt)
    ]
```

## Testing the Prompt
## Kiểm thử Prompt

> **EN:**
> Once you've defined your prompt, you can test it using the MCP Inspector. Navigate to the Prompts tab, select your prompt, and provide the required parameters.

**VI:** Sau khi định nghĩa prompt, bạn có thể kiểm thử nó bằng MCP Inspector. Chuyển đến tab Prompts, chọn prompt của bạn và cung cấp các tham số cần thiết.

> **EN:**
> The inspector will show you the generated messages that would be sent to Claude. You can verify that parameter interpolation works correctly and that your prompt contains all the necessary instructions.

**VI:** Inspector sẽ hiển thị các message được tạo ra để gửi tới Claude. Bạn có thể xác minh rằng việc nội suy tham số hoạt động chính xác và prompt của bạn chứa đầy đủ các chỉ dẫn cần thiết.

## Key Benefits
## Những lợi ích chính

> **EN:**
> - Quality Control - Server authors can test and refine prompts before users see them

**VI:** - Kiểm soát chất lượng - Tác giả server có thể kiểm thử và tinh chỉnh prompt trước khi người dùng nhìn thấy chúng

> **EN:**
> - Consistency - Everyone gets the same high-quality prompt instead of improvising

**VI:** - Tính nhất quán - Mọi người đều dùng chung một prompt chất lượng cao thay vì phải tự ứng biến

> **EN:**
> - Specialization - Prompts can be tailored to your server's specific domain and capabilities

**VI:** - Tính chuyên biệt - Prompt có thể được tinh chỉnh riêng cho lĩnh vực và năng lực cụ thể của server

> **EN:**
> - Reusability - Multiple client applications can use the same well-crafted prompts

**VI:** - Khả năng tái sử dụng - Nhiều ứng dụng client khác nhau có thể dùng chung những prompt được thiết kế kỹ lưỡng này

> **EN:**
> Remember to import the base module for message types:

**VI:** Hãy nhớ import module base để sử dụng các kiểu message:

```
from mcp.server.fastmcp.prompts import base
```

> **EN:**
> Prompts are particularly valuable when your MCP server has a specific focus area - like document management, data analysis, or code generation. You can provide users with battle-tested prompts that leverage your server's tools effectively.

**VI:** Prompt đặc biệt hữu ích khi MCP server của bạn tập trung vào một lĩnh vực cụ thể — như quản lý tài liệu, phân tích dữ liệu hay sinh mã nguồn. Bạn có thể cung cấp cho người dùng những prompt đã được kiểm chứng thực tế để tận dụng hiệu quả các tool của server.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Last major focus we're gonna have inside of our MCP server is going to be on prompts. Once again, just like we did with resources, we're going to implement a small feature inside of our project and we're going to use this feature to understand what prompts are all about, just like we did with resources a moment ago. Let me tell you about the feature we're gonna add into our program. We're going to add in support for slash commands. So for example, I want to have a format command. I've got some screenshots over here of how it's going to work. Whenever a user types in a slash, we're going to list out some number of commands that are supported by our application. For right now, we're gonna have just one command called format. So if I type in just slash, I should see a little autocomplete right here and the only autocomplete option should be format.

**VI [00:00]:** Trọng tâm lớn cuối cùng của chúng ta bên trong MCP server sẽ là phần prompt. Một lần nữa, giống như những gì đã làm với resource, chúng ta sẽ triển khai một tính năng nhỏ trong dự án và dùng tính năng này để hiểu rõ bản chất của prompt, tương tự cách chúng ta vừa tìm hiểu resource lúc nãy. Để tôi nói cho bạn biết về tính năng mà ta sắp thêm vào chương trình. Chúng ta sẽ bổ sung hỗ trợ cho các lệnh slash command. Chẳng hạn, tôi muốn có một lệnh format. Ở đây tôi có vài ảnh chụp màn hình minh họa cách nó hoạt động. Bất cứ khi nào người dùng gõ dấu gạch chéo (/), chúng ta sẽ liệt kê một số lệnh mà ứng dụng hỗ trợ. Hiện tại, ta sẽ chỉ có một lệnh duy nhất gọi là format. Vì vậy, nếu tôi chỉ gõ dấu gạch chéo, tôi sẽ thấy một danh sách tự động hoàn thành nhỏ ở đây và tùy chọn duy nhất sẽ là format.

> **EN [00:42]:** If I then select format, I should be prompted to add in some document ID after it. So one of our different document names like report.pdf or whatever else. Then whenever user runs this command, the goal is to get Claude to reformat this document using a markdown syntax. So in other words, take the plain string that we have without any special formatting tied to it inside of each of our documents right now. Remember inside of our MCP server, our current document content is just plain text. We want to feed this into Claude and somehow get Claude to rewrite it using markdown syntax. So I would expect to see some output like this, something that says I'll help you reformat the document.

**VI [00:42]:** Sau đó, nếu tôi chọn format, hệ thống sẽ nhắc tôi nhập thêm một document ID phía sau. Tức là một trong các tên tài liệu của chúng ta như report.pdf hay tài liệu nào khác. Rồi mỗi khi người dùng chạy lệnh này, mục tiêu là để Claude định dạng lại tài liệu đó theo cú pháp markdown. Nói cách khác, lấy chuỗi văn bản thuần hiện có bên trong mỗi tài liệu của chúng ta vốn chưa gắn bất kỳ định dạng đặc biệt nào. Hãy nhớ rằng bên trong MCP server, nội dung tài liệu hiện tại chỉ là plain text. Chúng ta muốn đưa nội dung này cho Claude và bằng cách nào đó yêu cầu Claude viết lại bằng cú pháp markdown. Khi đó, tôi kỳ vọng sẽ thấy kết quả kiểu như thông báo: tôi sẽ giúp bạn định dạng lại tài liệu.

> **EN [01:23]:** Claude is then going to use a tool to read the contents of the document and then finally inside the final response, I want to see the content of that document rewritten down here in markdown syntax. Now, there is something interesting about this feature that I want to point out. The real core of this feature, like the real goal here, is to allow a user to reformat a document into markdown syntax. And that is an operation that actually doesn't require you and I, the developers, to write out any code to implement. What do I mean by that? Well, a user can already launch our CLI and say something like reformat the report.media file in markdown syntax. A user can already do this, no issue whatsoever.

**VI [01:23]:** Tiếp theo, Claude sẽ dùng một tool để đọc nội dung tài liệu và cuối cùng trong phản hồi hoàn chỉnh, tôi muốn thấy nội dung của tài liệu đó được viết lại ở bên dưới theo cú pháp markdown. Giờ có một điểm thú vị về tính năng này mà tôi muốn chỉ ra. Cốt lõi thực sự của tính năng này, hay mục tiêu chính ở đây, là cho phép người dùng định dạng lại tài liệu sang cú pháp markdown. Và đó thực ra là một thao tác mà bạn và tôi, với tư cách lập trình viên, không cần phải viết thêm code để triển khai. Ý tôi là sao? À, người dùng vốn đã có thể khởi chạy CLI của chúng ta và nói đại loại như hãy định dạng lại file report.media theo cú pháp markdown. Người dùng đã có thể làm điều này rồi, hoàn toàn không có vấn đề gì.

> **EN [02:06]:** And Claude is going to do a reasonable job of it. It's going to take the contents of our document and reformat it into markdown. As you can see right here, it worked entirely perfectly. So what are we really doing with this feature? Well, the thought process here is that if we just left this up to users and allowed them to manually type in something like convert this to markdown, they might get a okay result, but they might get much better result if they had a really strong prompt that is custom tailored for this particular scenario of converting a document into markdown. So a user might be a lot happier if you and I sat down as the MCP server authors and wrote out and tested and emailed and went through the entire process of developing a really thorough, fantastic prompt, like the one you see on the right hand side.

**VI [02:06]:** Và Claude sẽ xử lý việc đó khá tốt. Nó sẽ lấy nội dung tài liệu của chúng ta và định dạng lại sang markdown. Như bạn thấy ngay tại đây, mọi thứ hoạt động hoàn hảo. Vậy thực chất chúng ta đang làm gì với tính năng này? Suy nghĩ đằng sau là thế này: nếu chỉ phó mặc cho người dùng tự gõ tay một câu đại loại như chuyển cái này sang markdown, họ có thể nhận được kết quả tạm ổn, nhưng họ sẽ có kết quả tốt hơn nhiều nếu sở hữu một prompt thực sự mạnh mẽ được thiết kế riêng cho kịch bản chuyển đổi tài liệu sang markdown. Vì thế, người dùng sẽ hài lòng hơn nhiều nếu bạn và tôi — với vai trò tác giả MCP server — ngồi lại viết, kiểm thử, đánh giá và trải qua toàn bộ quy trình phát triển một prompt thật kỹ lưỡng, xuất sắc như cái bạn thấy ở phía bên phải.

> **EN [02:50]:** So again, just repeat. Yes, a user can execute this entire workflow on their own, but if they use this fancy prompt over here, instead, well, I think they would be all the better. This is the real goal of the prompts feature inside of MCP servers. The thought here is that ahead of time, we can define a set of prompts inside of our server that are custom tailored to whatever our server is really specialized to do. In our case, our server is all about managing documents, reading documents, editing documents, and so on. So we might decide to add in a set of prompts that are very high quality, that have been evaled and tested, and we know that they work in a wide variety of different scenarios.

**VI [02:50]:** Vậy một lần nữa, xin nhắc lại. Đúng là người dùng có thể tự thực hiện toàn bộ quy trình này, nhưng nếu họ dùng prompt xịn sò này thay vào đó thì kết quả sẽ tốt hơn rất nhiều. Đây chính là mục tiêu thực sự của tính năng prompt bên trong các MCP server. Ý tưởng ở đây là chúng ta có thể định nghĩa trước một bộ prompt trong server, được tinh chỉnh riêng cho đúng chuyên môn mà server thực sự đảm nhiệm. Trong trường hợp của chúng ta, server xoay quanh việc quản lý tài liệu, đọc tài liệu, chỉnh sửa tài liệu, v.v. Vì vậy, ta có thể quyết định bổ sung một bộ prompt chất lượng rất cao, đã được eval và kiểm thử kỹ, đảm bảo hoạt động tốt trong nhiều kịch bản khác nhau.

> **EN [03:27]:** We can then expose these prompts for use inside of any client application, like the CLI app that we are putting together right now. Now, one thing I want to point out here is that we could develop this prompt and just put it directly into our CLI code base. That is totally possible. We could do that, obviously. But again, the thought here is that your MCP server that might specialize in some particular task might expose some number of prompts so that people can just come and use without having to worry about developing them ahead of time. To define a prompt inside of our MCP server, we're going to write out a little bit of syntax, very similar to the tools and resources we have already put together. We will use the prompt decorator.

**VI [03:27]:** Sau đó, ta có thể cung cấp các prompt này để sử dụng bên trong bất kỳ ứng dụng client nào, chẳng hạn như ứng dụng CLI mà ta đang xây dựng lúc này. Một điểm tôi muốn lưu ý ở đây là ta hoàn toàn có thể phát triển prompt này rồi đặt thẳng vào codebase của CLI. Điều đó hoàn toàn khả thi, dĩ nhiên là làm được. Nhưng một lần nữa, ý tưởng ở đây là MCP server của bạn — vốn chuyên về một tác vụ cụ thể — có thể cung cấp sẵn một số lượng prompt nhất định để mọi người chỉ việc lấy dùng luôn mà không phải lo tự xây dựng từ trước. Để định nghĩa một prompt bên trong MCP server, ta sẽ viết một đoạn cú pháp rất giống với các tool và resource mà ta đã tạo trước đó. Ta sẽ sử dụng decorator prompt.

> **EN [04:04]:** We will add a name to the prompt, and optionally a description as well. Then, whenever the client asks for this prompt, we'll send back a list of messages. These are actual user and assistant messages. So we can take the messages and send them off to Claude directly. All right, so let's go over to our server, and we're going to try putting together our own prompt. And just like you see right here, it's going to be all about taking the contents of a document and somehow rewriting it in Markdown format. Okay, so back inside my editor, I'm going to find my MCP server file. I'm going to go down a little bit to the comment about rewriting a document in Markdown format.

**VI [04:04]:** Chúng ta sẽ thêm tên cho prompt, và tùy chọn thêm cả phần mô tả nữa. Sau đó, mỗi khi client yêu cầu prompt này, ta sẽ trả về một danh sách các message. Đây là các user message và assistant message thực thụ, nên ta có thể lấy danh sách message này và gửi thẳng tới Claude. Được rồi, giờ hãy quay sang server của chúng ta và thử tự tạo một prompt riêng. Và giống như bạn thấy ở đây, prompt này sẽ xoay quanh việc lấy nội dung của một tài liệu rồi viết lại theo định dạng Markdown. Okay, quay lại trong trình soạn thảo, tôi sẽ tìm đến file MCP server của mình. Tôi sẽ cuộn xuống một chút tới dòng comment nói về việc viết lại tài liệu theo định dạng Markdown.

> **EN [04:41]:** I'll delete that to do, and then I'll add in a MCP prompt, the name of format, and a description of rewrites the contents of the document in Markdown format. I'll then add in an actual implementation. So format document. I'm going to receive as an argument a doc ID, and then optionally we can add in a field description here as well, just like we did with our tool earlier on. So I can optionally add in a field with a description of ID of the document to format. And I'm also going to add in a type annotation of string, just to make sure that's really clear as well.

**VI [04:41]:** Tôi sẽ xóa dòng TODO đó đi, rồi thêm vào một MCP prompt với tên là format, và mô tả là viết lại nội dung của tài liệu theo định dạng Markdown. Sau đó tôi sẽ thêm phần triển khai thực tế, tức là hàm format document. Tôi sẽ nhận vào một tham số là doc ID, và tùy chọn ta cũng có thể thêm mô tả trường ở đây, giống như cách đã làm với tool trước đó. Vậy nên tôi có thể tùy chọn thêm một field với mô tả là ID của tài liệu cần định dạng. Và tôi cũng sẽ thêm type annotation là string để đảm bảo mọi thứ thật rõ ràng.

> **EN [05:26]:** From this function, we are going to return a list of messages. I'm going to make sure I add in an import for this base thing at the top right away. So right underneath the existing MCP server import, I will add in from MCP server fast MCP prompts import base. Then back down at the bottom. Inside of here, we're going to define our very well tested, very well-evalmed prompt. I wrote a prompt out ahead of time. I'm going to paste it in like so. So this prompt is just asking Claude to take in a document ID. Implicitly, we are kind of asking Claude to fetch the document ID's contents using the read document tool.

**VI [05:26]:** Từ hàm này, chúng ta sẽ trả về một danh sách các message. Tôi sẽ thêm ngay phần import cho thành phần base này ở đầu file. Ngay bên dưới dòng import MCP server hiện có, tôi sẽ thêm "from MCP server fast MCP prompts import base". Sau đó quay lại phía dưới. Bên trong hàm này, chúng ta sẽ định nghĩa một prompt đã được kiểm thử rất kỹ và đánh giá bài bản qua eval. Tôi đã viết sẵn một prompt từ trước và sẽ dán vào như thế này. Prompt này chỉ đơn giản yêu cầu Claude nhận vào một document ID. Ngầm hiểu ở đây là chúng ta đang yêu cầu Claude lấy nội dung của document ID đó bằng tool read document.

> **EN [06:07]:** And then after getting that document, just go ahead and rewrite it with Markdown syntax. And finally, after rewriting it, edit the document as well to save those updates inside of our server. Now, after defining this prompt, we're then going to return a list of messages. So down here, I'm going to return a list with base user message. And I'm going to feed in our prompt that we just wrote out to it like so. Now I'm going to save this file. And then let's go start up our MCP development inspector and test out this prompt from that interface. So at my terminal, I'll run that same command again and then navigate to that address inside of my browser.

**VI [06:07]:** Tiếp theo, sau khi lấy được tài liệu đó, hãy viết lại nó bằng cú pháp Markdown. Cuối cùng, sau khi viết lại xong, hãy chỉnh sửa luôn tài liệu để lưu các cập nhật đó vào bên trong server của chúng ta. Bây giờ, sau khi đã định nghĩa prompt này, chúng ta sẽ trả về một danh sách các message. Ở đây, tôi sẽ trả về một danh sách chứa một base user message và truyền prompt chúng ta vừa viết vào đó như thế này. Giờ tôi sẽ lưu file này lại. Sau đó, hãy khởi động MCP development inspector và kiểm tra thử prompt này từ giao diện đó. Vậy nên tại terminal, tôi sẽ chạy lại chính câu lệnh lúc trước rồi truy cập vào địa chỉ đó trong trình duyệt.

> **EN [06:46]:** I'll make sure I connect to my server. I'll then find the prompts section. I'm going to list out all the different prompts that are available to us. And at this point in time, we have one prompt, just format. So I'll click on format and then I have to enter in a document ID right here. Let's, this time around, maybe we'll put in a document ID of how about Outlook.pdf. So I'll put that in and then get prompt. And then here is our list of messages. So these have been put together ahead of time. I've got one message part here. So a text part with our full prompt right there. We could see that the document ID was interpolated into it.

**VI [06:46]:** Tôi sẽ đảm bảo đã kết nối tới server của mình. Tiếp theo, tôi tìm đến mục prompts và liệt kê tất cả các prompt hiện có. Tại thời điểm này, chúng ta chỉ có một prompt duy nhất là format. Tôi sẽ nhấp vào format, sau đó tôi cần nhập một document ID vào đây. Lần này, thử nhập document ID là Outlook.pdf xem sao. Tôi nhập vào rồi chọn get prompt. Và đây là danh sách các message của chúng ta. Chúng đã được ghép lại sẵn từ trước. Ở đây tôi có một phần tử message — một phần văn bản chứa toàn bộ prompt của chúng ta ngay tại đó. Có thể thấy document ID đã được nội suy vào bên trong prompt.

> **EN [07:26]:** So now that we have these messages, we can take them and send them off to bedrock. And hopefully we're going to get back some appropriate kind of response. So once again, the entire idea here behind these prompts we might implement inside of our MCP server is that the prompts we are defining are going to be well tested, well evaled, really specialized to one particular use case.

**VI [07:26]:** Giờ đây khi đã có các message này, chúng ta có thể lấy chúng và gửi tới Bedrock, và hy vọng sẽ nhận lại được phản hồi phù hợp. Một lần nữa, ý tưởng cốt lõi đằng sau những prompt mà chúng ta triển khai bên trong MCP server là các prompt được định nghĩa ra sẽ được kiểm thử kỹ lưỡng, đánh giá bài bản qua eval và thực sự chuyên biệt cho một trường hợp sử dụng cụ thể.
