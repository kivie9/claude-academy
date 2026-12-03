# 8.6 — Rules of prompt caching
**Tiêu đề (VI):** Các quy tắc của prompt caching
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287770
- **Bản tiếng Anh nguyên gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching in Claude works by storing the computational work done on your messages so it can be reused in follow-up requests. This makes subsequent requests both faster and cheaper to execute, but only when you're repeatedly sending identical content.

**VI:** Prompt caching trong Claude hoạt động bằng cách lưu lại kết quả tính toán đã thực hiện trên các tin nhắn của bạn để tái sử dụng cho những request tiếp theo. Điều này giúp các request sau chạy nhanh hơn và tiết kiệm chi phí hơn, nhưng chỉ có tác dụng khi bạn gửi lặp đi lặp lại cùng một nội dung giống hệt nhau.

> **EN:**
> The process is straightforward: your initial request writes processing work to the cache, and follow-up requests can read from that cache instead of reprocessing the same content. The cache lives for one hour, so this feature is only useful if you're repeatedly sending the same content within that timeframe.

**VI:** Quy trình này rất đơn giản: request ban đầu của bạn sẽ ghi phần công việc đã xử lý vào cache, còn các request tiếp theo có thể đọc trực tiếp từ cache đó thay vì phải xử lý lại cùng một nội dung. Cache có thời hạn tồn tại là một giờ, nên tính năng này chỉ hữu ích nếu bạn gửi lặp lại cùng một nội dung trong khoảng thời gian đó.

## Cache Breakpoints
## Cache Breakpoint

> **EN:**
> Caching isn't enabled automatically - you need to manually add cache breakpoints to specific blocks in your messages. Here's how it works:

**VI:** Caching không được bật tự động — bạn cần thêm thủ công các cache breakpoint (điểm ngắt cache) vào những block cụ thể trong tin nhắn của mình. Cơ chế hoạt động như sau:

> **EN:**
> - Work done on messages is not cached automatically

**VI:** - Công việc xử lý trên các tin nhắn không được tự động lưu vào cache

> **EN:**
> - You must manually add a 'cache breakpoint' to a block

**VI:** - Bạn phải tự thêm một 'cache breakpoint' vào một block

> **EN:**
> - Work done for everything before the breakpoint will be cached

**VI:** - Toàn bộ phần xử lý cho mọi nội dung đứng trước breakpoint sẽ được lưu vào cache

> **EN:**
> - Cache will only be used on follow-up requests if the content up to and including the breakpoint is identical

**VI:** - Cache chỉ được dùng ở các request tiếp theo nếu phần nội dung tính đến và bao gồm cả breakpoint là giống hệt nhau

> **EN:**
> To add a cache breakpoint, you need to use the longhand form for writing text blocks instead of the shorthand:

**VI:** Để thêm cache breakpoint, bạn cần dùng cú pháp đầy đủ (longhand) khi viết các text block thay vì cú pháp viết tắt (shorthand):

> **EN:**
> The shorthand form doesn't provide a place to add the cache control field, so you must use the expanded format with the `cache_control` field set to `{"type": "ephemeral"}`.

**VI:** Cú pháp viết tắt không có chỗ để thêm trường cache control, vì vậy bạn phải dùng định dạng mở rộng với trường `cache_control` được gán giá trị `{"type": "ephemeral"}`.

## How Cache Breakpoints Work
## Cách Cache Breakpoint hoạt động

> **EN:**
> When you place a cache breakpoint in a message, Claude caches all the processing work up to and including that breakpoint. Content after the breakpoint is processed normally without caching.

**VI:** Khi bạn đặt một cache breakpoint vào tin nhắn, Claude sẽ lưu vào cache toàn bộ phần công việc xử lý tính đến và bao gồm cả breakpoint đó. Phần nội dung phía sau breakpoint vẫn được xử lý bình thường mà không lưu cache.

> **EN:**
> For the cache to be useful in follow-up requests, the content must be identical up to the breakpoint. Even small changes like adding the word "please" will invalidate the cache and force Claude to reprocess everything.

