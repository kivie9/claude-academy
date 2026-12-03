# 8.6 — Rules of prompt caching
**Tiêu đề (VI):** Các quy tắc của prompt caching
- **Khóa học:** Claude on Google Cloud · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289194
- **Bản tiếng Anh nguyên gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching in Claude works by storing the computational work done on messages so it can be reused in follow-up requests. This makes requests that use cached content both cheaper and faster to execute.

**VI:** Prompt caching trong Claude hoạt động bằng cách lưu trữ kết quả xử lý tính toán trên các tin nhắn để có thể tái sử dụng trong những request tiếp theo. Nhờ đó, các request sử dụng nội dung đã cache vừa tiết kiệm chi phí hơn vừa thực thi nhanh hơn.

> **EN:**
> The process follows a simple pattern: your initial request will write to the cache, and follow-up requests can read from the cache. The cache lives for 5 minutes, so this feature is only useful if you're repeatedly sending the same content - but this happens extremely frequently in real applications.

**VI:** Quy trình này tuân theo một mô hình đơn giản: request đầu tiên của bạn sẽ ghi dữ liệu vào cache, và các request tiếp theo có thể đọc từ cache đó. Cache tồn tại trong 5 phút, vì vậy tính năng này chỉ hữu ích khi bạn gửi lặp đi lặp lại cùng một nội dung — điều xảy ra rất thường xuyên trong các ứng dụng thực tế.

## Cache Breakpoints
## Cache Breakpoint

> **EN:**
> Work done on messages is not cached automatically. We have to manually add a 'cache breakpoint' to a block. Work done for everything before the breakpoint will be cached, and the cache will only be used on follow-up requests if the content up to and including the breakpoint is identical.

**VI:** Quá trình xử lý trên các tin nhắn không được cache tự động. Bạn phải thêm thủ công một 'cache breakpoint' (điểm ngắt cache) vào một block. Kết quả xử lý cho toàn bộ nội dung trước điểm ngắt đó sẽ được lưu vào cache, và cache này chỉ được sử dụng cho các request tiếp theo nếu toàn bộ nội dung tính đến hết breakpoint là hoàn toàn giống hệt nhau.

> **EN:**
> When you need to add cache breakpoints, you must use the longhand form for writing text blocks instead of the shorthand. Here's the difference:

**VI:** Khi cần thêm cache breakpoint, bạn phải sử dụng dạng đầy đủ (longhand) để viết text block thay vì dạng rút gọn (shorthand). Dưới đây là sự khác biệt:

```
// Shorthand - can't add cache breakpoints
user_message = {
  "role": "user",
  "content": "Hi there!"
}

// Longhand - required for cache breakpoints
user_message = {
  "role": "user",
  "content": [
    {
      "type": "text",
      "text": "",
      "cache_control": {
        "type": "ephemeral"
      }
    }
  ]
}
```

## How Cache Breakpoints Work
## Cách Cache Breakpoint hoạt động

> **EN:**
> Cache breakpoints span messages and can cache assistant messages too. When you place a breakpoint, everything up to that point gets cached. Remember, content must be identical to use the cache!

**VI:** Cache breakpoint có phạm vi trải dài qua nhiều tin nhắn và cũng có thể cache cả tin nhắn của assistant. Khi bạn đặt một breakpoint, mọi thứ tính đến vị trí đó đều được đưa vào cache. Hãy nhớ rằng, nội dung phải hoàn toàn giống hệt nhau thì mới sử dụng được cache!

> **EN:**
> In a follow-up request, Claude reads the previously processed work from the cache instead of reprocessing it:

**VI:** Trong một request tiếp theo, Claude sẽ đọc phần xử lý trước đó từ cache thay vì xử lý lại từ đầu:

## Breakpoint Location
## Vị trí đặt Breakpoint

> **EN:**
> You're not restricted to text blocks! You can add cache breakpoints to system prompts and tool definitions. These are actually the most common caching opportunities since they rarely change between requests.

**VI:** Bạn không bị giới hạn ở các text block! Bạn có thể thêm cache breakpoint vào system prompt và tool definition (định nghĩa công cụ). Thực tế, đây là những vị trí được cache phổ biến nhất vì chúng hiếm khi thay đổi giữa các request.

