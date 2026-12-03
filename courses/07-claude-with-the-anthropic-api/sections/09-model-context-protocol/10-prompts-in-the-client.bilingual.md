# 9.10 — Prompts in the client
**Tiêu đề (VI):** Prompt trong client
- **Khóa học:** Building with the Claude API · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287786
- **Bản tiếng Anh nguyên gốc:** [`10-prompts-in-the-client.en.md`](./10-prompts-in-the-client.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompts in MCP define a set of user and assistant messages that can be used by the client. These prompts should be high quality, well-tested, and relevant to the overall purpose of the MCP server.

**VI:** Prompts trong MCP định nghĩa một tập hợp các tin nhắn user và assistant mà client có thể sử dụng. Các prompt này cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích tổng thể của MCP server.

## Implementing List Prompts
## Triển khai liệt kê prompt

> **EN:**
> The first step is implementing the `list_prompts` method in your MCP client. This method retrieves all available prompts from the server:

**VI:** Bước đầu tiên là triển khai phương thức `list_prompts` trong MCP client của bạn. Phương thức này lấy tất cả các prompt hiện có từ server:

```
async def list_prompts(self) -> list[types.Prompt]:
    result = await self.session().list_prompts()
    return result.prompts
```

> **EN:**
> This simple implementation calls the session's `list_prompts` method and returns the prompts array from the result.

**VI:** Cách triển khai đơn giản này gọi phương thức `list_prompts` của session và trả về mảng prompts từ kết quả.

## Getting Individual Prompts
## Lấy từng prompt cụ thể

> **EN:**
> The `get_prompt` method retrieves a specific prompt with arguments interpolated into it. When you request a prompt, you provide arguments that get passed to the prompt function as keyword arguments:

**VI:** Phương thức `get_prompt` lấy một prompt cụ thể cùng các đối số được nội suy vào bên trong. Khi yêu cầu một prompt, bạn cung cấp các đối số để truyền vào hàm prompt dưới dạng keyword arguments:

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
    result = await self.session().get_prompt(prompt_name, args)
    return result.messages
```

> **EN:**
> The method returns the messages from the result, which form a conversation that can be fed directly into Claude.

**VI:** Phương thức này trả về các tin nhắn từ kết quả, tạo thành một cuộc hội thoại có thể đưa trực tiếp vào Claude.

## How Prompt Arguments Work
## Cách hoạt động của đối số prompt

> **EN:**
> When you define a prompt function on the server side, it can accept parameters. For example, a document formatting prompt might expect a `doc_id` parameter:

**VI:** Khi bạn định nghĩa một hàm prompt ở phía server, hàm đó có thể nhận các tham số. Ví dụ, một prompt định dạng tài liệu có thể yêu cầu tham số `doc_id`:

```
def format_document(doc_id: str):
    # The doc_id gets interpolated into the prompt
```

> **EN:**
> When the client calls `get_prompt`, the arguments dictionary should contain the expected keys. The MCP server will pass these as keyword arguments to the prompt function, allowing dynamic content to be inserted into the prompt template.

**VI:** Khi client gọi `get_prompt`, dictionary đối số cần chứa các key như mong đợi. MCP server sẽ truyền chúng dưới dạng keyword arguments vào hàm prompt, cho phép chèn nội dung động vào template của prompt.

## Testing Prompts in the CLI
## Kiểm thử prompt trong CLI

> **EN:**
> Once implemented, you can test prompts through the command-line interface. When you type a forward slash, available prompts appear as commands. Selecting a prompt may prompt you to choose from available options (like document IDs), and then the complete prompt gets sent to Claude.

**VI:** Sau khi triển khai, bạn có thể kiểm thử các prompt thông qua giao diện dòng lệnh (CLI). Khi bạn gõ dấu gạch chéo (`/`), các prompt khả dụng sẽ xuất hiện dưới dạng lệnh. Khi chọn một prompt, hệ thống có thể yêu cầu bạn chọn từ các tùy chọn có sẵn (như ID tài liệu), sau đó prompt hoàn chỉnh sẽ được gửi tới Claude.

> **EN:**
> The workflow looks like this:

**VI:** Quy trình hoạt động như sau:

> **EN:**
> - User selects a prompt (like "format")

**VI:** - Người dùng chọn một prompt (như "format")

> **EN:**
> - System prompts for required arguments (like which document to format)

**VI:** - Hệ thống yêu cầu nhập các đối số bắt buộc (như tài liệu nào cần định dạng)

> **EN:**
> - The prompt gets sent to Claude with the interpolated values

**VI:** - Prompt được gửi tới Claude cùng các giá trị đã nội suy

> **EN:**
> - Claude can then use tools to fetch additional data and complete the task

**VI:** - Sau đó, Claude có thể sử dụng các tool để lấy thêm dữ liệu và hoàn thành tác vụ

## Prompt Best Practices
## Các thực hành tốt nhất cho prompt

> **EN:**
> When creating prompts for your MCP server:

**VI:** Khi tạo prompt cho MCP server của bạn:

> **EN:**
> - Make them relevant to your server's purpose

**VI:** - Đảm bảo chúng phù hợp với mục đích của server

> **EN:**
> - Test them thoroughly before deployment

**VI:** - Kiểm thử kỹ lưỡng trước khi triển khai

> **EN:**
> - Use clear, specific instructions

**VI:** - Sử dụng hướng dẫn rõ ràng, cụ thể

> **EN:**
> - Design them to work well with your available tools

**VI:** - Thiết kế để phối hợp tốt với các tool bạn có sẵn

> **EN:**
> - Consider what arguments users will need to provide

**VI:** - Cân nhắc những đối số mà người dùng sẽ cần cung cấp

> **EN:**
> Prompts bridge the gap between predefined functionality and dynamic user needs, giving Claude structured starting points for complex tasks while maintaining flexibility through parameterization.

**VI:** Prompt giúp thu hẹp khoảng cách giữa chức năng được định nghĩa sẵn và nhu cầu động của người dùng, mang lại cho Claude điểm khởi đầu có cấu trúc cho các tác vụ phức tạp mà vẫn duy trì tính linh hoạt thông qua việc tham số hóa.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Our last major task is to implement some functionality inside of our MCP client and allow us to list out all the different prompts that are defined inside the MCP server and also get a particular prompt with some variables interpolated into it. So let's first implement list prompts. I will delete the comment and replace it with a result is await, self, session, list prompts, and then I will return result dot prompts. And that's pretty much it. And then get prompt. Now to be clear, when we get a individual prompt, we're going to be given some number of arguments. These arguments will eventually show up inside of our prompt function. So for example, inside a format document right here, we expect to receive a document ID. Inside of this args dictionary, the expectation is that there will be a document ID key. And that will be passed in to the appropriate function over here. And then we will get that value interpolated into the prompt itself. So inside the get prompt function, I will get a result from self session, get

**VI [00:00]:** Nhiệm vụ lớn cuối cùng của chúng ta là triển khai một số chức năng bên trong MCP client để liệt kê tất cả các prompt khác nhau được định nghĩa trong MCP server, đồng thời lấy một prompt cụ thể với một số biến được nội suy vào bên trong. Vậy trước tiên hãy triển khai `list_prompts`. Tôi sẽ xóa comment và thay bằng `result` bằng `await self.session.list_prompts`, rồi trả về `result.prompts`. Cơ bản là xong phần đó. Tiếp theo là `get_prompt`. Nói rõ hơn thì khi lấy một prompt riêng lẻ, chúng ta sẽ nhận một số đối số. Các đối số này cuối cùng sẽ xuất hiện bên trong hàm prompt của chúng ta. Chẳng hạn, trong phần định dạng tài liệu ngay đây, chúng ta kỳ vọng nhận một ID tài liệu. Trong dictionary `args` này, kỳ vọng sẽ có một key là ID tài liệu, và giá trị đó sẽ được truyền vào hàm tương ứng ở bên này. Sau đó, giá trị đó sẽ được nội suy vào chính prompt. Vì vậy, bên trong hàm `get_prompt`, tôi sẽ lấy kết quả từ `self.session`, gọi `get`

> **EN [01:03]:** prompt. I'm going to pass in the prompt name. That's the name of the prompt I want to retrieve. And then I'll pass in the arguments. And then I will return result dot messages. So those are the messages coming back. They form some kind of conversation that we want to feed directly into Claude. And that's it. That's all we have to do for our client. So now we can test this out inside of the CLI itself. I'll flip back over, run the project again. And now if I put in a slash right here, I'll see that I can access this format command. Now format is really just the name of the prompt that we're going to invoke. So if I select that and then hit space, I'll then be asked to select one of the different documents and you'll go with plan.md. I'll hit enter.

**VI [01:03]:** `prompt`. Tôi sẽ truyền vào tên prompt — tức tên của prompt tôi muốn lấy. Sau đó tôi truyền các đối số vào, rồi trả về `result.messages`. Đó là các tin nhắn trả về; chúng tạo thành một dạng hội thoại để chúng ta đưa trực tiếp vào Claude. Và thế là xong. Đó là tất cả những gì ta cần làm cho client. Giờ thì chúng ta có thể kiểm thử tính năng này ngay trong CLI. Tôi sẽ chuyển sang cửa sổ kia và chạy lại dự án. Bây giờ nếu tôi gõ dấu gạch chéo (`/`) ở đây, tôi sẽ thấy mình có thể truy cập lệnh `format` này. Thực chất `format` chính là tên của prompt mà chúng ta sắp gọi. Nếu tôi chọn lệnh đó rồi nhấn phím cách, hệ thống sẽ yêu cầu chọn một trong các tài liệu khác nhau, và ta sẽ chọn `plan.md`. Tôi nhấn Enter.

> **EN [01:48]:** And then we're taking that entire prompt, really just that single user message, and feeding it directly into Claude. So Claude now has the instructions to go and reformat a document into Markdown syntax. And it has also been given the ID of the document that we want to reformat. So the first thing it needs to do here is go and fetch that document's contents. And it will do so by using the Git document tool. And then finally, Claude is going to respond with the markdown version of this document. So here is the document with a bunch of markdown syntax inside of it. All right, since it looked like this work just fine, let's do a quick recap on prompts and make sure we understand what they are all about. We begin by writing out an e-evaluating a prompt that has some relevancy to our MCP server's purpose. In our case, we were making a document server. So having some functionality or something about rewriting a document in a different style, I think it kind of makes sense.

**VI [01:48]:** Sau đó, chúng ta lấy toàn bộ prompt đó — thực chất chỉ là một tin nhắn user duy nhất — và đưa thẳng vào Claude. Giờ đây Claude đã có hướng dẫn để định dạng lại một tài liệu sang cú pháp Markdown, đồng thời cũng được cung cấp ID của tài liệu cần định dạng lại. Vì vậy, việc đầu tiên Claude cần làm là đi lấy nội dung của tài liệu đó, và nó sẽ thực hiện điều này bằng cách sử dụng tool Git document. Cuối cùng, Claude sẽ phản hồi lại bằng phiên bản Markdown của tài liệu này. Đây chính là tài liệu với đầy đủ cú pháp Markdown bên trong. Được rồi, vì có vẻ mọi thứ hoạt động ổn thỏa, hãy cùng tóm tắt nhanh về prompt và đảm bảo chúng ta hiểu rõ bản chất của chúng. Chúng ta bắt đầu bằng việc viết và đánh giá một prompt có mức độ liên quan nhất định đến mục đích của MCP server. Trong trường hợp của chúng ta, chúng ta đang làm một server tài liệu, nên việc có chức năng viết lại tài liệu theo một phong cách khác cũng khá hợp lý.

> **EN [02:41]:** Once we have put our prompt together, we'll define a prompt inside the MCP server. And then our client can ask for that prompt at any point in time. When we ask for the prompt, we will put in some number of arguments that will be provided to this prompting function right here as keyword arguments. And then our function can make use of those keyword arguments inside the prompt itself.

**VI [02:41]:** Khi đã hoàn thiện prompt, chúng ta sẽ định nghĩa một prompt bên trong MCP server. Sau đó, client của chúng ta có thể yêu cầu prompt đó vào bất kỳ lúc nào. Khi yêu cầu prompt, chúng ta sẽ truyền vào một số lượng đối số nhất định, và chúng sẽ được cung cấp cho hàm tạo prompt ngay tại đây dưới dạng keyword arguments. Tiếp theo, hàm của chúng ta có thể tận dụng các keyword arguments đó ngay bên trong chính prompt.