**VI:** Để cache phát huy tác dụng ở các request tiếp theo, nội dung tính đến breakpoint phải giống hệt nhau. Ngay cả những thay đổi nhỏ như thêm từ "please" cũng sẽ làm mất hiệu lực của cache và buộc Claude phải xử lý lại toàn bộ.

## Cross-Message Caching
## Caching xuyên suốt nhiều tin nhắn

> **EN:**
> Cache breakpoints can span across multiple messages and message types. If you place a breakpoint in a later message, all previous messages (user, assistant, etc.) will be included in the cached content.

**VI:** Các cache breakpoint có thể bao phủ nhiều tin nhắn và nhiều loại tin nhắn khác nhau. Nếu bạn đặt breakpoint ở một tin nhắn phía sau, tất cả các tin nhắn trước đó (user, assistant, v.v.) đều sẽ được đưa vào phần nội dung lưu cache.

> **EN:**
> This is particularly useful for conversations where you want to cache the entire context up to a certain point.

**VI:** Điều này đặc biệt hữu ích cho các cuộc hội thoại khi bạn muốn lưu cache toàn bộ ngữ cảnh tính đến một thời điểm nhất định.

## System Prompts and Tools
## System Prompt và Tool

> **EN:**
> You're not limited to text blocks - cache breakpoints can be added to:

**VI:** Bạn không bị giới hạn ở các text block — cache breakpoint còn có thể được thêm vào:

> **EN:**
> - System prompts

**VI:** - System prompt

> **EN:**
> - Tool definitions

**VI:** - Định nghĩa tool (tool definition)

> **EN:**
> - Image blocks

**VI:** - Image block

> **EN:**
> - Tool use and tool result blocks

**VI:** - Các block tool use và tool result

> **EN:**
> System prompts and tool definitions are excellent candidates for caching since they rarely change between requests. This is often where you'll get the most benefit from prompt caching.

**VI:** System prompt và định nghĩa tool là những lựa chọn lý tưởng để cache vì chúng hiếm khi thay đổi giữa các request. Đây thường là phần mang lại nhiều lợi ích nhất từ prompt caching.

## Cache Ordering
## Thứ tự xử lý cache

> **EN:**
> Behind the scenes, Claude processes your request components in a specific order: tools first, then system prompt, then messages. Understanding this order helps you place breakpoints effectively.

**VI:** Ở phía hậu trường, Claude xử lý các thành phần trong request của bạn theo một thứ tự cụ thể: tool trước, tiếp theo là system prompt, rồi mới đến các tin nhắn. Hiểu rõ thứ tự này sẽ giúp bạn đặt breakpoint hiệu quả hơn.

> **EN:**
> You can add up to four cache breakpoints total. For example, you might cache your tools, then add another breakpoint partway through your conversation history. This gives you flexibility in what gets cached when different parts of your request change.

**VI:** Bạn có thể thêm tối đa tổng cộng bốn cache breakpoint. Ví dụ, bạn có thể cache phần tool, sau đó thêm một breakpoint khác ở lưng chừng lịch sử hội thoại. Cách này giúp bạn linh hoạt quyết định phần nào được cache khi các phần khác nhau trong request thay đổi.

## Minimum Content Length
## Độ dài nội dung tối thiểu

> **EN:**
> There's a minimum threshold for caching: content must be at least 1024 tokens long to be cached. This is the sum of all messages and blocks you're trying to cache, not individual blocks.

**VI:** Việc caching có một ngưỡng tối thiểu: nội dung phải dài ít nhất 1024 token mới được lưu vào cache. Đây là tổng số token của toàn bộ các tin nhắn và block bạn muốn cache, chứ không tính riêng lẻ từng block.

> **EN:**
> A simple "Hi there!" message won't meet this threshold, but if you duplicate that content 500 times (or have a genuinely long prompt), it will exceed 1024 tokens and be eligible for caching.

**VI:** Một tin nhắn đơn giản như "Hi there!" sẽ không đạt ngưỡng này, nhưng nếu bạn nhân bản nội dung đó lên 500 lần (hoặc có một prompt thực sự dài), nó sẽ vượt quá 1024 token và đủ điều kiện để được cache.