```
// Tool definitions with cache breakpoint
tools = [
  add_duration_to_datetime_schema,
  get_current_datetime_schema,
  {
    "name": "set_reminder",
    "description": "Sets a reminder...",
    "input_schema": { ... },
    "cache_control": {"type": "ephemeral"}
  }
]

// System prompt with cache breakpoint
system = [
  {
    "type": "text",
    "text": "You are a senior software...",
    "cache_control": {"type": "ephemeral"}
  }
]
```

## Cache Ordering
## Thứ tự xử lý cache

> **EN:**
> Behind the scenes, tools, system prompts, and messages get joined together in that specific order when fed into Claude. This affects how your cache breakpoints work.

**VI:** Ở tầng bên dưới, các tool, system prompt và tin nhắn sẽ được ghép lại theo đúng thứ tự đó khi đưa vào Claude. Điều này ảnh hưởng trực tiếp đến cách các cache breakpoint của bạn hoạt động.

> **EN:**
> You can add up to four cache breakpoints total. If you place a breakpoint on your last tool, everything up to that tool gets cached, but the system prompt and messages won't be. This gives you fine-grained control over what gets cached based on what changes in your application.

**VI:** Bạn có thể thêm tối đa tổng cộng bốn cache breakpoint. Nếu bạn đặt một breakpoint ở tool cuối cùng, mọi thứ tính đến tool đó sẽ được cache, nhưng system prompt và các tin nhắn thì không. Điều này giúp bạn kiểm soát chi tiết những gì được cache dựa trên các phần hay thay đổi trong ứng dụng của mình.

## Minimum Content Length
## Độ dài nội dung tối thiểu

