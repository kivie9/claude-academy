# 8.7 — Prompt caching in action
**Tiêu đề (VI):** Prompt caching trong thực tế
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287774
- **Bản tiếng Anh nguyên gốc:** [`07-prompt-caching-in-action.en.md`](./07-prompt-caching-in-action.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching is a powerful optimization feature that makes your API requests both faster and cheaper when you're repeatedly sending the same content to Claude. Let's explore how to implement it effectively in your applications.

**VI:** Prompt caching là một tính năng tối ưu hóa mạnh mẽ giúp các request API của bạn vừa nhanh hơn vừa tiết kiệm chi phí hơn khi bạn gửi lặp đi lặp lại cùng một nội dung tới Claude. Hãy cùng tìm hiểu cách triển khai tính năng này một cách hiệu quả trong ứng dụng của bạn.

## How Prompt Caching Works
## Cách Prompt Caching hoạt động

> **EN:**
> When you enable prompt caching, the first request writes content to a cache that lives for one hour. Follow-up requests can then read from this cache instead of processing the same content again. This is particularly valuable when you're sending:

**VI:** Khi bạn bật prompt caching, request đầu tiên sẽ ghi nội dung vào một bộ nhớ đệm (cache) tồn tại trong một giờ. Các request tiếp theo sau đó có thể đọc từ cache này thay vì phải xử lý lại cùng nội dung đó. Điều này đặc biệt hữu ích khi bạn gửi:

> **EN:**
> - Large system prompts (like a 6K token coding assistant prompt)

**VI:** - Các system prompt lớn (chẳng hạn như một prompt trợ lý lập trình dài 6K token)

> **EN:**
> - Complex tool schemas (around 1.7K tokens for multiple tools)

**VI:** - Các tool schema phức tạp (khoảng 1.7K token cho nhiều tool)

> **EN:**
> - Repeated message content

**VI:** - Nội dung tin nhắn lặp lại

> **EN:**
> The key insight is that caching only helps if you're repeatedly sending identical content - but in many applications, this happens extremely frequently.

**VI:** Điểm mấu chốt là caching chỉ phát huy tác dụng nếu bạn gửi lặp lại chính xác cùng một nội dung — và trong nhiều ứng dụng, điều này xảy ra cực kỳ thường xuyên.

## Setting Up Tool Schema Caching
## Thiết lập Caching cho Tool Schema

> **EN:**
> To cache your tool schemas, you need to add a cache control field to the last tool in your list. Here's the proper way to do it without modifying your original tool definitions:

**VI:** Để cache các tool schema, bạn cần thêm trường cache control vào tool cuối cùng trong danh sách. Dưới đây là cách thực hiện đúng mà không làm thay đổi định nghĩa tool gốc của bạn:

```
if tools:
tools_clone = tools.copy()
last_tool = tools_clone[-1].copy()
last_tool["cache_control"] = {"type": "ephemeral"}
tools_clone[-1] = last_tool
params["tools"] = tools_clone
```

> **EN:**
> This approach creates copies of both the tools list and the last tool schema before adding the cache control field. While you could directly modify `tools[-1]["cache_control"]`, the copying approach prevents issues if you later reorder your tools.

**VI:** Cách tiếp cận này tạo bản sao cho cả danh sách tools lẫn tool schema cuối cùng trước khi thêm trường cache control. Dù bạn có thể sửa trực tiếp `tools[-1]["cache_control"]`, việc sao chép sẽ giúp tránh sự cố nếu sau này bạn sắp xếp lại thứ tự các tool.

## System Prompt Caching
## Caching cho System Prompt

> **EN:**
> For system prompts, you need to structure them as a text block with cache control:

**VI:** Đối với system prompt, bạn cần cấu trúc chúng dưới dạng một khối văn bản (text block) có kèm cache control:

```
if system:
params["system"] = [
{
"type": "text",
"text": system,
"cache_control": {"type": "ephemeral"}
}
]
```

> **EN:**
> This converts your system prompt from a simple string into a structured format that supports caching.

**VI:** Cách này chuyển đổi system prompt của bạn từ một chuỗi đơn giản sang định dạng có cấu trúc hỗ trợ caching.

## Understanding Cache Behavior
## Hiểu về hành vi của Cache

> **EN:**
> When you run requests with caching enabled, you'll see different usage patterns in the response:

**VI:** Khi bạn chạy các request có bật caching, bạn sẽ thấy các mẫu sử dụng (usage pattern) khác nhau trong phản hồi:

> **EN:**
> - First request: `cache_creation_input_tokens=1772` - Claude writes to cache

**VI:** - Request đầu tiên: `cache_creation_input_tokens=1772` - Claude ghi vào cache

> **EN:**
> - Follow-up requests: `cache_read_input_tokens=1772` - Claude reads from cache

**VI:** - Các request tiếp theo: `cache_read_input_tokens=1772` - Claude đọc từ cache

> **EN:**
> - Changed content: New cache creation tokens appear

**VI:** - Nội dung thay đổi: Các token tạo cache mới xuất hiện

> **EN:**
> The cache is extremely sensitive - changing even a single character in your tools or system prompt invalidates the entire cache for that component.

**VI:** Cache cực kỳ nhạy cảm — chỉ cần thay đổi một ký tự duy nhất trong tools hoặc system prompt cũng sẽ làm mất hiệu lực toàn bộ cache của thành phần đó.

## Cache Ordering and Breakpoints
## Thứ tự Cache và các Breakpoint

> **EN:**
> You can set multiple cache breakpoints in a single request. The order matters:

**VI:** Bạn có thể đặt nhiều cache breakpoint trong cùng một request. Thứ tự đặt rất quan trọng:

> **EN:**
> - Tools (if provided)

**VI:** - Tools (nếu có)

> **EN:**
> - System prompt (if provided)

**VI:** - System prompt (nếu có)

> **EN:**
> - Messages

**VI:** - Messages

> **EN:**
> If you change your system prompt but keep the same tools, you'll see a partial cache read (for tools) and a cache write (for the new system prompt). This granular caching means you only pay for processing the parts that actually changed.

**VI:** Nếu bạn thay đổi system prompt nhưng giữ nguyên các tool, bạn sẽ thấy một phần được đọc từ cache (cho tools) và một phần được ghi vào cache (cho system prompt mới). Cơ chế caching chi tiết đến từng phần này đồng nghĩa với việc bạn chỉ phải trả phí xử lý cho những phần thực sự thay đổi.

## Practical Considerations
## Những lưu ý thực tế

> **EN:**
> Prompt caching is most effective when you have:

**VI:** Prompt caching đạt hiệu quả cao nhất khi bạn có:

> **EN:**
> - Consistent tool schemas across requests

**VI:** - Các tool schema nhất quán xuyên suốt các request

> **EN:**
> - Stable system prompts

**VI:** - Các system prompt ổn định

> **EN:**
> - Applications that make multiple requests with similar context

**VI:** - Các ứng dụng thực hiện nhiều request với ngữ cảnh tương tự nhau

> **EN:**
> Remember that the cache only lasts for one hour, so it's designed for applications with relatively frequent API usage rather than long-term storage.

**VI:** Hãy nhớ rằng cache chỉ tồn tại trong một giờ, vì vậy nó được thiết kế cho các ứng dụng có tần suất sử dụng API tương đối thường xuyên chứ không phải để lưu trữ dài hạn.

#### Downloads
#### Tải xuống

> **EN:**
> - [003_caching.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287774) *(tải từ trang bài học)*

**VI:** - [003_caching.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287774) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Time to get our hands dirty with prompt caching. I've created a new notebook called 003 caching. You will of course find it attached to this lecture. Inside here, you'll find a section called prompt with 6K tokens. So this is meant to serve as a system prompt. We're going to use it in a little bit. In addition, there is a tool schema section. It has several different tool schemas to find inside of it. All these different tool schemas put together total it to about 1.7K tokens. We're going to work on updating our chat function, which is inside the cell up here called helper functions. We're going to make sure that our chat function always enables prompt caching for our tool schemas and our system prompt by default. So let me show you how you would do that. Inside the helper function cell, I'm going to scroll down to our chat function. Here it is right here. I'm going to scroll down a little bit further and you'll notice I added in two to-do items. First, if a tools list is provided, I want to always cache the list of tools. Secondly, if we provide a system prompt, I want to cache that as well. Remember that we can have multiple different cache breakpoints inside of a single request. So if we end up passing both

**VI [00:00]:** Đã đến lúc bắt tay vào thực hành với prompt caching. Tôi đã tạo một notebook mới tên là 003 caching. Tất nhiên bạn sẽ thấy tệp này được đính kèm trong bài giảng. Bên trong đây, bạn sẽ thấy một phần có tên là prompt dài 6K token. Phần này dùng để làm system prompt. Chúng ta sẽ sử dụng nó ngay sau đây. Ngoài ra còn có một phần tool schema với nhiều tool schema khác nhau được định nghĩa bên trong. Tất cả các tool schema này cộng lại tổng cộng khoảng 1.7K token. Chúng ta sẽ cập nhật hàm `chat` nằm trong cell phía trên có tên là helper functions. Chúng ta sẽ đảm bảo rằng hàm `chat` luôn bật mặc định prompt caching cho cả tool schema và system prompt. Hãy để tôi chỉ cho bạn cách thực hiện. Trong cell helper functions, tôi sẽ cuộn xuống hàm `chat` của chúng ta. Nó nằm ngay đây. Cuộn xuống thêm một chút, bạn sẽ thấy tôi đã thêm hai mục việc cần làm (to-do). Thứ nhất, nếu danh sách `tools` được truyền vào, tôi muốn luôn cache danh sách tools đó. Thứ hai, nếu chúng ta truyền vào một system prompt, tôi cũng muốn cache nó luôn. Hãy nhớ rằng chúng ta có thể có nhiều cache breakpoint khác nhau trong cùng một request. Vì vậy, nếu chúng ta truyền cả

> **EN [01:04]:** a system prompt and a list of tools, we're going to set two different cache breakpots. Let's first take care of caching our list of tools. Now, to do so, remember, we need to modify the very last tool schema that we pass into Claude. We need to, in particular, add on that cache control field. But we could do something like this. We could just say tools, negative one, and then set a cache control field on it of type ephemeral. Like so. As we definitely work, but it's not the best coding technique. You see, this will actually modify our tool schema by adding in the cache control field to it. There might be some scenario in our application where we later on decide to change the order of our tool schemas that we're passing in. And if we did so, we would then end up with multiple different cache breakpoints being set up inside of our tool schema, which might not be exactly what we desire. So a little bit better way of doing this would be to first create a copy of our tools list.

**VI [01:04]:** một system prompt và một danh sách `tools`, chúng ta sẽ thiết lập hai cache breakpoint khác nhau. Trước tiên, hãy xử lý việc cache danh sách `tools`. Để làm điều này, hãy nhớ rằng chúng ta cần chỉnh sửa tool schema cuối cùng mà chúng ta truyền vào Claude. Cụ thể là chúng ta cần thêm trường cache control vào đó. Chúng ta có thể làm kiểu như thế này: chỉ cần lấy `tools[-1]` rồi đặt trường cache control với `type` là `ephemeral`. Như thế này. Cách này chắc chắn chạy được, nhưng không phải là kỹ thuật lập trình tốt nhất. Bạn thấy đấy, việc này thực chất sẽ làm thay đổi trực tiếp tool schema của chúng ta bằng cách gắn trường cache control vào nó. Có thể có một số tình huống trong ứng dụng mà sau này chúng ta quyết định thay đổi thứ tự các tool schema truyền vào. Và nếu làm vậy, chúng ta sẽ vô tình có nhiều cache breakpoint khác nhau được thiết lập bên trong danh sách tool schema, điều mà có lẽ không phải là thứ chúng ta mong muốn. Vậy nên một cách làm tốt hơn một chút là trước tiên tạo một bản sao của danh sách `tools`.

> **EN [02:03]:** Then we will clone the last tool schema inside there and add the cache control field to it. So let me see how to do that. I'm going to make a new variable called tools clone, which will come from calling tools.copy. So that's going to make a total copy of the list. Next, I'm going to copy the very last tool inside there. I'm then going to add on the cache control field to the last tool schema. So that will be type ephemeral. Then I'm going to overwrite the last element inside tools clone with the tool schema copy that I just made tools. clone at negative one will be the last tool. And I'm going to assign my tools clone to the tools program. Now, just to repeat here really quickly, all this copulogic I have inside of here is not strictly necessary. It's just good practice, again, in case we ever decide to change our list of tools at some point in time. Next up, we'll take care of the second to do. So if we pass in a system prompt, I

**VI [02:03]:** Sau đó, chúng ta sẽ nhân bản (clone) tool schema cuối cùng bên trong đó và thêm trường cache control vào bản sao này. Hãy xem cách thực hiện nhé. Tôi sẽ tạo một biến mới tên là `tools_clone` bằng cách gọi `tools.copy()`. Thao tác này sẽ tạo một bản sao hoàn toàn cho danh sách. Tiếp theo, tôi sẽ sao chép tool cuối cùng bên trong đó. Sau đó tôi thêm trường cache control vào tool schema cuối cùng này, với `type` là `ephemeral`. Tiếp theo, tôi sẽ ghi đè phần tử cuối cùng trong `tools_clone` bằng bản sao tool schema vừa tạo, tức là `tools_clone[-1]` sẽ là tool cuối cùng đó. Và tôi sẽ gán `tools_clone` vào tham số `tools`. Xin nhắc lại nhanh một chút ở đây: toàn bộ logic sao chép mà tôi viết ở đây không hẳn là bắt buộc tuyệt đối. Nó chỉ là một thói quen lập trình tốt, phòng trường hợp sau này chúng ta quyết định thay đổi danh sách `tools` của mình. Tiếp theo, chúng ta sẽ xử lý mục to-do thứ hai. Nếu chúng ta truyền vào một system prompt, tôi

> **EN [03:06]:** want to make sure that we always set a cache breakpoint on it. To do so, I'm going to remove the comment. I will replace system with a list. We're going to put inside of here a text block. So we'll be a dictionary with a type of text, text of system, and then finally a cache control type ephemeral. And that's it. Alright, so let's now run the cell. We're going to go down to the very bottom and test out this caching that we have set up. So down here at the very bottom, I've already defined a list of tools. These are tool schemas that are defined inside the cell right above. We've also got that very large system prompt right here of code prompt. So let's first try just passing in nothing at all. So no list of tools, no prompt whatsoever. We're just going to see the number of tokens that are used to process the message of was one plus one and generate a response. So if I run this, I'll get back in output and we can notice that there is a usage field inside of here. So it looks like we sent in 14 tokens and we got 11 out. Let's now try adding

**VI [03:06]:** muốn đảm bảo rằng chúng ta luôn đặt một cache breakpoint trên đó. Để làm vậy, tôi sẽ xóa dòng chú thích đi. Tôi sẽ thay thế `system` bằng một danh sách. Chúng ta sẽ đặt vào bên trong đây một khối văn bản (text block). Vậy nó sẽ là một dictionary có `type` là `text`, `text` là `system`, và cuối cùng là `cache_control` với `type` là `ephemeral`. Vậy là xong. Được rồi, giờ hãy chạy cell này. Chúng ta sẽ đi xuống tận dưới cùng để kiểm tra cơ chế caching vừa thiết lập. Ở dưới cùng đây, tôi đã định nghĩa sẵn một danh sách `tools`. Đây là các tool schema được định nghĩa trong cell ngay phía trên. Chúng ta cũng có system prompt rất lớn ở ngay đây mang tên `prompt`. Trước tiên, hãy thử không truyền gì vào cả. Tức là không có danh sách `tools`, cũng chẳng có system prompt nào. Chúng ta chỉ xem số lượng token được sử dụng để xử lý tin nhắn "1 cộng 1 bằng mấy?" và tạo phản hồi. Khi tôi chạy đoạn này, tôi nhận được kết quả đầu ra và có thể thấy một trường `usage` bên trong. Có vẻ như chúng ta đã gửi vào 14 token và nhận ra 11 token. Giờ hãy thử thêm

> **EN [04:11]:** in our list of tools. So when I add that in and run this, we're now going to see a very different usage field. Now our usage has a cache creation input tokens of 1700. That means that Claude has seen that we want to do cache our schemas. So it has written into the cache a total of about 1700 tokens. So now if we make a follow-up request immediately, without changing anything about it, we'll see that we are now going to read a certain number of tokens out of our cache. So now we've got a cache read of 1700. That means that we have successfully stored our schemas inside the cache and then retrieve them at some point in time in the future. Now, if we change our user message here in any way, maybe by deleting that question mark at the end, and then rerun this, we are still going to read out of the cache because remember the caching order is the list of tools, then our system prompt, and then our different messages. So we'll still read out of the cache like so. However, if we change any of our tools in any way whatsoever, we're going to invalidate the cache. So if I go to my

**VI [04:11]:** danh sách `tools` của chúng ta vào. Khi tôi thêm nó vào và chạy lại, bây giờ chúng ta sẽ thấy một trường `usage` rất khác. Lúc này `usage` của chúng ta có `cache_creation_input_tokens` là 1700. Điều đó có nghĩa là Claude đã nhận thấy chúng ta muốn cache các schema của mình. Vì vậy nó đã ghi vào cache tổng cộng khoảng 1700 token. Bây giờ nếu chúng ta thực hiện ngay một request tiếp theo mà không thay đổi bất cứ điều gì, chúng ta sẽ thấy rằng mình sẽ đọc một số lượng token nhất định từ cache. Vậy là bây giờ chúng ta có `cache_read` là 1700. Điều đó có nghĩa là chúng ta đã lưu trữ thành công các schema vào trong cache và sau đó truy xuất lại chúng ở một thời điểm tiếp theo. Bây giờ, nếu chúng ta thay đổi tin nhắn của người dùng ở đây theo bất kỳ cách nào, chẳng hạn bằng cách xóa dấu chấm hỏi ở cuối rồi chạy lại, chúng ta vẫn sẽ đọc được từ cache vì hãy nhớ rằng thứ tự caching là danh sách `tools`, sau đó đến system prompt, rồi mới đến các tin nhắn. Vì vậy chúng ta vẫn sẽ đọc từ cache như thế này. Tuy nhiên, nếu chúng ta thay đổi bất kỳ tool nào theo bất cứ cách nào đi chăng nữa, chúng ta sẽ làm mất hiệu lực của cache. Vì vậy nếu tôi đi tới

> **EN [05:15]:** list of tools, I'm going to change the description on the very first tool. I'm going to remove the S on the word ads. So now let's just add a specified duration. Now if I rerun cell, I've changed my tool schema. And that means that the cache breakpoint that we have applied to all of our different tools is no longer going to apply. If I run the very bottom cell again, we'll see an updated value of usage. So now we're going to have a cache write once again. So no longer reading. We're now back to writing because we have sent in a list of tools that as far as Claude is concerned is completely different. All right, so now let's try adding in our system prompt. I'm going to go to our chat function, and I'll add in system code prompt. So now when we make this request, remember the order of caching, it is tools, then the system prompt, and then our list of messages.

**VI [05:15]:** danh sách tools, tôi sẽ thay đổi phần mô tả ở ngay tool đầu tiên. Tôi sẽ bỏ chữ S ở từ ads, để giờ chỉ còn là add a specified duration. Lúc này nếu tôi chạy lại cell, tôi đã làm thay đổi tool schema của mình. Điều đó có nghĩa là cache breakpoint mà chúng ta đã áp dụng cho toàn bộ các tool sẽ không còn hiệu lực nữa. Nếu tôi chạy lại cell dưới cùng một lần nữa, chúng ta sẽ thấy giá trị usage được cập nhật. Vậy là bây giờ chúng ta lại có một lần ghi cache (cache write) nữa, chứ không còn đọc cache nữa. Chúng ta quay lại trạng thái ghi vì đã gửi lên một danh sách tools mà đối với Claude thì hoàn toàn khác so với trước. Được rồi, giờ hãy thử thêm system prompt vào nhé. Tôi sẽ vào hàm chat và thêm vào phần mã system prompt. Khi chúng ta thực hiện request này, hãy nhớ thứ tự caching là: tools trước, rồi đến system prompt, và cuối cùng là danh sách messages.

> **EN [06:04]:** Because we are leaving our list of tools completely identical, but we are changing the system prompt, I would expect to see a partial cache read and then a cache write at the same time. The cache read that we're going to see is because we are making use of the same list of tools. And the cache write is going to because we are sending up a new cache breakpoint by sending in this new prompt. So I'm going to run this. And now we should see a, there we go, a cache read of 1700 and a cache write of 6.3. Now, just like our list of tools, if we go up to our system prompt and we change this prompt in any way, maybe by just removing the word builder at the very end here and then rerunning that cell. Now, once again, as far as Claude is concerned, if we send in another request, this will be a completely different system prompt.

**VI [06:04]:** Vì chúng ta giữ nguyên hoàn toàn danh sách tools nhưng lại thay đổi system prompt, tôi kỳ vọng sẽ thấy cả một phần đọc cache (cache read) và một phần ghi cache (cache write) diễn ra cùng lúc. Phần đọc cache mà chúng ta thấy là nhờ việc tái sử dụng cùng một danh sách tools. Còn phần ghi cache xảy ra vì chúng ta đang tạo thêm một cache breakpoint mới khi gửi lên prompt mới này. Giờ tôi sẽ chạy đoạn này. Và bây giờ chúng ta sẽ thấy... đây rồi, một lượt đọc cache là 1700 và một lượt ghi cache là 6.3. Tương tự như với danh sách tools, nếu chúng ta quay lên phần system prompt và thay đổi prompt này theo bất kỳ cách nào, chẳng hạn chỉ cần xóa từ builder ở ngay cuối đây rồi chạy lại cell đó. Thì một lần nữa, đối với Claude, nếu chúng ta gửi thêm một request khác, đây sẽ là một system prompt hoàn toàn khác.

> **EN [06:52]:** So we are going to lose out on all the cache data we had previously around the system prompt. So now I'll send this again, and we will once again see a cache read of about 1.7, there we go. And then we are once again writing this brand new system prompt, so that's another 6.3. All right, my friends, that is prompt caching. Again, you're going to very often use prompt caching anytime you are sending in identical content, either in the form of the same list of messages, the same tool schemas, or the same system prompt.

**VI [06:52]:** Do đó, chúng ta sẽ mất toàn bộ dữ liệu cache đã có trước đó cho phần system prompt. Giờ tôi sẽ gửi lại request này, và một lần nữa chúng ta thấy lượng đọc cache khoảng 1.7, đây rồi. Sau đó, chúng ta lại ghi phần system prompt hoàn toàn mới này vào cache, thêm 6.3 nữa. Được rồi các bạn, đó chính là prompt caching. Nhắc lại một lần nữa, bạn sẽ rất thường xuyên sử dụng prompt caching bất cứ khi nào bạn gửi nội dung giống hệt nhau, dù là dưới dạng cùng một danh sách messages, cùng các tool schemas, hay cùng một system prompt.