> **EN:**
> The key to effective prompt caching is identifying which parts of your requests stay consistent across multiple calls and placing breakpoints strategically to maximize reuse while minimizing cache invalidation.

**VI:** Chìa khóa để sử dụng prompt caching hiệu quả là xác định được những phần nào trong request giữ nguyên qua nhiều lần gọi và đặt breakpoint một cách có chiến lược nhằm tối đa hóa khả năng tái sử dụng, đồng thời giảm thiểu việc làm mất hiệu lực cache.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the theory, we are going to explore how prompt caching Claude actually works. The core idea of prompt caching is identical to what we discussed in the last video. We will make an initial request off to Claude. Claude is going to do some processing on that initial message, and then Claude is going to save all that work into a temporary cache. Then if we make a fault request at some future point in time and include the identical exact same message, rather than processing that message all over again, Claude is going to instead look into the cache, find the work that it had already saved, and load it up. Just to be clear, the work that be saved the cache does not persist forever. It is only stored there for one hour. You're going to find prompt caching is most useful any time that you are repeatedly sending the same content over to Claude again and again and again, because it really is this kind of two phase process. We have to make that initial request to write some data into the cache, and then only the follow up requests are going to be able to take advantage of that work that was done ahead of time. This caching system is not enabled by default with Claude. Instead, to turn on

**VI [00:00]:** Giờ khi đã nắm được phần lý thuyết, chúng ta sẽ cùng tìm hiểu cách prompt caching trong Claude thực sự hoạt động như thế nào. Ý tưởng cốt lõi của prompt caching hoàn toàn giống với những gì ta đã trao đổi ở video trước. Chúng ta sẽ gửi một request ban đầu tới Claude. Claude sẽ thực hiện việc xử lý tin nhắn ban đầu đó, rồi lưu toàn bộ phần công việc xử lý ấy vào một bộ nhớ cache tạm thời. Sau đó, nếu bạn gửi một request tiếp theo tại một thời điểm nào đó trong tương lai với nội dung tin nhắn giống hệt như vậy, thì thay vì phải xử lý lại tin nhắn đó từ đầu, Claude sẽ tìm vào trong cache, lấy ra phần công việc đã lưu sẵn và nạp lại. Cần nói rõ là phần công việc được lưu trong cache không tồn tại mãi mãi. Nó chỉ được giữ ở đó trong vòng một giờ. Bạn sẽ thấy prompt caching hữu ích nhất mỗi khi bạn phải gửi lặp đi lặp lại cùng một nội dung cho Claude hết lần này đến lần khác, bởi vì về bản chất đây là một quy trình gồm hai giai đoạn. Chúng ta phải thực hiện request ban đầu để ghi dữ liệu vào cache, và chỉ những request tiếp theo mới có thể tận dụng được phần công việc đã xử lý trước đó. Hệ thống caching này không được bật mặc định trên Claude. Thay vào đó, để bật

> **EN [01:03]:** caching, we have to manually add a cache breakpoint to a block inside of one of our different messages. And I've showed an example of that on the right-hand side in this example user message. So all we have to do to turn on caching is put in that little cache control field. And there's a lot of rules around what that cache control thing actually does. But before we go into those rules and really explain what's going on, I want to give you a little tip here, something that's going to make your life a little bit easier. Throughout this course, we've been making use of a little shorthand for writing out text blocks very frequently. And I'm showing that on the left hand side. So this is a user message that is using the shorthand for defining a text block. If we have a user message that only has a little bit of text signed to it, we can assign a string directly to that content field. There is another way in which we can write out a text block, and I'm showing this alternative way of writing out a text block on the right-hand side. So the alternative method is to write out a content field, assign a list to it, and then side there put a dictionary that has a type of text, and then a text field that contains your actual text. Now we have not really been making use of that long-hand form, but

