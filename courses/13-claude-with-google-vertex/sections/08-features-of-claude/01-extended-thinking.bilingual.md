# 8.1 — Extended thinking
**Tiêu đề (VI):** Extended thinking
- **Khóa học:** Claude on Google Cloud · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai/extended-thinking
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
>     params["max_tokens"] = thinking_budget + 3000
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
    params["max_tokens"] = thinking_budget + 3000
    params["thinking"] = {
        "type": "enabled",
        "budget_tokens": thinking_budget
    }
```

## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Extended thinking is Claude's advanced reasoning feature that gives the model time to think through complex problems before generating a response. When enabled, Claude produces a visible thinking process that users can examine to understand how the model approached their query.

**VI:** Extended thinking là tính năng suy luận nâng cao của Claude, cho phép model có thời gian suy nghĩ thấu đáo qua các bài toán phức tạp trước khi tạo câu trả lời. Khi được bật, Claude sẽ tạo ra một quá trình suy nghĩ hiển thị rõ ràng để người dùng có thể xem xét và hiểu cách model tiếp cận truy vấn của họ.

> **EN:**
> This feature significantly improves Claude's ability to handle complex tasks with greater accuracy, but it comes with important trade-offs. You'll be charged for all tokens generated during the thinking phase, and the additional processing time increases response latency. The key is knowing when the improved intelligence justifies the extra cost and wait time.

**VI:** Tính năng này cải thiện đáng kể khả năng xử lý các tác vụ phức tạp với độ chính xác cao hơn của Claude, nhưng cũng đi kèm những đánh đổi quan trọng. Bạn sẽ bị tính phí cho toàn bộ token được tạo ra trong giai đoạn suy nghĩ, đồng thời thời gian xử lý bổ sung cũng làm tăng độ trễ phản hồi. Điều mấu chốt là biết khi nào mức độ thông minh được cải thiện xứng đáng với chi phí và thời gian chờ tăng thêm.

## When to Use Extended Thinking
## Khi nào nên dùng Extended Thinking

> **EN:**
> The decision to enable extended thinking should be driven by your prompt evaluations. Here's the recommended approach:

**VI:** Quyết định bật extended thinking nên dựa trên kết quả eval prompt của bạn. Dưới đây là cách tiếp cận được khuyến nghị:

> **EN:**
> - Write and test your prompt without extended thinking first

**VI:** - Viết và kiểm thử prompt của bạn trước khi bật extended thinking

> **EN:**
> - Run evaluations to measure accuracy

**VI:** - Chạy eval để đo lường độ chính xác

> **EN:**
> - If results aren't meeting your standards after prompt optimization efforts

**VI:** - Nếu kết quả vẫn chưa đạt tiêu chuẩn của bạn sau khi đã nỗ lực tối ưu hóa prompt

> **EN:**
> - Then consider enabling extended thinking as a solution

**VI:** - Lúc đó mới cân nhắc bật extended thinking như một giải pháp

## How Extended Thinking Changes Responses
## Extended Thinking thay đổi phản hồi như thế nào

> **EN:**
> Without extended thinking, Claude's response flow is straightforward - you send a user message with a text block and receive an assistant message with a text block in return.

**VI:** Khi không bật extended thinking, luồng phản hồi của Claude rất đơn giản — bạn gửi một tin nhắn người dùng (user message) chứa khối văn bản và nhận lại một tin nhắn trợ lý (assistant message) chứa khối văn bản.

> **EN:**
> With extended thinking enabled, the response structure changes significantly. You'll receive an assistant message containing two distinct blocks:

**VI:** Khi bật extended thinking, cấu trúc phản hồi thay đổi đáng kể. Bạn sẽ nhận được một tin nhắn trợ lý chứa hai khối riêng biệt:

> **EN:**
> - A `thinking` block containing Claude's reasoning process

**VI:** - Một khối `thinking` chứa quá trình suy luận của Claude

> **EN:**
> - A `text` block with the final response

**VI:** - Một khối `text` chứa câu trả lời cuối cùng

## The Signature System
## Hệ thống chữ ký (Signature)

> **EN:**
> Each thinking block includes a cryptographic signature that serves an important security purpose. This signature ensures that the thinking text hasn't been modified when you include the message in future conversation turns.

**VI:** Mỗi khối `thinking` đều đi kèm một chữ ký mã hóa (cryptographic signature) phục vụ mục đích bảo mật quan trọng. Chữ ký này đảm bảo nội dung suy nghĩ không bị chỉnh sửa khi bạn đưa tin nhắn đó vào các lượt hội thoại tiếp theo.

> **EN:**
> Claude relies heavily on the thinking content for response generation, so preventing tampering is crucial for maintaining safe and consistent behavior. If you modify the thinking text, the signature validation will fail.

**VI:** Claude phụ thuộc rất nhiều vào nội dung suy nghĩ để tạo câu trả lời, vì vậy việc ngăn chặn chỉnh sửa trái phép là yếu tố then chốt để duy trì hành vi an toàn và nhất quán. Nếu bạn sửa đổi nội dung suy nghĩ, quá trình xác thực chữ ký sẽ thất bại.

## Redacted Thinking
## Redacted Thinking (Suy luận bị ẩn)

> **EN:**
> Sometimes Claude's thinking process gets flagged by internal safety systems. When this happens, you'll receive a redacted thinking block instead of the raw thinking text.

**VI:** Đôi khi quá trình suy nghĩ của Claude bị các hệ thống an toàn nội bộ gắn cờ. Khi điều này xảy ra, bạn sẽ nhận được một khối suy nghĩ bị ẩn (redacted thinking block) thay cho văn bản suy nghĩ gốc.

> **EN:**
> The redacted content contains the actual thinking text in encrypted form. While you can't read it, you can still include this block in future conversation turns so Claude doesn't lose context from its previous reasoning.

**VI:** Nội dung bị ẩn thực chất vẫn chứa văn bản suy nghĩ thật nhưng ở dạng đã mã hóa. Dù bạn không thể đọc được, bạn vẫn có thể đưa khối này vào các lượt hội thoại tiếp theo để Claude không bị mất ngữ cảnh từ quá trình suy luận trước đó.

## Implementation
## Triển khai

> **EN:**
> To enable extended thinking in your code, you'll need to modify your chat function with two new parameters:

**VI:** Để bật extended thinking trong code, bạn cần cập nhật hàm `chat` với hai tham số mới:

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
> The thinking budget represents the maximum tokens Claude can use for reasoning. The minimum allowed value is 1024 tokens. Importantly, your `max_tokens` parameter must exceed your thinking budget - if you set a thinking budget of 1024, `max_tokens` must be at least 1025.

**VI:** Ngân sách suy nghĩ (`thinking_budget`) đại diện cho số token tối đa mà Claude có thể dùng để suy luận. Giá trị tối thiểu được phép là 1024 token. Quan trọng là tham số `max_tokens` của bạn phải lớn hơn `thinking_budget` — nếu bạn đặt `thinking_budget` là 1024, thì `max_tokens` phải ít nhất là 1025.

> **EN:**
> In practice, you'll want a much larger buffer. For example, with a thinking budget of 1024 and `max_tokens` of 4000, Claude can use up to 1024 tokens for thinking and up to 2976 tokens for the actual response.

**VI:** Trong thực tế, bạn sẽ muốn một khoảng dự phòng lớn hơn nhiều. Ví dụ, với `thinking_budget` là 1024 và `max_tokens` là 4000, Claude có thể dùng tối đa 1024 token để suy nghĩ và tối đa 2976 token cho câu trả lời thực tế.

> **EN:**
> Add the thinking configuration to your API parameters when the feature is enabled:

**VI:** Thêm cấu hình `thinking` vào các tham số API của bạn khi tính năng này được bật:

```
if thinking:
    params["thinking"] = {
        "type": "enabled",
        "budget": thinking_budget
    }