> **EN:**
> Content must be at least 1024 tokens long to be cached (sum of all messages/blocks you're trying to cache). A simple "Hi there!" message won't meet this threshold, but if you duplicate that text 500 times, you'll have enough tokens to cache.

**VI:** Nội dung phải có độ dài tối thiểu 1024 token mới có thể được cache (tổng số token của tất cả các tin nhắn/block bạn muốn cache). Một tin nhắn đơn giản như "Hi there!" sẽ không đạt ngưỡng này, nhưng nếu bạn lặp lại đoạn văn bản đó 500 lần, bạn sẽ có đủ số token để cache.

> **EN:**
> The key to effective prompt caching is identifying the parts of your requests that stay consistent - usually your system prompts and tool definitions - and placing breakpoints strategically to maximize cache hits while minimizing reprocessing.

**VI:** Chìa khóa để sử dụng prompt caching hiệu quả là xác định những phần ít thay đổi trong request của bạn — thường là system prompt và tool definition — rồi đặt breakpoint một cách hợp lý nhằm tối đa hóa tỷ lệ trúng cache (cache hit) và giảm thiểu việc xử lý lại.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the theory, we are going to explore how prompt caching Claude actually works. The core idea of prompt caching is identical to what we discussed in the last video. We will make an initial request off to Claude. Claude is going to do some processing on that initial message, and then Claude is going to save all that work into a temporary cache. Then if we make a fault request at some future point in time and include the identical exact same message, rather than processing that message all over again, Claude is going to instead look into the cache, find the work that it had already saved, and load it up. Just to be clear, the work that be saved the cache does not persist forever. It is only stored there for five minutes. You're going to find prompt caching is most useful anytime that you are repeatedly sending the same content over to Claude again and again and again, because it really is this kind of two phase process. We have to make that initial request to write some data into the cache, and then only the follow up requests are going to be able to take advantage of that work that was done ahead of time. This caching system is not enabled by default with Claude. Instead, to turn

**VI [00:00]:** Giờ thì chúng ta đã hiểu về mặt lý thuyết, tiếp theo bạn sẽ tìm hiểu cách prompt caching trong Claude hoạt động thực tế. Ý tưởng cốt lõi của prompt caching giống hệt những gì đã trao đổi ở video trước. Bạn sẽ gửi một request ban đầu tới Claude. Claude sẽ thực hiện quá trình xử lý trên tin nhắn đầu tiên đó, rồi lưu toàn bộ kết quả xử lý vào một bộ nhớ cache tạm thời. Sau đó, nếu bạn gửi một request tiếp theo vào một thời điểm nào đó và đính kèm chính xác hoàn toàn cùng một nội dung tin nhắn đó, thay vì phải xử lý lại từ đầu, Claude sẽ tra cứu trong cache, tìm kết quả đã lưu sẵn và tải lên dùng lại. Cần lưu ý rõ là dữ liệu xử lý được lưu trong cache không tồn tại mãi mãi mà chỉ được giữ lại trong vòng 5 phút. Bạn sẽ thấy prompt caching hữu ích nhất mỗi khi cần gửi lặp đi lặp lại cùng một nội dung tới Claude nhiều lần, bởi cơ chế này thực chất là một quy trình gồm hai giai đoạn. Bạn phải gửi request ban đầu để ghi dữ liệu vào cache, và sau đó các request tiếp theo mới có thể tận dụng phần xử lý đã được thực hiện trước đó. Hệ thống cache này không được bật mặc định trong Claude. Thay vào đó, để bật

> **EN [01:03]:** on caching, we have to manually add a cache breakpoint to a block inside of one of our different messages. And I've showed an example of that on the right-hand side in this example user message. So all we have to do to turn on caching is put in that little cache control field. And there's a lot of rules around what that cache control thing actually does. But before we go into those rules and really explain what's going on, I want to give you a little tip here, something that's going to make your life a little bit easier. Throughout this course, we've been making use of a little shorthand for writing out text blocks very frequently. And I'm showing that on the left hand side. So this is a user message that is using the shorthand for defining a text block. If we have a user message that only has a little bit of text signed to it, we can assign a string directly to that content field. There is another way in which we can write out a text block, and I'm showing this alternative way of writing out a text block on the right-hand side. So the alternative method is to write out a content field, assign a list to it, and then side there put a dictionary that has a type of text and then a text field that contains your actual text. Now, we have not really been making

**VI [01:03]:** tính năng caching, bạn phải thêm thủ công một cache breakpoint vào một block bên trong một trong các tin nhắn của mình. Tôi đã minh họa điều đó ở phía bên phải trong ví dụ về tin nhắn người dùng (user message) này. Vì vậy, tất cả những gì bạn cần làm để bật caching là thêm trường cache control nhỏ này vào. Có khá nhiều quy tắc xoay quanh cách hoạt động thực sự của phần cache control đó. Nhưng trước khi đi sâu vào các quy tắc và giải thích chi tiết điều gì đang diễn ra, tôi muốn chia sẻ với bạn một mẹo nhỏ giúp mọi thứ dễ dàng hơn. Xuyên suốt khóa học này, chúng ta đã rất thường xuyên dùng một cách viết rút gọn (shorthand) cho các text block, như phần hiển thị ở bên trái. Đây là một user message đang dùng dạng rút gọn để định nghĩa text block: nếu user message chỉ chứa một đoạn văn bản đơn giản, bạn có thể gán trực tiếp một chuỗi ký tự vào trường content. Tuy nhiên, vẫn có một cách khác để viết text block, được hiển thị ở phía bên phải. Cách thay thế này là khai báo trường content, gán cho nó một danh sách (list), và bên trong đặt một dictionary có type là text cùng với trường text chứa nội dung văn bản thực tế của bạn. Cho đến giờ, chúng ta chưa thực sự sử dụng

> **EN [02:06]:** use of that long-hand form. But if you want to use cache control, we want to turn on this prompt caching feature, you have to write out these text fields in long form. So you can actually add on that cache control field. In other words, we have to write out cache control somewhere. And over here on the right-hand side, we have some place to put it. If we use the short form, there's no place for us to put it. When we add a breakpoint into a block, All the content in our entire request is going to be cached up to and including that breakpoint. So in this scenario, if we send in a request like this where the first block has a breakpoint, Claude is going to do some amount of work processing this text right here. And it's going to result in some amount of work done. Because this text block has a breakpoint, this work is going to be stored inside the cache. But this later work is after the breakpoint, so it's not going to be cache. If we then send a follow-up request later on, Claude is going to take a look into the cache and find that some work was already done for processing this very first block. So it's going to retrieve that work and use it to save itself a little bit of effort. One thing to keep in mind is that our follow-up request must have identical

**VI [02:06]:** dạng viết đầy đủ (long-hand) đó. Nhưng nếu muốn sử dụng cache control và bật tính năng prompt caching này, bạn bắt buộc phải viết các trường văn bản này theo dạng đầy đủ để có thể gắn thêm trường cache control vào. Nói cách khác, bạn phải có chỗ để khai báo cache control. Ở ví dụ bên phải, bạn có sẵn vị trí để đặt trường đó; còn nếu dùng dạng rút gọn, sẽ không có chỗ nào để thêm vào. Khi bạn thêm một breakpoint vào một block, toàn bộ nội dung trong cả request tính đến và bao gồm cả breakpoint đó sẽ được cache lại. Vì vậy trong tình huống này, nếu bạn gửi một request có breakpoint đặt ở block đầu tiên, Claude sẽ xử lý đoạn văn bản ở đây và tạo ra kết quả xử lý tương ứng. Do text block này có breakpoint nên kết quả xử lý đó sẽ được lưu vào cache. Ngược lại, phần xử lý phía sau nằm sau breakpoint nên sẽ không được cache. Khi bạn gửi một request tiếp theo sau đó, Claude sẽ kiểm tra cache, thấy rằng block đầu tiên này đã được xử lý sẵn rồi, nên sẽ lấy kết quả đó ra dùng lại để tiết kiệm công sức tính toán. Một điều bạn cần ghi nhớ là request tiếp theo phải có nội dung giống hệt nhau

> **EN [03:10]:** content inside of it all the way up to that breakpoint. So for example, if our initial text block right here that had a breakpoint, if we added in just the word, please do it. No longer is this content identical. And so this work would not have been used as out of the cache. Instead, Claude would reprocess this entire block and all the content before it. Cache breakpoints can span across multiple different messages and multiple different blocks. So for example, if we send in a user message and then an assistant and then another user, and the very last message here has a block with a breakpoint, Everything is going to be cached up to and including this block right here. So we'd imagine that the work that is done to process all three of those messages is going to be stored inside the cache. Then when we make our follow request later on, as long as everything up to and including that break point is identical, the work is going to be retrieved out of the cache. And again, we're going to save ourselves a little bit of effort. We are not restricted to adding cache points onto text blocks. We can also add them onto almost any other type of block, like an image block or a tool use or a tool result.

**VI [03:10]:** xuyên suốt cho đến tận breakpoint đó. Chẳng hạn, với text block ban đầu có gắn breakpoint này, nếu bạn chỉ cần thêm vào cụm từ "please do it", nội dung đó sẽ không còn giống hệt nữa. Khi đó, kết quả trong cache sẽ không được dùng lại, mà thay vào đó Claude sẽ phải xử lý lại toàn bộ block này cùng tất cả nội dung trước nó. Các cache breakpoint có thể trải dài qua nhiều tin nhắn và nhiều block khác nhau. Ví dụ, nếu bạn gửi một tin nhắn user, tiếp theo là một tin nhắn assistant, rồi lại một tin nhắn user nữa, và tin nhắn cuối cùng có một block gắn breakpoint, thì mọi thứ tính đến và bao gồm cả block này sẽ đều được cache. Bạn có thể hình dung toàn bộ kết quả xử lý cho cả ba tin nhắn đó sẽ được lưu vào trong cache. Sau đó, khi bạn gửi request tiếp theo, miễn là mọi thứ tính đến hết breakpoint đó giống hệt nhau, kết quả xử lý sẽ được lấy ra từ cache và một lần nữa giúp tiết kiệm đáng kể công sức xử lý. Ngoài ra, bạn không bị giới hạn chỉ được thêm cache breakpoint vào các text block, mà còn có thể gắn chúng lên hầu hết các loại block khác, chẳng hạn như image block, tool use hoặc tool result.

> **EN [04:11]:** We can also add these onto tool schemas and onto system prompts as well. And I've shown an example of both those on the right-hand side. You are very often going to enable caching for your tools and for your system prompt as well. Because it turns out that for most applications, not all, but for many applications, your system prompt and your list of tools don't end up changing. So these are excellent places to place a cache breakpoint. In total, we can apply a breakpoint to tool schemas, system prompts, and message blocks. Now, these are not three separate cache systems. And let me show you exactly what I mean by that. Whenever you add in tools, a system prompt, and messages, behind the scenes, these all get joined together when they are fed into Claude, and they get joined together in that particular order. It is first the tools, then a system prompt, and then your list of messages. So if you place a cache breakpoint on your very last tool, everything up to and including that last tool will be cached. But the system prompt and your list of messages will not be cached. So if we then make a follow request and we change that assistant message right there, toy fine. We're still

**VI [04:11]:** Chúng ta cũng có thể thêm các cache breakpoint này vào tool schema và system prompt, như hai ví dụ tôi minh họa ở phía bên phải. Thông thường, bạn sẽ rất hay bật caching cho cả các tool lẫn system prompt của mình. Bởi vì trên thực tế, đối với phần lớn ứng dụng — dù không phải tất cả — system prompt và danh sách tool thường không thay đổi, nên đây là những vị trí rất lý tưởng để đặt cache breakpoint. Tổng cộng, chúng ta có thể áp dụng breakpoint cho tool schema, system prompt và các khối tin nhắn. Tuy nhiên, đây không phải là ba hệ thống cache tách biệt. Hãy để tôi giải thích rõ hơn ý này. Mỗi khi bạn truyền vào các tool, system prompt và tin nhắn, ở phía sau hậu trường, tất cả chúng sẽ được ghép lại với nhau khi đưa vào Claude theo đúng thứ tự cụ thể đó: đầu tiên là các tool, tiếp theo là system prompt, và sau đó là danh sách tin nhắn của bạn. Vì vậy, nếu bạn đặt một cache breakpoint ở tool cuối cùng, mọi thứ tính đến hết tool cuối cùng đó sẽ được cache, còn system prompt và danh sách tin nhắn sẽ không được cache. Do đó, nếu sau đó chúng ta gửi một yêu cầu tiếp theo và thay đổi tin nhắn của assistant ngay tại đó thì hoàn toàn không sao cả. Chúng ta vẫn

> **EN [05:15]:** going to save ourselves a little bit of work because the list of tools was cash ahead of time. Last thing I want to mention very quickly is that we can add in multiple different cash breakpoints, up to four in total. So I might decide to add in a cash breakpoint at the last tool schema that I pass in, and then maybe I add in a cash breakpoint on this assistant message down here. If I then make a follow request and I change the user message down here, no problem. We're going to save ourselves the work of having to reprocess the entire list of tools and assistant prompt and user message as well. Likewise, if we change the first user message, well, then we're going to invalidate the cache for everything down here, but we'll still have the cache work for our list of tools.

**VI [05:15]:** tiết kiệm được một phần công xử lý vì danh sách tool đã được cache từ trước. Điều tiếp theo tôi muốn đề cập nhanh là chúng ta có thể thêm nhiều cache breakpoint khác nhau, tối đa lên đến bốn breakpoint. Vì vậy, tôi có thể chọn đặt một cache breakpoint ở tool schema cuối cùng được truyền vào, rồi đặt thêm một cache breakpoint nữa ở tin nhắn của assistant bên dưới này. Nếu sau đó tôi gửi một yêu cầu tiếp theo và thay đổi tin nhắn của người dùng ở bên dưới này thì cũng không vấn đề gì. Chúng ta sẽ không phải tốn công xử lý lại toàn bộ danh sách tool, prompt của assistant và cả tin nhắn của người dùng nữa. Tương tự, nếu chúng ta thay đổi tin nhắn người dùng đầu tiên, phần cache cho mọi thứ bên dưới sẽ bị vô hiệu hóa, nhưng cache cho danh sách tool vẫn hoạt động bình thường.

> **EN [05:54]:** So we are very often going to add in multiple different cache breakpoints if appropriate. We might decide to cache our entire list of tools and the system prompt and maybe some number of messages as well. Exactly where you place these different breakpoints really just comes down to your particular application. The very last thing I want to share with you is that there is a minimum content length for caching. So in order to cache some amount of content, we must cache at least 1,024 tokens. So on the top right-hand example, I've got a cache breakpoint on a message that has only the text high there. This is definitely not 1,024 tokens long, so this content would not be written to the cache. But if I took that text block and duplicated 500 times, now I've probably got greater than 1,024 tokens, so this entire list of different blocks would be cash.

**VI [05:54]:** Do đó, chúng ta sẽ rất thường xuyên thêm nhiều cache breakpoint khác nhau khi phù hợp. Chúng ta có thể chọn cache toàn bộ danh sách tool, system prompt và có thể cả một số lượng tin nhắn nhất định nữa. Việc đặt các breakpoint này ở chính xác vị trí nào hoàn toàn phụ thuộc vào ứng dụng cụ thể của bạn. Điều cuối cùng tôi muốn chia sẻ với bạn là có một độ dài nội dung tối thiểu để thực hiện caching. Cụ thể, để cache một lượng nội dung nào đó, chúng ta phải cache ít nhất 1.024 token. Trong ví dụ ở góc trên bên phải, tôi đặt một cache breakpoint cho một tin nhắn chỉ chứa đoạn văn bản "hi there". Đoạn này chắc chắn chưa tới 1.024 token, nên nội dung này sẽ không được ghi vào cache. Nhưng nếu tôi lấy khối văn bản đó và nhân bản lên 500 lần, lúc này có lẽ tôi đã có hơn 1.024 token, vì vậy toàn bộ danh sách các khối này sẽ được cache.