**VI [01:03]:** tính năng caching, chúng ta phải thêm thủ công một cache breakpoint vào một block bên trong một trong các tin nhắn của mình. Và tôi đã minh họa một ví dụ về điều đó ở phía bên phải trong tin nhắn user mẫu này. Như vậy, tất cả những gì chúng ta cần làm để bật caching là đưa vào trường cache control nhỏ đó. Và có rất nhiều quy tắc xoay quanh việc trường cache control này thực sự làm gì. Nhưng trước khi đi sâu vào các quy tắc đó và giải thích cặn kẽ mọi thứ đang diễn ra, tôi muốn chia sẻ với bạn một mẹo nhỏ giúp công việc của bạn nhẹ nhàng hơn một chút. Xuyên suốt khóa học này, chúng ta đã rất thường xuyên dùng một cú pháp viết tắt (shorthand) để viết các text block. Tôi đang hiển thị cách đó ở phía bên trái. Đây là một tin nhắn user đang sử dụng cú pháp viết tắt để định nghĩa một text block. Nếu có một tin nhắn user chỉ chứa một đoạn văn bản ngắn, ta có thể gán trực tiếp một chuỗi ký tự vào trường `content`. Tuy nhiên còn một cách khác để viết text block, và tôi đang minh họa cách viết thay thế này ở phía bên phải. Phương pháp thay thế này là viết ra trường `content`, gán cho nó một danh sách (list), rồi đặt bên trong đó một dictionary có trường `type` là `text` cùng một trường `text` chứa nội dung văn bản thực tế của bạn. Trước giờ chúng ta chưa thực sự dùng đến dạng viết đầy đủ (longhand) này, nhưng

> **EN [02:07]:** if you want to use cache control, you want to turn on this prompt caching feature, you have to write out these text fields in long form. So you can actually add on that cache control field. In other words, we have to write out cache control somewhere, and over here on the right-hand side, we have some place to put it. If we use the short form, there's no place for us to put it. When we add a breakpoint into a block, all the content in our entire request is going to be cached up to and including that breakpoint. So in this scenario, if we send in a request like this where the first block has a breakpoint, Claude is going to do some amount of work processing this text right here. And it's going to result in some amount of work done. Because this text block has a breakpoint, this work is going to be stored inside the cache.

**VI [02:07]:** nếu bạn muốn sử dụng cache control, muốn bật tính năng prompt caching này, bạn bắt buộc phải viết các trường văn bản này ở dạng đầy đủ. Nhờ vậy bạn mới có thể thêm được trường cache control vào. Nói cách khác, chúng ta cần một chỗ để viết trường cache control, và ở phía bên phải đây, chúng ta có chỗ để đặt nó. Nếu dùng dạng viết tắt thì không có chỗ nào để gắn nó vào cả. Khi chúng ta thêm một breakpoint vào một block, toàn bộ nội dung trong cả request sẽ được lưu vào cache tính đến và bao gồm cả breakpoint đó. Vì thế trong kịch bản này, nếu ta gửi một request như thế này trong đó block đầu tiên có một breakpoint, Claude sẽ thực hiện một lượng công việc xử lý đoạn văn bản ngay tại đây, tạo ra một phần kết quả xử lý nhất định. Vì text block này có gắn breakpoint nên phần công việc này sẽ được lưu vào bên trong cache.

> **EN [02:49]:** But this later work is after the breakpoint, so it's not going to be cache. If we then send a follow-up request later on, Claude is going to take a look into the cache and find that some work was already done for processing this very first block. So it's going to retrieve that work and use it to save itself a little bit of effort. One thing to keep in mind is that our follow-up request must have identical content inside of it all the way up to that breakpoint. So for example, if our initial text block right here that had a breakpoint, if we added in just the word please to it. No longer is this content identical, and so this work would not have been used as out of the cache. Instead, Claude would reprocess this entire block and all the content before it. Cache breakpoints can span across multiple different messages and multiple different blocks. So for example, if we send in a user message and then an assistant and then another user, and the very last message here has a block with a breakpoint, Everything is going to be cached up to and including this block right here. So we'd imagine that the work that is done to process all three of those messages is going to be stored inside the cache. Then when we make our follow request later on, as long as everything

