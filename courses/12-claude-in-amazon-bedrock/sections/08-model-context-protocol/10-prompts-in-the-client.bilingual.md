# 8.10 — Prompts in the client
**Tiêu đề (VI):** Prompt trong client
- **Khóa học:** Claude with Amazon Bedrock · **Chương 8:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276795
- **Bản tiếng Anh nguyên gốc:** [`10-prompts-in-the-client.en.md`](./10-prompts-in-the-client.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> The final step in building our MCP client is implementing prompt functionality. This allows us to list all available prompts from the server and retrieve specific prompts with variables interpolated into them.

**VI:** Bước cuối cùng trong việc xây dựng MCP client là triển khai tính năng prompt. Tính năng này cho phép chúng ta liệt kê tất cả các prompt hiện có từ server và lấy một prompt cụ thể đã được nội suy biến vào bên trong.

## Implementing List Prompts
## Triển khai liệt kê prompt

> **EN:**
> The `list_prompts` method is straightforward. We call the session's list prompts method and return the prompts:

**VI:** Phương thức `list_prompts` khá đơn giản. Chúng ta gọi phương thức liệt kê prompt của session và trả về danh sách prompt đó:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

## Getting Individual Prompts
## Lấy từng prompt cụ thể

> **EN:**
> The `get_prompt` method is more interesting because it handles argument interpolation. When we request a specific prompt, we pass arguments that get injected into the prompt function. For example, if our server has a "format" prompt that expects a `doc_id` parameter, that value gets passed through and interpolated into the actual prompt text.

**VI:** Phương thức `get_prompt` thú vị hơn vì nó xử lý việc nội suy đối số. Khi yêu cầu một prompt cụ thể, chúng ta truyền vào các đối số để đưa vào hàm prompt. Ví dụ, nếu server có một prompt "format" nhận tham số `doc_id`, giá trị đó sẽ được truyền qua và nội suy trực tiếp vào văn bản prompt thực tế.

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

> **EN:**
> The method returns messages that form a conversation ready to be fed directly into Claude.

**VI:** Phương thức này trả về các tin nhắn tạo thành một cuộc hội thoại sẵn sàng để đưa trực tiếp cho Claude.

## Testing Prompts in Action
## Kiểm thử prompt trong thực tế

> **EN:**
> When you run the client and type a forward slash, you'll see available prompts as commands. Selecting a prompt like "format" will prompt you to choose from available documents. The system then:

**VI:** Khi bạn chạy client và gõ dấu gạch chéo xuôi, bạn sẽ thấy các prompt hiện có dưới dạng lệnh. Khi chọn một prompt như "format", hệ thống sẽ nhắc bạn chọn trong số các tài liệu hiện có. Sau đó hệ thống sẽ:

> **EN:**
> - Takes the prompt with the document ID interpolated

**VI:** - Lấy prompt đã được nội suy ID tài liệu

> **EN:**
> - Feeds it directly to Claude as a user message

**VI:** - Đưa trực tiếp prompt đó cho Claude dưới dạng tin nhắn người dùng

> **EN:**
> - Claude receives both the instructions and the document ID

**VI:** - Claude nhận được cả chỉ dẫn lẫn ID tài liệu

> **EN:**
> - Claude uses available tools to fetch the document content

**VI:** - Claude sử dụng các tool hiện có để lấy nội dung tài liệu

> **EN:**
> - Claude responds with the reformatted result

**VI:** - Claude phản hồi lại kết quả đã được định dạng lại

## How Prompts Work
## Cách thức hoạt động của prompt

> **EN:**
> Prompts define a set of user and assistant messages that can be used by the client. These prompts should be high quality, well-tested, and relevant to the overall purpose of your MCP server.

**VI:** Các prompt định nghĩa một tập hợp tin nhắn của người dùng và trợ lý để client có thể sử dụng. Những prompt này nên có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích chung của MCP server của bạn.

> **EN:**
> The workflow is:

**VI:** Quy trình thực hiện là:

> **EN:**
> - Write and evaluate a prompt relevant to your MCP server's purpose

**VI:** - Viết và đánh giá một prompt phù hợp với mục đích của MCP server

> **EN:**
> - Define the prompt inside your MCP server using the `@mcp.prompt` decorator

**VI:** - Định nghĩa prompt bên trong MCP server bằng decorator `@mcp.prompt`

> **EN:**
> - Your client can request that prompt at any time

**VI:** - Client của bạn có thể yêu cầu prompt đó bất kỳ lúc nào

> **EN:**
> - When requesting the prompt, provide arguments that get passed as keyword arguments to the prompt function

**VI:** - Khi yêu cầu prompt, cung cấp các đối số để truyền dưới dạng keyword arguments cho hàm prompt

> **EN:**
> - The function uses those arguments to customize the prompt content

**VI:** - Hàm sẽ sử dụng các đối số đó để tùy chỉnh nội dung prompt

> **EN:**
> This system creates reusable, parameterized prompts that can be shared across different clients and use cases, making your MCP server more versatile and powerful.

**VI:** Hệ thống này tạo ra các prompt tham số hóa có thể tái sử dụng và chia sẻ qua nhiều client cũng như tình huống sử dụng khác nhau, giúp MCP server của bạn linh hoạt và mạnh mẽ hơn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Our last major task is to implement some functionality inside of our MCP client and allow us to list out all the different prompts that are defined inside the MCP server and also get a particular prompt with some variables interpolated into it. So let's first implement list prompts. I will delete the comment and replace it with a result is await self session list prompts and then I will return result.props and that's pretty much it. And then get prompt. Now, to be clear, when we get an individual prompt, we're going to be given some number of arguments. These arguments will eventually show up inside of our prompt function. So for example, inside a format document right here, we expect to receive a document ID.

**VI [00:00]:** Nhiệm vụ lớn cuối cùng của chúng ta là triển khai một số tính năng bên trong MCP client, cho phép liệt kê tất cả các prompt khác nhau được định nghĩa trong MCP server, đồng thời lấy một prompt cụ thể với các biến được nội suy vào bên trong. Vậy trước tiên hãy triển khai list prompts. Tôi sẽ xóa phần comment và thay bằng result là await self session list prompts, rồi trả về result.props, và thế là gần như xong. Tiếp theo là get prompt. Để nói rõ hơn, khi lấy một prompt riêng lẻ, chúng ta sẽ nhận được một số đối số. Những đối số này cuối cùng sẽ xuất hiện bên trong hàm prompt của chúng ta. Ví dụ, ngay trong phần format document ở đây, chúng ta kỳ vọng sẽ nhận được một document ID.

> **EN [00:43]:** Inside of this our dictionary, the expectation is that there will be a document ID key and that will be passed in to the appropriate function over here and then we will get that value interpolated into the prompt itself. So inside of the get prompt function, I will get a result from self session, get prompt. I'm going to pass in the prompt name. That's the name of the prompt I want to retrieve and then I'll pass in the arguments and then I will return result.messages. So those are the messages coming back. They form some kind of conversation that we want to feed directly into Claude.

**VI [00:43]:** Bên trong dictionary này, kỳ vọng sẽ có một khóa document ID để truyền vào hàm tương ứng ở đây, và sau đó giá trị đó sẽ được nội suy vào chính prompt. Vì vậy, bên trong hàm get prompt, tôi sẽ lấy result từ self session, gọi get prompt. Tôi sẽ truyền vào tên prompt — tức là tên của prompt tôi muốn lấy — rồi truyền vào các đối số, sau đó tôi sẽ trả về result.messages. Đó chính là các tin nhắn trả về. Chúng tạo thành một dạng hội thoại mà chúng ta muốn đưa trực tiếp cho Claude.

> **EN [01:18]:** And that's it. That's all we have to do for our client. So now we can test this out inside of the CLI itself. I'll flip back over, run the project again. And now if I put in a slash right here, I'll see that I can access this format command. Now format is really just the name of the prompt that we're going to invoke. So if I select that and then hit space, I'll then be asked to select one of the different documents. You'll go with plan.MD, I'll hit enter and then we're taking that entire prompt, really just that single user message and feeding it directly into Claude.

**VI [01:18]:** Và thế là xong. Đó là tất cả những gì chúng ta cần làm cho client. Giờ thì chúng ta có thể kiểm thử tính năng này ngay bên trong CLI. Tôi sẽ chuyển sang cửa sổ kia và chạy lại dự án. Bây giờ nếu tôi gõ dấu gạch chéo ở đây, tôi sẽ thấy mình có thể truy cập lệnh format này. Thực chất format chính là tên của prompt mà chúng ta sắp gọi. Vì vậy, nếu tôi chọn nó rồi nhấn phím cách, hệ thống sẽ yêu cầu tôi chọn một trong các tài liệu khác nhau. Chọn plan.MD, tôi nhấn Enter, và sau đó chúng ta lấy toàn bộ prompt đó — thực chất chỉ là một tin nhắn người dùng duy nhất — rồi đưa trực tiếp cho Claude.

> **EN [01:54]:** So Claude now has the instructions to go and reformat a document into Markdown syntax. And it has also been given the ID of the document that we want to reformat. So the first thing it needs to do here is go and fetch that document 's contents. And it will do so by using the get document tool. And then finally, Claude is going to respond with the Markdown version of this document. So here is the document with a bunch of Markdown syntax inside of it. All right, since it looked like this worked as fine, let's do a quick recap on prompts and make sure we understand what they are all about. We begin by writing out and evaluating a prompt that has some relevancy to our MCP server's purpose.

**VI [01:54]:** Lúc này Claude đã có chỉ dẫn để định dạng lại một tài liệu sang cú pháp Markdown. Nó cũng đã được cung cấp ID của tài liệu mà chúng ta muốn định dạng lại. Vì vậy, việc đầu tiên nó cần làm ở đây là đi lấy nội dung của tài liệu đó, và nó sẽ làm điều này bằng cách sử dụng tool get document. Cuối cùng, Claude sẽ phản hồi với phiên bản Markdown của tài liệu này. Đây là tài liệu với rất nhiều cú pháp Markdown bên trong. Được rồi, vì mọi thứ có vẻ đã hoạt động ổn thỏa, hãy cùng tóm tắt nhanh về prompt và đảm bảo chúng ta hiểu rõ bản chất của chúng. Chúng ta bắt đầu bằng việc viết ra và đánh giá một prompt có liên quan đến mục đích của MCP server.

> **EN [02:32]:** In our case, we were making a document server. So having some functionality or something about rewriting a document in a different style, I think it kind of makes sense. Once we have put our prompt together, we'll define a Sonnet inside the MCP server and then our client can ask for that prompt at any point in time. When we ask for the prompt, we will put in some number of arguments that will be provided to this prompting function right here as keyword arguments. And then our function can make use of those keyword arguments inside the prompt itself.

**VI [02:32]:** Trong trường hợp của chúng ta, chúng ta đang xây dựng một document server. Vì vậy, việc có tính năng hoặc gì đó liên quan đến viết lại tài liệu theo một phong cách khác nghe rất hợp lý. Sau khi đã hoàn thiện prompt, chúng ta sẽ định nghĩa một Sonnet bên trong MCP server rồi client của chúng ta có thể yêu cầu prompt đó bất kỳ lúc nào. Khi yêu cầu prompt, chúng ta sẽ truyền vào một số đối số để cung cấp cho hàm tạo prompt ngay tại đây dưới dạng keyword arguments. Và sau đó hàm của chúng ta có thể sử dụng các keyword arguments đó ngay bên trong chính prompt.
