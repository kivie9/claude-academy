# 8.1 — Extended thinking
**Tiêu đề (VI):** Extended thinking
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://academy.claude.com/courses/building-with-the-claude-api/extended-thinking
- **Bản tiếng Anh nguyên gốc:** [`01-extended-thinking.en.md`](./01-extended-thinking.en.md)
---
> [!IMPORTANT]
> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**
> Updated setup/model snippet on Claude Academy:
> ```python
> def chat(
>     messages,
>     system=None,
>     temperature=1.0,
>     stop_sequences=[],
>     tools=None,
>     thinking=False,
>     thinking_budget=1024
> ):
>
> if thinking:
>     params["max_tokens"] = thinking_budget + 1000
>     params["thinking"] = {
>         "type": "enabled",
>         "budget_tokens": thinking_budget
>     }
> ```

**Bản dịch ghi chú cập nhật (VI):** Đoạn mã thiết lập/model được cập nhật trên Claude Academy:
```python
def chat(
    messages,
    system=None,
    temperature=1.0,
    stop_sequences=[],
    tools=None,
    thinking=False,
    thinking_budget=1024
):

if thinking:
    params["max_tokens"] = thinking_budget + 1000
    params["thinking"] = {
        "type": "enabled",
        "budget_tokens": thinking_budget
    }
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Important Note: Extended Thinking is not compatible with some other features, notable message pre-filling and temperature. See the full list of restrictions here: [https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility)

**VI:** Lưu ý quan trọng: Extended Thinking không tương thích với một số tính năng khác, đáng chú ý là message pre-filling (điền trước tin nhắn) và temperature. Xem danh sách đầy đủ các giới hạn tại đây: [https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility](https://docs.anthropic.com/en/docs/build-with-claude/extended-thinking#feature-compatibility)

> **EN:**
> Extended thinking is Claude's advanced reasoning feature that gives the model time to work through complex problems before generating a final response. Think of it as Claude's "scratch paper" - you can see the reasoning process that leads to the answer, which helps with transparency and often results in better quality responses.

**VI:** Extended thinking (suy luận mở rộng) là tính năng suy luận nâng cao của Claude, cho phép model có thời gian xử lý các bài toán phức tạp trước khi tạo câu trả lời cuối cùng. Hãy hình dung nó như "giấy nháp" của Claude — bạn có thể quan sát quá trình suy luận dẫn đến câu trả lời, giúp tăng tính minh bạch và thường mang lại chất lượng phản hồi tốt hơn.

## How Extended Thinking Works
## Cách thức hoạt động của Extended Thinking

> **EN:**
> When extended thinking is enabled, Claude's response changes from a simple text block to a structured response containing two parts:

**VI:** Khi bật extended thinking, phản hồi của Claude sẽ chuyển từ một text block đơn giản sang một phản hồi có cấu trúc gồm hai phần:

> **EN:**
> With thinking enabled, you get both the reasoning process and the final answer:

**VI:** Khi bật thinking, bạn sẽ nhận được cả quá trình suy luận lẫn câu trả lời cuối cùng:

> **EN:**
> The key benefits include:

**VI:** Các lợi ích chính bao gồm:

> **EN:**
> - Better reasoning capabilities for complex tasks

**VI:** - Khả năng suy luận tốt hơn cho các tác vụ phức tạp

> **EN:**
> - Increased accuracy on difficult problems

**VI:** - Độ chính xác cao hơn đối với các bài toán khó

> **EN:**
> - Transparency into Claude's thought process

**VI:** - Minh bạch hóa quá trình suy nghĩ của Claude

> **EN:**
> However, there are important trade-offs:

**VI:** Tuy nhiên, cũng có những đánh đổi quan trọng:

> **EN:**
> - Higher costs (you pay for thinking tokens)

**VI:** - Chi phí cao hơn (bạn phải trả phí cho các thinking token)

> **EN:**
> - Increased latency (thinking takes time)

**VI:** - Độ trễ tăng lên (quá trình suy luận tốn thời gian)

> **EN:**
> - More complex response handling in your code

**VI:** - Việc xử lý phản hồi trong mã nguồn của bạn trở nên phức tạp hơn

## When to Use Extended Thinking
## Khi nào nên dùng Extended Thinking

> **EN:**
> The decision is straightforward: use your prompt evaluations. Run your prompts without thinking first, and if the accuracy isn't meeting your requirements after you've already optimized your prompt, then consider enabling extended thinking. It's a tool for when standard prompting isn't quite getting you there.

**VI:** Quyết định này rất đơn giản: hãy dựa vào các bài đánh giá prompt (prompt eval). Trước tiên, hãy chạy prompt của bạn khi chưa bật thinking; nếu độ chính xác vẫn chưa đạt yêu cầu sau khi bạn đã tối ưu prompt, lúc đó hãy cân nhắc bật extended thinking. Đây là công cụ dành cho những trường hợp kỹ thuật prompting thông thường chưa đủ đáp ứng.

## Response Structure and Security
## Cấu trúc phản hồi và Bảo mật

> **EN:**
> Extended thinking responses include a special signature system for security:

**VI:** Phản hồi của extended thinking đi kèm một hệ thống chữ ký (signature) đặc biệt để đảm bảo bảo mật:

> **EN:**
> The signature is a cryptographic token that ensures you haven't modified the thinking text. This prevents developers from tampering with Claude's reasoning process, which could potentially lead the model in unsafe directions.

**VI:** Signature là một mã thông báo mật mã (cryptographic token) giúp đảm bảo bạn không hề chỉnh sửa phần văn bản suy luận. Cơ chế này ngăn lập trình viên can thiệp vào quá trình suy luận của Claude, vốn có thể dẫn dắt model đi theo những hướng không an toàn.

## Redacted Thinking
## Redacted Thinking (Suy luận bị ẩn)

> **EN:**
> Sometimes you'll receive a redacted thinking block instead of readable reasoning text:

**VI:** Đôi khi bạn sẽ nhận được một redacted thinking block (khối suy luận bị ẩn) thay vì văn bản suy luận có thể đọc được:

> **EN:**
> This happens when Claude's thinking process gets flagged by internal safety systems. The redacted content contains the actual thinking in encrypted form, allowing you to pass the complete message back to Claude in future conversations without losing context.

**VI:** Điều này xảy ra khi quá trình suy luận của Claude bị hệ thống an toàn nội bộ gắn cờ. Phần nội dung bị ẩn chứa quá trình suy luận thực tế ở dạng đã mã hóa, cho phép bạn truyền lại toàn bộ tin nhắn cho Claude trong các lượt hội thoại tiếp theo mà không làm mất ngữ cảnh.

## Implementation
## Triển khai

> **EN:**
> To enable extended thinking in your code, you need to add two parameters to your chat function:

**VI:** Để bật extended thinking trong mã nguồn, bạn cần thêm hai tham số vào hàm chat của mình:

```
def chat(
messages,
system=None,
temperature=1.0,
stop_sequences=[],
tools=None,
thinking=False,
thinking_budget=1024
):
```

> **EN:**
> The thinking budget sets the maximum tokens Claude can use for reasoning. The minimum value is 1024 tokens, and your `max_tokens` parameter must be greater than your thinking budget.

**VI:** Thinking budget (ngân sách suy luận) quy định số lượng token tối đa mà Claude có thể sử dụng để suy luận. Giá trị tối thiểu là 1024 token, và tham số `max_tokens` của bạn phải lớn hơn thinking budget.

> **EN:**
> Add the thinking configuration to your API parameters:

**VI:** Thêm cấu hình thinking vào các tham số API của bạn:

```
if thinking:
params["thinking"] = {
"type": "enabled",
"budget": thinking_budget
}
```

> **EN:**
> Then call it with thinking enabled:

**VI:** Sau đó gọi hàm với chế độ thinking được bật:

```
chat(messages, thinking=True)
```

## Testing Redacted Responses
## Kiểm thử phản hồi bị ẩn (Redacted Responses)

> **EN:**
> For testing purposes, you can force Claude to return a redacted thinking block by sending a special trigger string. This helps ensure your application handles redacted responses gracefully without crashing.

**VI:** Để phục vụ mục đích kiểm thử, bạn có thể ép Claude trả về một redacted thinking block bằng cách gửi một chuỗi kích hoạt đặc biệt. Điều này giúp đảm bảo ứng dụng của bạn xử lý mượt mà các phản hồi bị ẩn mà không bị lỗi hay sập.

> **EN:**
> Extended thinking is a powerful feature when you need Claude to tackle complex reasoning tasks, but use it judiciously given the cost and latency implications. Start with standard prompting, optimize thoroughly, then add thinking when you need that extra reasoning capability.

**VI:** Extended thinking là một tính năng mạnh mẽ khi bạn cần Claude giải quyết các tác vụ suy luận phức tạp, nhưng hãy sử dụng cân nhắc do những tác động về chi phí và độ trễ. Hãy bắt đầu với prompting thông thường, tối ưu thật kỹ, sau đó mới bổ sung thinking khi bạn thực sự cần thêm khả năng suy luận.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_thinking_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773) *(tải từ trang bài học)*

**VI:** - [001_thinking_complete.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773) *(tải từ trang bài học)*

> **EN:**
> - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773) *(tải từ trang bài học)*

**VI:** - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287773) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's examine one of Claude's more advanced features known as extended thinking. Extended thinking gives Claude time to reason about the user's query before generating a final response. In many chat UIs, this will be displayed as a separate thinking process, which the user can optionally look at to get better idea of how Claude is approaching their problem. Now in general, enabling extended thinking will allow Claude to tackle more complex tasks with greater accuracy, but there are some big trade-offs here. You are charged for tokens generated by Claude during the thinking phase, and the phase itself takes some amount of time to complete. So with increased intelligence comes increased cost, and there's increased latency as well. Now a common issue around extended thinking is deciding when to enable it. And the answer to this is really simple.

**VI [00:00]:** Hãy cùng tìm hiểu một trong những tính năng nâng cao của Claude được gọi là extended thinking. Extended thinking cho Claude thời gian để suy luận về truy vấn của người dùng trước khi tạo phản hồi cuối cùng. Trong nhiều giao diện chat, phần này sẽ được hiển thị như một quá trình suy nghĩ riêng biệt để người dùng có thể tùy chọn xem qua, từ đó hiểu rõ hơn cách Claude tiếp cận vấn đề. Nhìn chung, việc bật extended thinking giúp Claude xử lý các tác vụ phức tạp hơn với độ chính xác cao hơn, nhưng đi kèm với đó là những đánh đổi đáng kể. Bạn sẽ bị tính phí cho các token mà Claude tạo ra trong giai đoạn suy luận, và bản thân giai đoạn này cũng mất một khoảng thời gian nhất định để hoàn thành. Vì vậy, khả năng suy luận thông minh hơn đồng nghĩa với chi phí cao hơn và độ trễ cũng tăng lên. Một câu hỏi thường gặp xoay quanh extended thinking là khi nào nên bật nó. Và câu trả lời thực ra rất đơn giản.

> **EN [00:47]:** You're going to rely on your prompt eVals. So you're going to write out a prompt. You're going to run an eVal on it. And if the accuracy is not where you want it to be, and you've already spent some good amount of effort on improving your prompt in the first place, that is when you would want to consider enabling extended thinking. The use of extended thinking is fairly straightforward. Remember, when we normally use Claude, we send over a user message that might contain a text block. And then we're going to get back an assistant message that contains a text block as well. When we start to enable extended thinking, the response we get back is going to contain a new block type that we have not seen before called a thinking block. Inside of this thinking block is going to be the text that was generated while Claude was thinking. There's something really interesting around this thinking block that I want to show you right away, because you're going to see it really quickly as soon as you start writing out some code and making requests with extended thinking turned on. On the right-hand side, I've got an example of an assistant message that includes a thinking block and a text block. Inside the thinking block, you'll notice that there is something called a signature. The signature is a cryptographic token, and here's what it

**VI [00:47]:** Bạn sẽ dựa vào các bài prompt eval của mình. Tức là bạn viết một prompt, rồi chạy eval cho nó. Và nếu độ chính xác vẫn chưa đạt mức bạn mong muốn, dù trước đó bạn đã đầu tư khá nhiều công sức để cải thiện prompt rồi, thì đó chính là lúc bạn nên cân nhắc bật extended thinking. Cách sử dụng extended thinking khá trực quan. Hãy nhớ rằng, khi dùng Claude theo cách thông thường, chúng ta gửi đi một tin nhắn người dùng có thể chứa một text block, và nhận lại một tin nhắn trợ lý cũng chứa một text block. Khi bắt đầu bật extended thinking, phản hồi nhận về sẽ chứa một loại block mới mà chúng ta chưa từng thấy trước đây, gọi là thinking block. Bên trong thinking block này sẽ là phần văn bản được tạo ra trong lúc Claude đang suy nghĩ. Có một điểm rất thú vị xoay quanh thinking block mà tôi muốn chỉ cho bạn ngay, vì bạn sẽ bắt gặp nó rất nhanh ngay khi bắt đầu viết code và gửi request có bật extended thinking. Ở phía bên phải, tôi có một ví dụ về tin nhắn trợ lý bao gồm cả một thinking block và một text block. Bên trong thinking block, bạn sẽ thấy có một trường gọi là signature. Signature là một mã thông báo mật mã, và đây là tác dụng của nó:

> **EN [01:50]:** does. If you want to take this message and send it back to Claude as a piece of the conversation in the future, Claude wants to make sure that you did not modify the text in the thinking block in any way. The signature is used to make sure that you did not change the text. Claude doesn't want you changing that text at all because it is relied upon very heavily during response generation. And if developers were allowed to modify that text, they could possibly steer Claude in an unsafe direction. There's one other aspect of thinking related to this idea. In some cases, you might get back a thinking block that has a field of redacted content without any thinking text at all. This occurs whenever Claude generates some thinking text that gets flagged by some internal safety system.

**VI [01:50]:** Nếu bạn muốn lấy tin nhắn này và gửi lại cho Claude như một phần của cuộc hội thoại sau này, Claude cần đảm bảo rằng bạn không hề chỉnh sửa phần văn bản trong thinking block dưới bất kỳ hình thức nào. Signature được dùng để xác minh rằng bạn đã không thay đổi đoạn văn bản đó. Claude tuyệt đối không muốn bạn sửa nội dung này vì nó đóng vai trò rất quan trọng trong quá trình tạo phản hồi. Và nếu lập trình viên được phép chỉnh sửa văn bản đó, họ có thể vô tình hoặc cố ý dẫn dắt Claude theo hướng không an toàn. Còn một khía cạnh khác của thinking cũng liên quan đến ý tưởng này. Trong một số trường hợp, bạn có thể nhận được một thinking block có trường redacted content (nội dung bị ẩn) mà không có bất kỳ văn bản suy nghĩ nào cả. Điều này xảy ra bất cứ khi nào nội dung suy nghĩ do Claude tạo ra bị một hệ thống an toàn nội bộ gắn cờ.

> **EN [02:32]:** The redacted content is the actual thinking text, but in a fully encrypted form. It is provided to you so you can give this full message back to Claude in the future as part of a conversation without Claude losing any context on his previous thinking. To really understand extended thinking, we need to write out a little bit of code. So let's go back over to our Jupyter notebooks. I've made a new notebook called 001 thinking. Once again, it has a lot of the similar code that we've been working on throughout the course, but I've added one or two very special things. So I would encourage you to make sure you download this notebook. It is attached to this lecture. In order to enable thinking, we need to find our chat function. We're going to provide some additional arguments to the chat function that will eventually be added into this params object. So I'm going to add in thinking. with a default value of false, and then a thinking underscore budget of 1024. The thinking budget is the number of tokens that we want to allow Claude to use in generating a thinking portion of the response. The minimum value here is 1024, so we cannot have a thinking budget less than

**VI [02:32]:** Phần redacted content thực chất chính là văn bản suy nghĩ đó, nhưng ở dạng đã được mã hóa hoàn toàn. Nó được cung cấp cho bạn để bạn có thể gửi lại trọn vẹn tin nhắn này cho Claude trong tương lai như một phần của cuộc hội thoại mà Claude không bị mất ngữ cảnh về quá trình suy nghĩ trước đó của mình. Để thực sự hiểu rõ extended thinking, chúng ta cần viết một ít code. Hãy quay lại với Jupyter notebook của chúng ta nhé. Tôi đã tạo một notebook mới tên là 001 thinking. Một lần nữa, nó chứa khá nhiều đoạn code tương tự những gì chúng ta đã làm từ đầu khóa học, nhưng tôi đã thêm vào một vài điểm rất đặc biệt. Vì vậy tôi khuyến khích bạn nhớ tải notebook này về; nó được đính kèm ngay trong bài giảng này. Để bật thinking, chúng ta cần tìm đến hàm chat của mình. Chúng ta sẽ truyền thêm một số đối số cho hàm chat để sau đó đưa vào đối tượng params này. Tôi sẽ thêm `thinking` với giá trị mặc định là `False`, và `thinking_budget` là `1024`. Thinking budget là số lượng token tối đa mà chúng ta cho phép Claude sử dụng để tạo phần suy nghĩ trong phản hồi. Giá trị tối thiểu ở đây là 1024, nên chúng ta không thể đặt thinking budget nhỏ hơn

> **EN [03:34]:** 1024. It's entirely possible that Claude will not spend 1024 tokens on thinking, but again, this is the minimum that we can specify as the budget. There's one other very important fact you need to understand around the thinking budget. And that is, that max tokens must be greater than your thinking budget. So for example, if we have a thinking budget of 1024, max tokens must be at least 1025. And that's only going to leave one token remaining to actually apply to generating some text. So usually you're going to want to have a max tokens value that is generally significantly larger than your thinking budget. So in my case, I'm going to increase my max tokens here to 4,000. And now I've got a pretty big buffer. This means that I can generate a response that has 1,000 tokens allocated to thinking, and then a remaining 3,000 tokens can be allocated to actually generating some text. Once we have added in these two keyword arguments, we're then going to add in some additional parameters to the params dictionary. So scroll down a little bit and down here. I'll say if thinking is enabled, then I want to add in a new key

**VI [03:34]:** 1024. Hoàn toàn có thể Claude sẽ không dùng hết 1024 token cho quá trình suy luận, nhưng một lần nữa, đây là mức tối thiểu chúng ta có thể chỉ định cho budget. Có một điều rất quan trọng khác bạn cần nắm rõ về thinking budget. Đó là max tokens phải lớn hơn thinking budget của bạn. Chẳng hạn, nếu thinking budget là 1024, thì max tokens phải tối thiểu là 1025. Và như vậy sẽ chỉ còn lại đúng một token để thực sự tạo văn bản. Vì vậy, thông thường bạn sẽ muốn đặt giá trị max tokens lớn hơn đáng kể so với thinking budget. Trong trường hợp của tôi, tôi sẽ tăng max tokens ở đây lên 4.000. Giờ thì tôi đã có một khoảng dự phòng khá rộng rãi. Điều này có nghĩa là tôi có thể tạo một phản hồi phân bổ 1.000 token cho việc suy luận, và 3.000 token còn lại sẽ được dùng để tạo nội dung văn bản thực tế. Sau khi thêm hai keyword argument này, chúng ta sẽ bổ sung thêm một số tham số vào dictionary params. Hãy cuộn xuống một chút đến đoạn này. Tôi sẽ kiểm tra nếu thinking được bật, tôi muốn thêm một key mới

> **EN [04:38]:** to my params dictionary, specifically thinking. This is going to be a nested dictionary with a type of enabled and a budget tokens of whatever we passed in as the thinking budget, like so. And that's it. So I'm going to run the cell, I'll then scroll down to the bottom so we can test this out. I'm going to ask Claude to write out a one paragraph guide to recursion. I'll then make sure that I update my chat function call right here to enable thinking by passing in thinking true. I'll then run this and let's see how we do. And here's our response. So in the response, I get two separate blocks. First, I have my thinking block, and then a little bit lower down right there is the start of my text block. Inside the thinking block, I do in fact have a signature. And along with it, I've got my thinking text. Remember, the goal of the signature is to make sure that we don't tap or tamper with the thinking text in any way. And of course, our text block right here contains the actual guide that we ask Claude to write. Now the last thing I want to show you is something that you might use when you

**VI [04:38]:** vào dictionary params, cụ thể là thinking. Giá trị của nó sẽ là một nested dictionary (dictionary lồng nhau) với type là enabled và budget tokens là giá trị chúng ta đã truyền vào cho thinking budget, như thế này. Vậy là xong. Bây giờ tôi sẽ chạy cell này, sau đó cuộn xuống dưới cùng để chúng ta thử nghiệm. Tôi sẽ yêu cầu Claude viết một đoạn hướng dẫn dài một đoạn văn về đệ quy. Tiếp theo, tôi nhớ cập nhật lời gọi hàm chat ngay tại đây để bật thinking bằng cách truyền vào thinking là true. Giờ tôi sẽ chạy và xem kết quả thế nào. Và đây là phản hồi của chúng ta. Trong phản hồi này, tôi nhận được hai block riêng biệt. Đầu tiên là thinking block, và ngay bên dưới một chút là phần bắt đầu của text block. Bên trong thinking block thực sự có một signature. Và đi kèm với đó là nội dung thinking text. Hãy nhớ rằng mục đích của signature là đảm bảo chúng ta không can thiệp hay chỉnh sửa thinking text dưới bất kỳ hình thức nào. Và tất nhiên, text block ngay đây chứa phần hướng dẫn thực tế mà chúng ta đã yêu cầu Claude viết. Điều cuối cùng tôi muốn giới thiệu cho bạn là một thứ bạn có thể dùng khi

> **EN [05:40]:** are initially building and testing out your application. As a reminder, there might be some scenarios where Claude sends back a redacted thinking block. As you are building out your application, you might want to make sure that your code works correctly whenever a redacted thinking block is sent to you. So we can actually force Claude to send us back a redacted thinking block. All we have to do is send in a message that includes a very, very specially formatted string. So if you scroll up to the very top of the second cell inside of here, you'll notice I put in thinking test string. And then it has a value of Anthropic, magic string triggered redacted thinking, and then a bunch of special numbers and letters after it. If you send exactly this string into Claude, you are guaranteed to get back a redacted thinking block. Again, we would just do this for testing purposes to make sure that we can handle that kind of response. So let me just show you this to you really quickly. I'm going to go back down to the bottom cell. I'm going to add in a user message that contains just that thinking test string. I'll then send this in. And now we should be getting back a response that's going to have a redacted

**VI [05:40]:** bắt đầu xây dựng và kiểm thử ứng dụng của mình. Xin nhắc lại rằng có một số tình huống Claude sẽ trả về một redacted thinking block (khối suy luận đã được ẩn nội dung). Trong quá trình phát triển ứng dụng, bạn sẽ muốn đảm bảo code của mình hoạt động chính xác bất cứ khi nào nhận được một redacted thinking block. Thực tế là chúng ta có thể buộc Claude trả về một redacted thinking block. Việc cần làm chỉ là gửi một tin nhắn có chứa một chuỗi ký tự được định dạng rất đặc biệt. Nếu cuộn lên đầu cell thứ hai ở đây, bạn sẽ thấy tôi đã đặt sẵn thinking test string. Nó có giá trị gồm Anthropic, magic string triggered redacted thinking, theo sau là một loạt chữ số và ký tự đặc biệt. Nếu gửi chính xác chuỗi này cho Claude, bạn chắc chắn sẽ nhận lại được một redacted thinking block. Một lần nữa, chúng ta chỉ làm điều này cho mục đích kiểm thử nhằm đảm bảo có thể xử lý được dạng phản hồi đó. Hãy để tôi minh họa nhanh cho bạn thấy. Tôi sẽ quay xuống cell dưới cùng, thêm một user message chỉ chứa đúng thinking test string đó rồi gửi đi. Và bây giờ chúng ta sẽ nhận lại một phản hồi có chứa một redacted

> **EN [06:43]:** thinking block inside of it. There we go. So I've got my redacted thinking block and it has nothing but a data and a type of redacted thinking. So now, like I said, we could just use this to make sure that our application doesn't crash when receiving this kind of unexpected thinking block in response.

**VI [06:43]:** thinking block bên trong. Đấy, xong rồi. Tôi đã nhận được redacted thinking block, và bên trong nó không có gì ngoài data cùng với type là redacted thinking. Giờ thì, như tôi đã nói, chúng ta có thể dùng cách này để đảm bảo ứng dụng không bị crash khi nhận được loại thinking block bất ngờ như vậy trong phản hồi.