```

## Testing Redacted Responses
## Kiểm thử phản hồi bị ẩn (Redacted Responses)

> **EN:**
> During development, you may want to test how your application handles redacted thinking blocks. You can force Claude to return a redacted response by including this special trigger string in your message:

**VI:** Trong quá trình phát triển, bạn có thể muốn kiểm thử cách ứng dụng xử lý các khối suy nghĩ bị ẩn (redacted thinking block). Bạn có thể buộc Claude trả về phản hồi bị ẩn bằng cách đưa chuỗi kích hoạt đặc biệt này vào tin nhắn của mình:

```
TRIGGER_REDACTED_THINKING_46C9A13E193C177646C7398A98432ECCCE4C1253D5E2D82641AC0E52CC2876CB
```

> **EN:**
> This ensures your error handling works correctly when encountering redacted content in production.

**VI:** Điều này đảm bảo phần xử lý lỗi của bạn hoạt động chính xác khi gặp nội dung bị ẩn trong môi trường production.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_thinking_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289197) *(tải từ trang bài học)*

**VI:** - [001_thinking_complete.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289197) *(tải từ trang bài học)*

> **EN:**
> - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289197) *(tải từ trang bài học)*

**VI:** - [001_thinking.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289197) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Let's examine one of Claude's more advanced features known as extended thinking. Extended thinking gives Claude time to reason about the user's query before generating a final response. In many chat UIs, this will be displayed as a separate thinking process, which the user can optionally look at to get better idea of how Claude is approaching their problem. Now in general, enabling extended thinking will allow Claude to tackle more complex tasks with greater accuracy, but there are some big trade-offs here. You are charged for tokens generated by Claude during the thinking phase, and the phase itself takes some amount of time to complete. So with increased intelligence comes increased cost, and there's increased latency as well. Now a common issue around extended thinking is deciding when to enable it. And the answer to this is really simple.

**VI [00:00]:** Hãy cùng tìm hiểu một trong những tính năng nâng cao của Claude được gọi là extended thinking. Extended thinking cho Claude thời gian để suy luận về truy vấn của người dùng trước khi tạo phản hồi cuối cùng. Trong nhiều giao diện chat, phần này sẽ được hiển thị như một quá trình suy nghĩ riêng biệt để người dùng có thể tùy chọn xem qua, từ đó hiểu rõ hơn cách Claude tiếp cận vấn đề. Nhìn chung, việc bật extended thinking giúp Claude xử lý các tác vụ phức tạp hơn với độ chính xác cao hơn, nhưng đi kèm với đó là những đánh đổi đáng kể. Bạn sẽ bị tính phí cho các token mà Claude tạo ra trong giai đoạn suy luận, và bản thân giai đoạn này cũng mất một khoảng thời gian nhất định để hoàn thành. Vì vậy, khả năng suy luận thông minh hơn đồng nghĩa với chi phí cao hơn và độ trễ cũng tăng lên. Một câu hỏi thường gặp xoay quanh extended thinking là khi nào nên bật nó. Và câu trả lời thực ra rất đơn giản.

> **EN [00:47]:** You're going to rely on your prompt eVals. So you're going to write out a prompt. You're going to run an eVal on it. And if the accuracy is not where you want it to be, and you've already spent some good amount of effort on improving your prompt in the first place, that is when you would want to consider enabling extended thinking. The use of extended thinking is fairly straightforward. Remember, when we normally use Claude, we send over a user message that might contain a text block. And then we're going to get back an assistant message that contains a text block as well. When we start to enable extended thinking, the response we get back is going to contain a new block type that we have not seen before called a thinking block. Inside of this thinking block is going to be the text that was generated while Claude was thinking. There's something really interesting around this thinking block that I want to show you right away, because you're going to see it really quickly as soon as you start writing out some code and making requests with extended thinking turned on. On the right-hand side, I've got an example of an assistant message that includes a thinking block and a text block. Inside the thinking block, you'll notice that there is something called a signature. The signature is a cryptographic token, and here's what it

**VI [00:47]:** Bạn sẽ dựa vào các bài prompt eval của mình. Tức là bạn viết một prompt, rồi chạy eval cho nó. Và nếu độ chính xác vẫn chưa đạt mức bạn mong muốn, dù trước đó bạn đã đầu tư khá nhiều công sức để cải thiện prompt rồi, thì đó chính là lúc bạn nên cân nhắc bật extended thinking. Cách sử dụng extended thinking khá trực quan. Hãy nhớ rằng, khi dùng Claude theo cách thông thường, chúng ta gửi đi một tin nhắn người dùng có thể chứa một text block, và nhận lại một tin nhắn trợ lý cũng chứa một text block. Khi bắt đầu bật extended thinking, phản hồi nhận về sẽ chứa một loại block mới mà chúng ta chưa từng thấy trước đây, gọi là thinking block. Bên trong thinking block này sẽ là phần văn bản được tạo ra trong lúc Claude đang suy nghĩ. Có một điểm rất thú vị xoay quanh thinking block mà tôi muốn chỉ cho bạn ngay, vì bạn sẽ bắt gặp nó rất nhanh ngay khi bắt đầu viết code và gửi request có bật extended thinking. Ở phía bên phải, tôi có một ví dụ về tin nhắn trợ lý bao gồm cả một thinking block và một text block. Bên trong thinking block, bạn sẽ thấy có một trường gọi là signature. Signature là một mã thông báo mật mã, và đây là tác dụng của nó:

> **EN [01:50]:** does. If you want to take this message and send it back to Claude as a piece of the conversation in the future, Claude wants to make sure that you did not modify the text in the thinking block in any way. The signature is used to make sure that you did not change the text. Claude doesn't want you changing that text at all because it is relied upon very heavily during response generation. And if developers were allowed to modify that text, they could possibly steer Claude in an unsafe direction. There's one other aspect of thinking related to this idea. In some cases, you might get back a thinking block that has a field of redacted content without any thinking text at all. This occurs whenever Claude generates some thinking text that gets flagged by some internal safety system.

**VI [01:50]:** Nếu bạn muốn lấy tin nhắn này và gửi lại cho Claude như một phần của cuộc hội thoại sau này, Claude cần đảm bảo rằng bạn không hề chỉnh sửa phần văn bản trong thinking block dưới bất kỳ hình thức nào. Signature được dùng để xác minh rằng bạn đã không thay đổi đoạn văn bản đó. Claude tuyệt đối không muốn bạn sửa nội dung này vì nó đóng vai trò rất quan trọng trong quá trình tạo phản hồi. Và nếu lập trình viên được phép chỉnh sửa văn bản đó, họ có thể vô tình hoặc cố ý dẫn dắt Claude theo hướng không an toàn. Còn một khía cạnh khác của thinking cũng liên quan đến ý tưởng này. Trong một số trường hợp, bạn có thể nhận được một thinking block có trường redacted content (nội dung bị ẩn) mà không có bất kỳ văn bản suy nghĩ nào cả. Điều này xảy ra bất cứ khi nào nội dung suy nghĩ do Claude tạo ra bị một hệ thống an toàn nội bộ gắn cờ.

> **EN [02:32]:** The redacted content is the actual thinking text, but in a fully encrypted form. It is provided to you so you can give this full message back to Claude in the future as part of a conversation without Claude losing any context on his previous thinking. To really understand extended thinking, we need to write out a little bit of code. So let's go back over to our Jupyter notebooks. I've made a new notebook called 001 thinking. Once again, it has a lot of the similar code that we've been working on throughout the course, but I've added one or two very special things. So I would encourage you to make sure you download this notebook. It is attached to this lecture. In order to enable thinking, we need to find our chat function. We're going to provide some additional arguments to the chat function that will eventually be added into this params object. So I'm going to add in thinking_with_ a default value of false, and then a thinking_budget of 1024. The thinking budget is the number of tokens that we want to allow Claude to use in generating a thinking portion of the response. The minimum value here is 1024, so we cannot have a thinking budget less than

**VI [02:32]:** Nội dung bị ẩn (redacted content) thực chất là văn bản suy nghĩ thật, nhưng ở dạng được mã hóa hoàn toàn. Nó được cung cấp để bạn có thể gửi lại toàn bộ tin nhắn này cho Claude trong các lượt hội thoại sau mà Claude không bị mất bất kỳ ngữ cảnh nào từ quá trình suy nghĩ trước đó. Để thực sự hiểu rõ về extended thinking, chúng ta cần viết một ít code. Hãy quay lại Jupyter notebook của chúng ta. Tôi đã tạo một notebook mới tên là `001_thinking`. Một lần nữa, nó có rất nhiều đoạn code tương tự những gì chúng ta đã làm xuyên suốt khóa học, nhưng tôi có thêm một vài điểm rất đặc biệt. Vì vậy, tôi khuyến khích bạn tải notebook này về; nó được đính kèm ngay trong bài giảng này. Để bật thinking, chúng ta cần tìm hàm `chat`. Chúng ta sẽ truyền thêm một số đối số vào hàm `chat` để sau đó đưa vào đối tượng `params` này. Vì vậy, tôi sẽ thêm tham số `thinking` với giá trị mặc định là `false`, và `thinking_budget` là 1024. `thinking_budget` là số lượng token tối đa mà chúng ta cho phép Claude sử dụng khi tạo phần suy nghĩ của phản hồi. Giá trị tối thiểu ở đây là 1024, nên chúng ta không thể đặt `thinking_budget` nhỏ hơn

> **EN [03:34]:** 1024. It's entirely possible that Claude will not spend 1024 tokens on thinking, but again, this is the minimum that we can specify as the budget. There's one other very important fact you need to understand around the thinking budget. And that is, that max_tokens must be greater than your thinking budget. So for example, if we have a thinking budget of 1024, max_tokens must be at least 1025. And that's only going to leave one token remaining to actually apply to generating some text. So usually you're going to want to have a max_tokens value that is generally significantly larger than your thinking budget. So in my case, I'm going to increase my max_tokens here to 4,000. And now I've got a pretty big buffer. This means that I can generate a response that has 1,000 tokens allocated to thinking, and then a remaining 3,000 tokens can be allocated to actually generating some text. Once we have added in these two keyword arguments, we're then going to add in some additional parameters to the params dictionary. So scroll down a little bit and down here. I'll say if thinking_with_ is enabled, then I want to add in a new key

**VI [03:34]:** 1024. Hoàn toàn có khả năng Claude sẽ không dùng hết 1024 token để suy nghĩ, nhưng nhắc lại, đây là mức tối thiểu mà chúng ta có thể chỉ định làm ngân sách. Có một điều rất quan trọng khác bạn cần hiểu về `thinking_budget`: đó là `max_tokens` phải lớn hơn `thinking_budget` của bạn. Ví dụ, nếu chúng ta đặt `thinking_budget` là 1024, thì `max_tokens` phải ít nhất là 1025. Và như vậy chỉ còn lại đúng 1 token để thực sự tạo văn bản trả lời. Do đó, thông thường bạn sẽ muốn giá trị `max_tokens` lớn hơn đáng kể so với `thinking_budget`. Trong trường hợp của tôi, tôi sẽ tăng `max_tokens` ở đây lên 4000. Lúc này tôi đã có một khoảng dự phòng khá lớn. Điều đó có nghĩa là tôi có thể tạo một phản hồi phân bổ khoảng 1000 token cho việc suy nghĩ, và 3000 token còn lại dành cho việc tạo văn bản trả lời thực tế. Sau khi đã thêm hai đối số từ khóa (keyword arguments) này, chúng ta sẽ bổ sung thêm một số tham số vào dictionary `params`. Hãy cuộn xuống một chút ngay dưới đây. Tôi sẽ viết: nếu `thinking` được bật, tôi muốn thêm một key mới

> **EN [04:38]:** to my params dictionary, specifically thinking. This is going to be a nested dictionary with a type of enabled and a budget_tokens of whatever we passed in as the thinking budget, like so. And that's it. So I'm going to run the cell, I'll then scroll down to the bottom so we can test this out. I'm going to ask Claude to write out a one paragraph guide to recursion. I'll then make sure that I update my chat function call right here to enable thinking by passing in thinking_with_true. I'll then run this and let's see how we do. And here's our response. So in the response, I get two separate blocks. First, I have my thinking block, and then a little bit lower down right there is the start of my text block. Inside the thinking block, I do in fact have a signature. And along with it, I've got my thinking text. Remember, the goal of the signature is to make sure that we don't tap or tamper with the thinking text in any way. And of course, our text block right here contains the actual guide that we ask Claude to write. Now the last thing I want to show you is something that you might use when you

**VI [04:38]:** vào dictionary `params` của mình, cụ thể là `thinking`. Đây sẽ là một dictionary lồng nhau có `type` là `enabled` và `budget_tokens` bằng với giá trị `thinking_budget` mà chúng ta đã truyền vào, như thế này. Thế là xong. Giờ tôi sẽ chạy cell này, sau đó cuộn xuống cuối để thử nghiệm. Tôi sẽ yêu cầu Claude viết một hướng dẫn dài một đoạn văn về đệ quy (recursion). Sau đó, tôi nhớ cập nhật lời gọi hàm `chat` ngay tại đây để bật thinking bằng cách truyền `thinking=True`. Giờ tôi sẽ chạy và xem kết quả thế nào. Và đây là phản hồi của chúng ta. Trong phản hồi, tôi nhận được hai khối riêng biệt. Đầu tiên là khối `thinking`, và ngay bên dưới một chút là phần bắt đầu của khối `text`. Bên trong khối `thinking`, đúng là tôi có một `signature` (chữ ký). Và cùng với đó là phần văn bản suy nghĩ. Hãy nhớ rằng mục đích của chữ ký là đảm bảo chúng ta không can thiệp hay chỉnh sửa văn bản suy nghĩ dưới bất kỳ hình thức nào. Và tất nhiên, khối `text` ngay đây chứa bài hướng dẫn thực tế mà chúng ta đã yêu cầu Claude viết. Điều cuối cùng tôi muốn chỉ cho bạn là một thủ thuật bạn có thể dùng khi

> **EN [05:40]:** are initially building and testing out your application. As a reminder, there might be some scenarios where Claude sends back a redacted thinking block. As you are building out your application, you might want to make sure that your code works correctly whenever a redacted thinking block is sent to you. So we can actually force Claude to send us back a redacted thinking block. All we have to do is send in a message that includes a very, very specially formatted string. So if you scroll up to the very top of the second cell inside of here, you'll notice I put in thinking_test string. And then it has a value of Anthropic, magic_string_triggered_redacted_thinking, and then a bunch of special numbers and letters after it. If you send exactly this string into Claude, you are guaranteed to get back a redacted thinking block. Again, we would just do this for testing purposes to make sure that we can handle that kind of response. So let me just show you this to you really quickly. I'm going to go back down to the bottom cell. I'm going to add in a user message that contains just that thinking_test string. I'll then send this in. And now we should be getting back a response that's going to have a redacted

**VI [05:40]:** mới xây dựng và kiểm thử ứng dụng của mình. Nhắc lại là có thể có một số tình huống Claude trả về một khối suy nghĩ bị ẩn (redacted thinking block). Khi phát triển ứng dụng, bạn sẽ muốn chắc chắn rằng code của mình hoạt động đúng mỗi khi nhận được khối suy nghĩ bị ẩn. Thực tế chúng ta có thể buộc Claude trả về một khối suy nghĩ bị ẩn. Tất cả những gì cần làm là gửi một tin nhắn chứa một chuỗi có định dạng rất đặc biệt. Nếu bạn cuộn lên đầu cell thứ hai ở trong đây, bạn sẽ thấy tôi đã đặt biến chuỗi `thinking_test`. Và nó có giá trị là `Anthropic, magic_string_triggered_redacted_thinking` kèm theo một loạt chữ số và chữ cái đặc biệt phía sau. Nếu bạn gửi chính xác chuỗi này cho Claude, bạn chắc chắn sẽ nhận lại được một khối suy nghĩ bị ẩn. Một lần nữa, chúng ta chỉ làm điều này cho mục đích kiểm thử nhằm đảm bảo có thể xử lý tốt loại phản hồi đó. Hãy để tôi minh họa nhanh cho bạn thấy. Tôi sẽ quay xuống cell dưới cùng, thêm một user message chỉ chứa chuỗi `thinking_test` đó, rồi gửi đi. Và bây giờ chúng ta sẽ nhận lại được một phản hồi có phần suy nghĩ bị ẩn

> **EN [06:43]:** thinking block inside of it. There we go. So I've got my redacted thinking block and it has nothing but a data and a type of redacted thinking. So now, like I said, we could just use this to make sure that our application doesn't crash when receiving this kind of unexpected thinking block in response.

**VI [06:43]:** thinking block bên trong. Đấy, xong rồi. Tôi đã nhận được redacted thinking block, và bên trong nó không có gì ngoài data cùng với type là redacted thinking. Giờ thì, như tôi đã nói, chúng ta có thể dùng cách này để đảm bảo ứng dụng không bị crash khi nhận được loại thinking block bất ngờ như vậy trong phản hồi.
