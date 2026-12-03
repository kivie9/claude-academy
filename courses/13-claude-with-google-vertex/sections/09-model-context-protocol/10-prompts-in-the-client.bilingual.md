# 9.10 — Prompts in the client
**Tiêu đề (VI):** Prompt trong client
- **Khóa học:** Claude on Google Cloud · **Chương 9:** Model Context Protocol
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289209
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
> The `get_prompt` method is more interesting because it handles argument interpolation. When we request a specific prompt, we pass arguments that get injected into the prompt function. For example, if our server has a "format" prompt that expects a `doc_id` parameter, we provide that value in the arguments dictionary:

**VI:** Phương thức `get_prompt` thú vị hơn vì nó xử lý việc nội suy đối số (argument interpolation). Khi yêu cầu một prompt cụ thể, chúng ta truyền các đối số để đưa vào hàm prompt. Ví dụ, nếu server của chúng ta có prompt "format" yêu cầu tham số `doc_id`, ta cung cấp giá trị đó trong dictionary đối số:

```
async def get_prompt(self, prompt_name, args: dict[str, str]):
result = await self.session().get_prompt(prompt_name, args)
return result.messages
```

> **EN:**
> The method returns messages that form a conversation ready to be fed directly into Claude.

**VI:** Phương thức này trả về các tin nhắn tạo thành một cuộc hội thoại sẵn sàng để đưa trực tiếp cho Claude.

## How Prompt Arguments Work
## Cách hoạt động của đối số prompt

> **EN:**
> When you define a prompt function in your MCP server, any parameters become available as interpolation variables. The arguments dictionary you pass to `get_prompt` provides values for these parameters. The server then generates the complete prompt with your values substituted in the appropriate places.

**VI:** Khi bạn định nghĩa một hàm prompt trong MCP server, mọi tham số đều trở thành biến nội suy. Dictionary đối số mà bạn truyền vào `get_prompt` sẽ cung cấp giá trị cho các tham số này. Sau đó, server tạo ra prompt hoàn chỉnh với các giá trị của bạn được thay thế vào đúng vị trí.

## Testing the Implementation
## Kiểm thử phần triển khai

> **EN:**
> Once implemented, you can test prompts through the CLI. When you type a forward slash, available prompts appear as commands. Selecting a prompt like "format" will prompt you to choose values for any required arguments (like selecting a document to format). The system then:

**VI:** Sau khi triển khai, bạn có thể kiểm thử các prompt thông qua CLI. Khi bạn gõ dấu gạch chéo (/), các prompt khả dụng sẽ hiển thị dưới dạng lệnh. Khi chọn một prompt như "format", hệ thống sẽ yêu cầu bạn chọn giá trị cho các đối số bắt buộc (chẳng hạn như chọn một tài liệu để định dạng). Sau đó, hệ thống sẽ:

> **EN:**
> - Retrieves the prompt with your arguments interpolated

**VI:** - Truy xuất prompt đã được nội suy với các đối số của bạn

> **EN:**
> - Sends the complete prompt to Claude

**VI:** - Gửi prompt hoàn chỉnh đó tới Claude

> **EN:**
> - Claude executes any necessary tool calls to fulfill the request

**VI:** - Claude thực thi mọi tool call cần thiết để đáp ứng yêu cầu

> **EN:**
> - Returns the formatted result

**VI:** - Trả về kết quả đã được định dạng

## Prompts in Practice
## Prompt trong thực tế

> **EN:**
> Prompts define reusable sets of user and assistant messages that clients can invoke. They should be high-quality, well-tested, and relevant to your MCP server's purpose. Think of them as pre-built workflows that combine your server's tools and resources to accomplish specific tasks.

**VI:** Các prompt định nghĩa những tập hợp tin nhắn user và assistant có thể tái sử dụng mà client có thể gọi. Chúng cần có chất lượng cao, được kiểm thử kỹ lưỡng và phù hợp với mục đích của MCP server. Hãy xem chúng như các quy trình làm việc (workflow) dựng sẵn, kết hợp các tool và resource của server để hoàn thành những tác vụ cụ thể.

> **EN:**
> The prompt system creates a clean separation between the prompt logic (defined on the server) and the execution (handled by the client and Claude). This makes it easy to create sophisticated, multi-step workflows that users can trigger with simple commands.

**VI:** Hệ thống prompt tạo ra sự tách biệt rõ ràng giữa logic của prompt (được định nghĩa trên server) và phần thực thi (do client và Claude đảm nhiệm). Điều này giúp bạn dễ dàng xây dựng các quy trình nhiều bước phức tạp mà người dùng có thể kích hoạt chỉ bằng những lệnh đơn giản.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Our last major task is to implement some functionality inside of our MCP client and allow us to list out all the different prompts that are defined inside the MCP server and also get a particular prompt with some variables interpolated into it. So let's first implement list prompts. I will delete the comment and replace it with a result is await, self, session, list prompts, and then I will return result dot prompts. And that's pretty much it. And then get prompt. Now to be clear, when we get a individual prompt, we're going to be given some number of arguments. These arguments will eventually show up inside of our prompt function. So for example, inside a format document right here, we expect to receive a document ID. Inside of this args dictionary, the expectation is that there will be a document ID key. And that will be passed in to the appropriate function over here. And then we will get that value interpolated into the prompt itself. So inside the get prompt function, I will get a result from self session, get