**VI [02:49]:** Nhưng phần công việc phía sau này nằm sau breakpoint, nên nó sẽ không được lưu vào cache. Nếu sau đó chúng ta gửi một request tiếp theo, Claude sẽ kiểm tra trong cache và thấy rằng đã có sẵn phần công việc xử lý xong cho block đầu tiên này. Nhờ đó nó sẽ lấy phần công việc ấy ra dùng và tiết kiệm được một phần công sức. Một điều cần lưu ý là request tiếp theo của chúng ta phải có nội dung giống hệt nhau xuyên suốt cho đến hết breakpoint đó. Chẳng hạn, ngay tại text block ban đầu có gắn breakpoint này, nếu ta chỉ thêm vào mỗi từ "please" thôi, nội dung sẽ không còn giống hệt nữa, và phần công việc trước đó sẽ không được lấy ra dùng từ cache. Thay vào đó, Claude sẽ phải xử lý lại toàn bộ block này cùng mọi nội dung đứng trước nó. Các cache breakpoint có thể kéo dài qua nhiều tin nhắn và nhiều block khác nhau. Ví dụ, nếu ta gửi một tin nhắn user, rồi một tin nhắn assistant, rồi thêm một tin nhắn user nữa, và tin nhắn cuối cùng này có một block gắn breakpoint, thì mọi thứ tính đến và bao gồm cả block ngay tại đây đều sẽ được lưu vào cache. Như vậy có thể hình dung toàn bộ công việc xử lý cả ba tin nhắn đó sẽ được lưu vào bên trong cache. Sau đó, khi chúng ta gửi request tiếp theo, miễn là mọi thứ

> **EN [03:53]:** up to an including that break point is identical, the work is going to be retrieved out of the cache. And again, we're going to save ourselves a little bit of effort. We are not restricted to adding cache points onto text blocks. We can also add them onto almost any other type of block, like an image block or a tool use or a tool result. We can also add these onto tool schemas and onto system prompts as well. And I've shown an example of both those on the right hand side. You are very often going to enable caching for your tools and for your system prompt as well. Because it turns out that for most applications, not all, but for many applications, your system prompt and your list of tools don't end up changing. So these are excellent places to place a cache breakpoint.

**VI [03:53]:** tính đến và bao gồm cả breakpoint đó là giống hệt nhau, phần xử lý sẽ được lấy ra từ cache. Và một lần nữa, chúng ta sẽ tiết kiệm được một phần công sức xử lý. Chúng ta không bị giới hạn ở việc chỉ thêm điểm cache vào các text block. Chúng ta cũng có thể thêm chúng vào hầu hết mọi loại block khác, chẳng hạn như image block, tool use hoặc tool result. Ngoài ra, ta cũng có thể thêm các điểm này vào tool schema và system prompt nữa. Tôi đã minh họa ví dụ cho cả hai trường hợp đó ở phía bên phải. Bạn sẽ rất thường xuyên bật caching cho các tool và cả system prompt của mình. Bởi vì thực tế cho thấy với đa số ứng dụng — không phải tất cả, nhưng với rất nhiều ứng dụng — system prompt và danh sách tool của bạn thường không thay đổi. Vì vậy, đây là những vị trí lý tưởng để đặt cache breakpoint.

> **EN [04:33]:** In total, we can apply a breakpoint to tool schemas, system prompts, and message blocks. Now, these are not three separate cache systems. And let me show you exactly what I mean by that. Whenever you add in tools, a system prompt, and messages, behind the scenes, these all get joined together when they are fed into Claude, and they get joined together in that particular order. It is first the tools, then the system prompt, and then your list of messages. So if you place a cache breakpoint on your very last tool, everything up to and including that last tool will be cached. But the system prompt and your list of messages will not be cached. So if we then make a follow request and we change that assistant message right there, toy fine. We're still going to save ourselves a little bit of work because the list of tools was cached ahead of time. Last thing I want to mention very quickly is that we can add in multiple different cash breakpoints, up to four in total. So I might decide to add in a cash breakpoint at the last tool schema that I pass in, and then maybe I add in a cash breakpoint on this assistant message down here. If I then make a follow request and I change the user message down

