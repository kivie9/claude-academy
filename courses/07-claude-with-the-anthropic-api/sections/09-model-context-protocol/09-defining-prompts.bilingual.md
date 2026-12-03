# 9.9 — Defining prompts
**Tiêu đề (VI):** Định nghĩa prompt
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287784
- **Bản tiếng Anh nguyên gốc:** [`09-defining-prompts.en.md`](./09-defining-prompts.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompts in MCP servers let you define pre-built, high-quality instructions that clients can use instead of writing their own prompts from scratch. Think of them as carefully crafted templates that give better results than what users might come up with on their own.

**VI:** Prompt trong MCP server cho phép bạn định nghĩa sẵn các chỉ dẫn chất lượng cao để client sử dụng thay vì phải tự viết prompt từ đầu. Hãy hình dung chúng như những template (mẫu) được thiết kế tỉ mỉ, mang lại kết quả tốt hơn so với những gì người dùng tự nghĩ ra.

## Why Use Prompts?
## Vì sao nên dùng Prompt?

> **EN:**
> Let's say you want Claude to reformat a document into markdown. A user could just type "convert report.pdf to markdown" and it would work fine. But they'd probably get much better results with a thoroughly tested prompt that includes specific instructions about formatting, structure, and output requirements.

**VI:** Giả sử bạn muốn Claude định dạng lại một tài liệu sang markdown. Người dùng có thể chỉ cần gõ "convert report.pdf to markdown" và mọi thứ vẫn chạy ổn. Nhưng họ có thể sẽ nhận được kết quả tốt hơn nhiều với một prompt đã được kiểm thử kỹ lưỡng, bao gồm các hướng dẫn cụ thể về định dạng, cấu trúc và các yêu cầu đầu ra.

> **EN:**
> The key insight is that while users can accomplish these tasks on their own, they'll get more consistent and higher-quality results when using prompts that have been carefully developed and tested by the MCP server authors.

**VI:** Điểm mấu chốt là dù người dùng có thể tự thực hiện các tác vụ này, họ sẽ nhận được kết quả nhất quán hơn và chất lượng cao hơn khi sử dụng các prompt đã được tác giả của MCP server phát triển và kiểm thử cẩn thận.

## How Prompts Work
## Cách thức hoạt động của prompt

> **EN:**
> Prompts define a set of user and assistant messages that clients can use directly. When a client requests a prompt, your server returns a list of messages that can be sent straight to Claude.

**VI:** Prompts định nghĩa một tập hợp các tin nhắn của user và assistant để client có thể sử dụng trực tiếp. Khi một client yêu cầu một prompt, server của bạn sẽ trả về một danh sách tin nhắn có thể gửi thẳng tới Claude.

> **EN:**
> The basic structure looks like this:

**VI:** Cấu trúc cơ bản trông như sau:

> **EN:**
> - Define prompts using the `@mcp.prompt()` decorator

**VI:** - Định nghĩa các prompt bằng decorator `@mcp.prompt()`

> **EN:**
> - Add a name and description for each prompt

**VI:** - Thêm tên và mô tả cho từng prompt

> **EN:**
> - Return a list of messages that form the complete prompt

**VI:** - Trả về một danh sách tin nhắn tạo thành prompt hoàn chỉnh

> **EN:**
> - These prompts should be high quality, well-tested, and relevant to your MCP server's purpose

**VI:** - Các prompt này cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích của MCP server của bạn

## Building a Format Command
## Xây dựng lệnh Format

> **EN:**
> Here's how to implement a document formatting prompt. First, you'll need to import the base message types:

**VI:** Dưới đây là cách triển khai một prompt định dạng tài liệu. Đầu tiên, bạn cần import các kiểu tin nhắn cơ bản:

```
from mcp.server.fastmcp import base
```

> **EN:**
> Then define your prompt function:

**VI:** Sau đó định nghĩa hàm prompt của bạn:

```
@mcp.prompt(
    name="format",
    description="Rewrites the contents of the document in Markdown format."
)
def format_document(
    doc_id: str = Field(description="Id of the document to format")
) -> list[base.Message]:
    prompt = f"""
Your goal is to reformat a document to be written with markdown syntax.

The id of the document you need to reformat is:

{doc_id}

Add in headers, bullet points, tables, etc as necessary. Feel free to add in extra formatting.
Use the 'edit_document' tool to edit the document. After the document has been reformatted...
"""

    return [
        base.UserMessage(prompt)
    ]
```

## Testing Your Prompts
## Kiểm thử Prompt của bạn

> **EN:**
> You can test prompts using the MCP Inspector. Navigate to the Prompts section, select your prompt, and provide any required parameters. The inspector will show you the generated messages that would be sent to Claude.

**VI:** Bạn có thể kiểm thử các prompt bằng MCP Inspector. Điều hướng đến mục Prompts, chọn prompt của bạn và cung cấp mọi tham số bắt buộc. Inspector sẽ hiển thị cho bạn các tin nhắn được tạo ra để gửi tới Claude.

> **EN:**
> This lets you verify that your prompt interpolates variables correctly and produces the expected message structure before using it in a real application.

**VI:** Điều này giúp bạn xác minh rằng prompt của mình nội suy biến chính xác và tạo ra cấu trúc tin nhắn như mong đợi trước khi dùng trong ứng dụng thực tế.

## Best Practices
## Các thực hành tốt nhất

> **EN:**
> When creating prompts for your MCP server:

**VI:** Khi tạo prompt cho MCP server của bạn:

> **EN:**
> - Focus on tasks that are central to your server's purpose

**VI:** - Tập trung vào các tác vụ cốt lõi đúng với mục đích của server

> **EN:**
> - Write detailed, specific instructions rather than vague requests

**VI:** - Viết các hướng dẫn chi tiết, cụ thể thay vì các yêu cầu mơ hồ

> **EN:**
> - Test your prompts thoroughly with different inputs

**VI:** - Kiểm thử kỹ lưỡng các prompt với nhiều đầu vào khác nhau

> **EN:**
> - Include clear descriptions so users understand what each prompt does

**VI:** - Bao gồm mô tả rõ ràng để người dùng hiểu mỗi prompt làm gì

> **EN:**
> - Consider how the prompt will work with your server's tools and resources

**VI:** - Cân nhắc cách prompt sẽ phối hợp với các tool và resource của server

> **EN:**
> Remember that prompts are meant to provide value that users couldn't easily get on their own - they should represent your expertise in the domain your MCP server covers.

**VI:** Hãy nhớ rằng prompt được tạo ra để mang lại giá trị mà người dùng khó có thể tự đạt được — chúng nên thể hiện chuyên môn của bạn trong lĩnh vực mà MCP server của bạn đảm nhiệm.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Last major focus we're going to have inside of our MCP server is going to be on prompts. Once again, just like we did with resources, we're going to implement a small feature inside of our project. And we're going to use this feature to understand what prompts are all about, just like we did with resources a moment ago. Let me tell you about the feature we're going to add into our program. We're going to add in support for slash commands. So for example, I want to have a format command. I've got some screenshots over here of how it's going to work. Whenever user types into slash, we're going to list out some number of commands that are supported by our application. For right now, we're going to have just one command called format. So if I type in just slash, I should see a little autocomplete right here, and the only autocomplete option should be format.

**VI [00:00]:** Trọng tâm lớn cuối cùng của chúng ta bên trong MCP server sẽ là về prompts. Một lần nữa, giống như những gì đã làm với resources, chúng ta sẽ triển khai một tính năng nhỏ trong dự án của mình. Và chúng ta sẽ dùng tính năng này để hiểu prompts thực chất là gì, hệt như cách chúng ta vừa làm với resources lúc nãy. Hãy để tôi nói cho bạn biết về tính năng mà chúng ta sắp thêm vào chương trình. Chúng ta sẽ thêm hỗ trợ cho các lệnh gạch chéo (slash commands). Chẳng hạn, tôi muốn có một lệnh format. Tôi có vài ảnh chụp màn hình ở đây minh họa cách nó sẽ hoạt động. Bất cứ khi nào người dùng gõ dấu gạch chéo, chúng ta sẽ liệt kê một số lệnh được ứng dụng hỗ trợ. Hiện tại, chúng ta sẽ chỉ có một lệnh gọi là format. Vì vậy, nếu tôi chỉ gõ dấu gạch chéo, tôi sẽ thấy một phần tự động hoàn thành nhỏ ngay đây, và tùy chọn duy nhất hiện lên sẽ là format.

> **EN [00:42]:** If I then select Format, I should be prompted to add in some document ID after it. So one of our different document names like report.pdf or whatever else. Then whenever user runs this command, the goal is to get Claude to reformat this document using Markdown syntax. So in other words, take the plain string that we have without any special formatting tied to it inside of each of our documents right now. Remember, inside of our MCP server, our current document content is just plain text. We want to feed this into Claude and somehow get Claude to rewrite it using Markdown syntax. So I would expect to see some output like this, something that says, I'll help you reform out the document. Claude is then going to use a tool to read the contents of the document. And then finally, inside the final response, I want to see the content of that document rewritten down here in Markdown syntax. Now, there's something interesting about this feature that I want to point out. The real core of this feature, like the real goal here, is to allow a user to reformat a document into Markdown syntax. And that is an operation

**VI [00:42]:** Nếu sau đó tôi chọn Format, tôi sẽ được nhắc nhập thêm một ID tài liệu nào đó ở phía sau. Tức là một trong các tên tài liệu khác nhau của chúng ta như report.pdf hay gì đó khác. Rồi bất cứ khi nào người dùng chạy lệnh này, mục tiêu là khiến Claude định dạng lại tài liệu đó bằng cú pháp Markdown. Nói cách khác, lấy chuỗi văn bản thuần túy vốn không có định dạng đặc biệt nào gắn kèm bên trong từng tài liệu của chúng ta hiện tại. Hãy nhớ rằng, bên trong MCP server của chúng ta, nội dung tài liệu hiện tại chỉ là văn bản thuần. Chúng ta muốn đưa nội dung này vào Claude và bằng cách nào đó khiến Claude viết lại nó bằng cú pháp Markdown. Vì thế tôi kỳ vọng sẽ thấy kết quả đầu ra kiểu như thế này, đại loại như: "Tôi sẽ giúp bạn định dạng lại tài liệu." Sau đó Claude sẽ dùng một tool để đọc nội dung tài liệu. Và cuối cùng, trong phản hồi cuối cùng, tôi muốn thấy nội dung của tài liệu đó được viết lại bên dưới theo cú pháp Markdown. Giờ có một điểm thú vị về tính năng này mà tôi muốn chỉ ra. Cốt lõi thực sự của tính năng này, hay mục tiêu thực sự ở đây, là cho phép người dùng định dạng lại một tài liệu sang cú pháp Markdown. Và đó lại là một thao tác

> **EN [01:45]:** that actually doesn't require you and I, the developers, to write out any code to implement. What do I mean by that? Well, a user can already launch our CLI and say something like reformat the report.pedia file in markdown syntax. I use your can already do this. No issue whatsoever. And Claude is going to do a reasonable job of it. It's going to take the contents of our document and reformat it into markdown. And as you can see right here, it worked entirely perfectly. So what are we really doing with this feature? Well, the thought process here is that if we just left this up to users and allowed them to manually type in something like convert this to Markdown, they might get a OK result, but they might get much better result if they had a really strong prompt that is custom tailored for this particular scenario of converting a document into Markdown. So a user might be a lot happier if you and I sat down as the MCP server authors and wrote out and tested and evaluated and went through the entire process of evaluating our really thorough, fantastic prompts

**VI [01:45]:** mà thực tế không hề đòi hỏi bạn và tôi, những nhà phát triển, phải viết bất kỳ dòng code nào để triển khai. Ý tôi là sao? À, người dùng vốn dĩ đã có thể mở CLI của chúng ta và nói đại loại như định dạng lại file report.pdf theo cú pháp markdown. Người dùng đã có thể làm việc này rồi. Không có vấn đề gì cả. Và Claude sẽ thực hiện việc đó khá ổn. Nó sẽ lấy nội dung tài liệu của chúng ta và định dạng lại sang markdown. Và như bạn thấy ngay đây, nó hoạt động hoàn toàn trơn tru. Vậy chúng ta thực sự đang làm gì với tính năng này? Suy nghĩ ở đây là nếu chúng ta chỉ phó mặc việc này cho người dùng và để họ tự gõ thủ công những câu như chuyển cái này sang Markdown, họ có thể nhận được một kết quả tạm ổn, nhưng họ sẽ có kết quả tốt hơn nhiều nếu sở hữu một prompt thực sự mạnh, được thiết kế riêng cho kịch bản chuyển đổi tài liệu sang Markdown cụ thể này. Vì vậy, người dùng sẽ hài lòng hơn nhiều nếu bạn và tôi ngồi xuống với tư cách là tác giả của MCP server, viết ra, kiểm thử, đánh giá và đi qua toàn bộ quy trình đánh giá để tạo ra những prompt thực sự chỉn chu và tuyệt vời

> **EN [02:48]:** like the one you see on the right hand side. So again, just repeat, yes, a user can execute this entire workflow on their own, but if they use this fancy prompt over here, instead, well, I think they would be all the better. This is the real goal of the prompts future inside of MCP servers. The thought here is that ahead of time, we can define a set of prompts inside of our server that are custom tailored to whatever our server is really specialized to do. In our case, our server is all about managing documents, reading documents, editing documents, and so on. So we might decide to add in a set of prompts that are very high quality that have been evaluated and tested, and we know that they work in a wide variety of different scenarios. We can then expose these prompts for use inside of any client application, like the CLI app that we are putting together right now. Now, one thing I want to point out here is that we could develop this prompt and just put it directly into our CLI code base.

**VI [02:48]:** như cái bạn thấy ở phía bên phải đây. Nên một lần nữa xin nhắc lại, đúng là người dùng có thể tự thực hiện toàn bộ quy trình này, nhưng nếu họ dùng prompt xịn sò này thay thế, thì tôi nghĩ mọi thứ sẽ tốt hơn nhiều. Đây mới là mục tiêu thực sự của tính năng prompts bên trong MCP server. Ý tưởng ở đây là từ trước đó, chúng ta có thể định nghĩa sẵn một bộ các prompt bên trong server, được tùy chỉnh riêng cho những gì server của chúng ta thực sự chuyên trách. Trong trường hợp của chúng ta, server này xoay quanh việc quản lý tài liệu, đọc tài liệu, chỉnh sửa tài liệu, v.v. Vì thế, chúng ta có thể quyết định thêm vào một bộ prompt có chất lượng rất cao, đã được đánh giá và kiểm thử, và chúng ta biết chắc rằng chúng hoạt động tốt trong nhiều kịch bản khác nhau. Sau đó, chúng ta có thể cung cấp các prompt này để sử dụng bên trong bất kỳ ứng dụng client nào, như ứng dụng CLI mà chúng ta đang lắp ghép ngay lúc này. Giờ có một điều tôi muốn lưu ý ở đây là chúng ta hoàn toàn có thể phát triển prompt này rồi đặt trực tiếp nó vào trong codebase của CLI.

> **EN [03:41]:** That is totally possible. We could do that, obviously. But again, the thought here is that your MCP server that might specialize in some particular task might expose some number of prompts that people can just come and use without having to worry about developing them ahead of time. To define a prompt inside of our MCP server, we're going to write out a little bit of syntax very similar to the tools and resources we have already put together. We will use the prompt decorator. We'll add a name to the prompt and optionally a description as well. Then whenever the client asks for this prompt, we'll send back a list of messages. These are actual user and assistant messages. So we can take the messages and send them off to Claude directly. All right, so let's go over to our server, and we're gonna try putting together our own prompt.

**VI [03:41]:** Điều đó hoàn toàn khả thi. Rõ ràng chúng ta có thể làm vậy. Nhưng một lần nữa, ý tưởng ở đây là MCP server của bạn — vốn chuyên trách một tác vụ cụ thể nào đó — có thể cung cấp sẵn một số prompt để mọi người chỉ việc đến và dùng mà không cần bận tâm tự phát triển trước. Để định nghĩa một prompt bên trong MCP server của chúng ta, chúng ta sẽ viết một đoạn cú pháp rất giống với các tool và resource mà chúng ta đã tạo trước đó. Chúng ta sẽ dùng decorator prompt. Chúng ta sẽ thêm tên cho prompt và có thể thêm cả phần mô tả nữa. Rồi bất cứ khi nào client yêu cầu prompt này, chúng ta sẽ gửi lại một danh sách các tin nhắn. Đây thực sự là các tin nhắn của user và assistant. Nhờ vậy, chúng ta có thể lấy các tin nhắn đó và gửi thẳng tới Claude. Được rồi, giờ hãy quay sang server của chúng ta, và chúng ta sẽ thử tự tay tạo prompt của riêng mình.

> **EN [04:23]:** And just like you see right here, it's gonna be all about taking the contents of a document and somehow rewriting it in Markdown format. Okay, so back inside my editor, I'm gonna find my MCP server file. I'm gonna go down a little bit to the comment about rewriting a document in Markdown format. I'll delete that to do, and then I'll add in a MCP prompt, the name of format, and a description of rewrites the contents of the document in Markdown format. I'll then add in an actual implementation. So format document, I can receive as an argument a doc ID, and then optionally we can add in a field description here as well, just like we did with our tool earlier on. So I can optionally add in a field with a description of ID of the document to format. And I'm also going to add in a type annotation of string. Just make sure that's really clear as well. From this function, we are going to return

**VI [04:23]:** Và đúng như bạn thấy ngay đây, tất cả sẽ xoay quanh việc lấy nội dung của một tài liệu và viết lại nó theo định dạng Markdown. Okay, quay lại bên trong trình soạn thảo, tôi sẽ tìm đến file MCP server của mình. Tôi sẽ cuộn xuống một chút đến đoạn comment về việc viết lại tài liệu theo định dạng Markdown. Tôi sẽ xóa dòng TODO đó đi, rồi thêm vào một MCP prompt với tên là format, và mô tả là viết lại nội dung tài liệu theo định dạng Markdown. Sau đó tôi sẽ thêm phần triển khai thực tế. Vậy với hàm format document, tôi có thể nhận vào một tham số là doc ID, và tùy chọn thêm một mô tả trường (field description) ở đây nữa, giống như chúng ta đã làm với tool trước đó. Nên tôi có thể tùy chọn thêm một field với mô tả là ID của tài liệu cần định dạng. Và tôi cũng sẽ thêm chú thích kiểu (type annotation) là string để đảm bảo mọi thứ thật rõ ràng. Từ hàm này, chúng ta sẽ trả về

> **EN [05:27]:** a list of messages. I'm going to make sure I add in an import for this base thing at the top right away. So right underneath the existing MCP server import, I will add in from MCP server fast MCP prompts import base. then back down at the bottom. Inside of here, we're going to define our very well-tested, very well-evaluated prompt. I wrote a prompt out ahead of time. I'm going to paste it in like so. So this prompt is just asking Claude to take in a document ID. Implicitly, we are kind of asking Claude to fetch the document ID's contents using the redocument tool. And then after getting that document, just go ahead and rewrite it with Markdown syntax.

**VI [05:27]:** một danh sách các message. Tôi sẽ thêm ngay dòng import cho phần `base` này ở đầu file. Ngay bên dưới dòng import MCP server hiện có, tôi sẽ thêm `from MCP server fast MCP prompts import base`. Sau đó quay xuống phía dưới. Ở bên trong đây, chúng ta sẽ định nghĩa một prompt đã được kiểm thử và đánh giá rất kỹ lưỡng. Tôi đã viết sẵn một prompt từ trước và sẽ dán vào như thế này. Prompt này chỉ đơn giản yêu cầu Claude nhận vào một document ID. Một cách ngầm định, chúng ta đang yêu cầu Claude lấy nội dung của document ID đó bằng tool `redocument`, rồi sau khi lấy được tài liệu thì viết lại nó bằng cú pháp Markdown.

> **EN [06:11]:** And finally, after rewriting it, edit the document as well to save those updates inside of our server. Now, after defining this prompt, we're then going to return a list of messages. So down here, I'm going to return a list with base user message, and I'm going to feed in our prompt that we just wrote out to it, like so. Now I'm going to save this file, and then let's go start up our MCP development inspector and test out this prompt from that interface. So at my terminal, I'll run that same command again, and then navigate to that address inside of my browser. I'll make sure I connect to my server. I'll then find the prompts section. I'm going to list out all the different prompts that are available to us. And at this point in time, we have one prompt, just format. So I click on format, and then I have to enter in a document ID right here.

**VI [06:11]:** Và cuối cùng, sau khi viết lại xong, hãy chỉnh sửa luôn tài liệu đó để lưu các cập nhật vào bên trong server của chúng ta. Bây giờ, sau khi định nghĩa prompt này, chúng ta sẽ trả về một danh sách các message. Ở phía dưới đây, tôi sẽ trả về một danh sách chứa `base user message` và truyền vào đó prompt mà chúng ta vừa viết, như thế này. Giờ tôi sẽ lưu file này lại, rồi cùng khởi động trình kiểm tra phát triển MCP (MCP development inspector) và thử nghiệm prompt này ngay trên giao diện đó. Trong terminal, tôi sẽ chạy lại câu lệnh tương tự như trước, sau đó truy cập vào địa chỉ đó trên trình duyệt. Tôi sẽ đảm bảo kết nối tới server của mình, rồi tìm đến mục prompts. Tôi sẽ liệt kê toàn bộ các prompt hiện có. Tại thời điểm này, chúng ta có một prompt duy nhất là `format`. Vậy nên tôi nhấp vào `format`, và tiếp theo tôi cần nhập một document ID vào ngay đây.

> **EN [07:01]:** Let's, this time around, maybe we'll put in a document ID of how about outlook.pdf. So I'll put that in. And then get prompt. And then here is our list of messages. So these have been put together ahead of time. I've got one message part here. So a text part with our full prompt right there. We could see that the document ID was interpolated into it. Now that we have these messages, we can send them off to Claude. and hopefully we're going to get back some appropriate kind of response. So once again, the entire idea here behind these prompts, we might implement inside of our MCP server, is that the prompts we are defining are going to be well-tested, well-evaluated, really specialized to one particular use case.

**VI [07:01]:** Lần này, thử nhập một document ID là `outlook.pdf` xem sao. Tôi sẽ nhập tên đó vào, rồi chọn get prompt. Và đây là danh sách các message của chúng ta. Chúng đã được ghép sẵn từ trước. Ở đây tôi có một phần message, cụ thể là một phần văn bản (text part) chứa đầy đủ prompt của chúng ta ngay tại đó. Chúng ta có thể thấy document ID đã được nội suy vào bên trong prompt. Giờ khi đã có các message này, chúng ta có thể gửi chúng tới Claude và hy vọng sẽ nhận lại được phản hồi phù hợp. Một lần nữa, ý tưởng cốt lõi đằng sau những prompt mà chúng ta triển khai bên trong MCP server là các prompt được định nghĩa này sẽ được kiểm thử kỹ, đánh giá kỹ và thực sự chuyên biệt cho một trường hợp sử dụng (use case) cụ thể.