**VI [00:00]:** Nhiệm vụ lớn cuối cùng của chúng ta là triển khai một số chức năng bên trong MCP client để liệt kê tất cả các prompt khác nhau được định nghĩa trong MCP server, đồng thời lấy một prompt cụ thể với một số biến được nội suy vào bên trong. Vậy trước tiên hãy triển khai `list_prompts`. Tôi sẽ xóa comment và thay bằng `result` bằng `await self.session.list_prompts`, rồi trả về `result.prompts`. Cơ bản là xong phần đó. Tiếp theo là `get_prompt`. Nói rõ hơn thì khi lấy một prompt riêng lẻ, chúng ta sẽ nhận một số đối số. Các đối số này cuối cùng sẽ xuất hiện bên trong hàm prompt của chúng ta. Chẳng hạn, trong phần định dạng tài liệu ngay đây, chúng ta kỳ vọng nhận một ID tài liệu. Trong dictionary `args` này, kỳ vọng sẽ có một key là ID tài liệu, và giá trị đó sẽ được truyền vào hàm tương ứng ở bên này. Sau đó, giá trị đó sẽ được nội suy vào chính prompt. Vì vậy, bên trong hàm `get_prompt`, tôi sẽ lấy kết quả từ `self.session`, gọi `get`

> **EN [01:03]:** prompt. I'm going to pass in the prompt name. That's the name of the prompt I want to retrieve. And then I'll pass in the arguments. And then I will return result dot messages. So those are the messages coming back. They form some kind of conversation that we want to feed directly into Claude. And that's it. That's all we have to do for our client. So now we can test this out inside of the CLI itself. I'll flip back over, run the project again. And now if I put in a slash right here, I'll see that I can access this format command. Now format is really just the name of the prompt that we're going to invoke. So if I select that and then hit space, I'll then be asked to select one of the different documents and you'll go with plan.md. I'll hit enter.

**VI [01:03]:** `prompt`. Tôi sẽ truyền vào tên prompt — tức tên của prompt tôi muốn lấy. Sau đó tôi truyền các đối số vào, rồi trả về `result.messages`. Đó là các tin nhắn trả về; chúng tạo thành một dạng hội thoại để chúng ta đưa trực tiếp vào Claude. Và thế là xong. Đó là tất cả những gì ta cần làm cho client. Giờ thì chúng ta có thể kiểm thử tính năng này ngay trong CLI. Tôi sẽ chuyển sang cửa sổ kia và chạy lại dự án. Bây giờ nếu tôi gõ dấu gạch chéo (`/`) ở đây, tôi sẽ thấy mình có thể truy cập lệnh `format` này. Thực chất `format` chính là tên của prompt mà chúng ta sắp gọi. Nếu tôi chọn lệnh đó rồi nhấn phím cách, hệ thống sẽ yêu cầu chọn một trong các tài liệu khác nhau, và ta sẽ chọn `plan.md`. Tôi nhấn Enter.

> **EN [01:48]:** And then we're taking that entire prompt, really just that single user message, and feeding it directly into Claude. So Claude now has the instructions to go and reformat a document into Markdown syntax. And it has also been given the ID of the document that we want to reformat. So the first thing it needs to do here is go and fetch that document's contents. And it will do so by using the Git document tool. And then finally, Claude is going to respond with the markdown version of this document. So here is the document with a bunch of markdown syntax inside of it. All right, since it looked like this work just fine, let's do a quick recap on prompts and make sure we understand what they are all about. We begin by writing out an evaluating a prompt that has some relevancy to our MCP server's purpose. In our case, we were making a document server. So having some functionality or something about rewriting a document in a different style, I think it kind of makes sense.

**VI [01:48]:** Và sau đó, chúng ta lấy toàn bộ prompt đó — thực chất chỉ là một tin nhắn user duy nhất — rồi đưa trực tiếp vào Claude. Lúc này Claude đã có hướng dẫn để định dạng lại một tài liệu sang cú pháp Markdown, đồng thời cũng được cung cấp ID của tài liệu mà ta muốn định dạng lại. Vì vậy, việc đầu tiên Claude cần làm ở đây là lấy nội dung của tài liệu đó bằng cách sử dụng tool Git document. Cuối cùng, Claude sẽ phản hồi lại bằng phiên bản Markdown của tài liệu này. Đây chính là tài liệu với đầy đủ cú pháp Markdown bên trong. Được rồi, vì mọi thứ có vẻ hoạt động trơn tru, hãy cùng tóm tắt nhanh về prompt để chắc chắn rằng bạn hiểu rõ bản chất của chúng. Chúng ta bắt đầu bằng việc viết và đánh giá một prompt có liên quan đến mục đích của MCP server. Trong trường hợp của chúng ta, ta đang xây dựng một document server, nên việc có chức năng viết lại tài liệu theo một phong cách khác nghe rất hợp lý.

> **EN [02:41]:** Once we have put our prompt together, we'll define a prompt inside the MCP server. And then our client can ask for that prompt at any point in time. When we ask for the prompt, we will put in some number of arguments that will be provided to this prompting function right here as keyword arguments. And then our function can make use of those keyword arguments inside the prompt itself.

**VI [02:41]:** Khi đã hoàn thiện prompt, chúng ta sẽ định nghĩa một prompt bên trong MCP server. Sau đó, client của chúng ta có thể yêu cầu prompt đó vào bất kỳ lúc nào. Khi yêu cầu prompt, chúng ta sẽ truyền vào một số lượng đối số nhất định, và chúng sẽ được cung cấp cho hàm tạo prompt ngay tại đây dưới dạng keyword arguments. Tiếp theo, hàm của chúng ta có thể tận dụng các keyword arguments đó ngay bên trong chính prompt.