**VI [04:33]:** Tổng cộng, chúng ta có thể gắn breakpoint vào tool schema, system prompt và các message block. Lưu ý rằng đây không phải là ba hệ thống cache tách biệt nhau. Để tôi chỉ cho bạn thấy chính xác ý của điều này là gì. Bất cứ khi nào bạn truyền vào các tool, system prompt và danh sách message, ở phía hậu trường, tất cả chúng đều được ghép lại với nhau khi đưa vào Claude, và chúng được ghép theo đúng thứ tự cụ thể đó: đầu tiên là các tool, tiếp theo là system prompt, và cuối cùng là danh sách message của bạn. Vì vậy, nếu bạn đặt một cache breakpoint ở tool cuối cùng, mọi thứ tính đến và bao gồm cả tool cuối cùng đó sẽ được đưa vào cache. Nhưng system prompt và danh sách message của bạn thì sẽ không được cache. Do đó, nếu sau đó chúng ta gửi một request tiếp theo và thay đổi assistant message ngay tại đó thì cũng hoàn toàn ổn. Chúng ta vẫn tiết kiệm được một phần công sức xử lý vì danh sách tool đã được cache từ trước. Điều cuối cùng tôi muốn nhắc nhanh là chúng ta có thể thêm nhiều cache breakpoint khác nhau, tối đa là bốn điểm. Chẳng hạn, tôi có thể quyết định thêm một cache breakpoint ở tool schema cuối cùng được truyền vào, rồi thêm một cache breakpoint khác ở assistant message bên dưới đây. Nếu sau đó tôi gửi một request tiếp theo và thay đổi user message ở bên dưới

> **EN [05:36]:** here, no problem. We're going to save ourselves the work of having to reprocess the entire list of tools and system prompt and user message as well. Likewise, if we change the first user message, well, then we're going to invalidate the cache for everything down here, but we'll still have the cache work for our list of tools. So we are very often going to add in multiple different cache breakpoints if appropriate. We might decide to cache our entire list of tools and the system prompt and maybe some number of messages as well. Exactly where you place these different breakpoints really just comes down to your particular application. The very last thing I want to share with you is that there is a minimum content length for caching. So in order to cache some amount of content, we must cache at least 1,024 tokens. So on the top right-hand example, I've got a cache breakpoint on a message that has only the text high there. This is definitely not 1,024 tokens long, so this content would not be written to the cache. But if I took that text block and duplicated 500 times, now I've probably got greater than 1,024 tokens, so this entire list of different blocks would be cached.

**VI [05:36]:** này thì cũng không vấn đề gì. Chúng ta sẽ tiết kiệm được công sức xử lý lại toàn bộ danh sách tool, system prompt và cả user message nữa. Tương tự, nếu chúng ta thay đổi user message đầu tiên, thì phần cache cho mọi thứ bên dưới đây sẽ bị mất hiệu lực (invalidate), nhưng phần cache cho danh sách tool của chúng ta vẫn hoạt động. Vì vậy, chúng ta rất thường xuyên thêm nhiều cache breakpoint khác nhau khi phù hợp. Chúng ta có thể quyết định cache toàn bộ danh sách tool, system prompt và có thể là một số lượng message nhất định nữa. Việc đặt các breakpoint này chính xác ở đâu thực chất tùy thuộc vào từng ứng dụng cụ thể của bạn. Điều cuối cùng tôi muốn chia sẻ với bạn là việc caching có yêu cầu độ dài nội dung tối thiểu. Cụ thể, để cache một lượng nội dung nào đó, chúng ta phải cache ít nhất 1.024 token. Trong ví dụ ở góc trên bên phải, tôi đặt một cache breakpoint trên một message chỉ có đoạn chữ "hi there". Đoạn này chắc chắn chưa dài tới 1.024 token, nên nội dung này sẽ không được ghi vào cache. Nhưng nếu tôi lấy text block đó và nhân bản lên 500 lần, lúc này có lẽ tôi đã có hơn 1.024 token, nên toàn bộ danh sách các block khác nhau này sẽ được đưa vào cache.
