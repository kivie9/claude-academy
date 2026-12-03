# 7.6 — Rules of prompt caching
**Tiêu đề (VI):** Các quy tắc của prompt caching
- **Khóa học:** Claude with Amazon Bedrock · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276785
- **Bản tiếng Anh nguyên gốc:** [`06-rules-of-prompt-caching.en.md`](./06-rules-of-prompt-caching.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching in Claude works by storing the computational work done on messages so it can be reused in follow-up requests. This makes subsequent requests both cheaper and faster to execute, but only when you're repeatedly sending the same content.

**VI:** Prompt caching trong Claude hoạt động bằng cách lưu lại kết quả tính toán đã thực hiện trên các tin nhắn để tái sử dụng cho những request tiếp theo. Điều này giúp các request sau đó vừa tiết kiệm chi phí hơn vừa thực thi nhanh hơn, nhưng chỉ có tác dụng khi bạn gửi lặp lại cùng một nội dung.

> **EN:**
> The process follows a two-phase pattern: the initial request writes to the cache, and follow-up requests can read from it. The cache only lives for 5 minutes, so this feature is most useful when you're sending the same content repeatedly within a short timeframe.

**VI:** Quy trình này diễn ra theo mô hình hai giai đoạn: request ban đầu sẽ ghi dữ liệu vào cache, còn các request tiếp theo có thể đọc từ cache đó. Cache chỉ tồn tại trong 5 phút, vì vậy tính năng này hữu ích nhất khi bạn gửi lặp lại cùng một nội dung trong một khoảng thời gian ngắn.

## Cache Points
## Các Cache Point

> **EN:**
> Prompt caching isn't enabled automatically - you need to manually add cache point message parts to control what gets cached. Cache points tell Claude to cache all the work done for everything before that point in your message.

**VI:** Prompt caching không được bật tự động — bạn cần tự thêm các thành phần tin nhắn dạng cache point (điểm lưu cache) để kiểm soát phần nội dung nào được cache. Cache point cho Claude biết cần lưu vào cache toàn bộ kết quả xử lý của mọi nội dung đứng trước điểm đó trong tin nhắn của bạn.

> **EN:**
> Here's how you add a cache point to a user message:

**VI:** Dưới đây là cách bạn thêm một cache point vào tin nhắn của user:

```
user_message = {
  "role": "user",
  "content": [
    {"text": ""},
    {"cachePoint": {"type": "default"}}
  ]
}
```

> **EN:**
> The key rule is that work done for everything before the cache point will be cached, but anything after the cache point won't be stored in the cache.

**VI:** Quy tắc cốt lõi là kết quả xử lý của mọi nội dung đứng trước cache point sẽ được lưu vào cache, còn bất kỳ nội dung nào đứng sau cache point sẽ không được lưu.

## How Cache Points Work
## Cách hoạt động của Cache Point

> **EN:**
> When you make an initial request with a cache point, Claude processes all the content and stores the work done up to that cache point. On follow-up requests, if the content before the cache point is identical, Claude reads the previously processed work from cache instead of reprocessing it.

**VI:** Khi bạn gửi một request ban đầu có chứa cache point, Claude sẽ xử lý toàn bộ nội dung và lưu lại kết quả xử lý tính đến cache point đó. Ở các request tiếp theo, nếu nội dung trước cache point hoàn toàn giống nhau, Claude sẽ đọc kết quả đã xử lý trước đó từ cache thay vì xử lý lại từ đầu.

> **EN:**
> The cache will only be used if the content before the cache point is completely identical. Even small changes like adding "Please" to the beginning of your prompt will prevent cache usage, forcing Claude to process everything from scratch.

**VI:** Cache chỉ được sử dụng khi nội dung trước cache point giống hệt hoàn toàn. Ngay cả những thay đổi nhỏ như thêm "Please" vào đầu prompt cũng sẽ khiến cache không thể sử dụng được, buộc Claude phải xử lý lại mọi thứ từ đầu.

## Caching Across Messages
## Caching xuyên suốt nhiều tin nhắn

> **EN:**
> Cache points can span multiple messages and even include assistant messages. This means you can cache entire conversation histories up to a certain point.

**VI:** Cache point có thể bao phủ nhiều tin nhắn và thậm chí bao gồm cả các tin nhắn của assistant. Điều này có nghĩa là bạn có thể cache toàn bộ lịch sử hội thoại tính đến một điểm nhất định.

> **EN:**
> For example, you might have a conversation with a user message, assistant response, and another user message, with a cache point at the end. All the processing work for that entire conversation thread gets cached and can be reused.

**VI:** Ví dụ, bạn có thể có một cuộc hội thoại gồm một tin nhắn của user, phản hồi của assistant và một tin nhắn khác của user, với một cache point đặt ở cuối. Toàn bộ kết quả xử lý cho cả chuỗi hội thoại đó sẽ được lưu vào cache và có thể tái sử dụng.

## Minimum Content Length
## Độ dài nội dung tối thiểu

> **EN:**
> Content must be at least 1024 tokens long to be cached. This is the sum of all messages and parts you're trying to cache before the cache point.

**VI:** Nội dung phải dài tối thiểu 1024 token mới có thể được cache. Đây là tổng số token của tất cả tin nhắn và các thành phần trước cache point mà bạn muốn lưu vào cache.

> **EN:**
> A simple "Hi there!" message won't meet the 1024 token minimum, so nothing gets cached. But if you repeat "Hi there!" 500 times, that would exceed 1024 tokens and qualify for caching.

**VI:** Một tin nhắn đơn giản như "Hi there!" sẽ không đạt mức tối thiểu 1024 token, nên sẽ không có gì được cache. Nhưng nếu bạn lặp lại "Hi there!" 500 lần, độ dài sẽ vượt quá 1024 token và đủ điều kiện để cache.

## Cache Point Locations
## Vị trí đặt Cache Point

> **EN:**
> Cache points aren't restricted to user messages. You can add them to system prompts and tool definitions, which are actually the most common caching opportunities.

**VI:** Cache point không chỉ giới hạn trong tin nhắn của user. Bạn có thể thêm chúng vào system prompt và các định nghĩa tool — thực tế đây mới là những trường hợp phổ biến nhất để áp dụng caching.

> **EN:**
> For tool definitions:

**VI:** Đối với định nghĩa tool:

```
tools = [
  {"toolSpec": add_duration_to_datetime_schema},
  {"toolSpec": get_current_datetime_schema},
  {"cachePoint": {"type": "default"}}
]
```

> **EN:**
> For system prompts:

**VI:** Đối với system prompt:

```
system = [
  {"text": "You are a senior software..."},
  {"cachePoint": {"type": "default"}}
]
```

> **EN:**
> These are the most valuable caching opportunities because system prompts and tool lists rarely change between requests, making them perfect candidates for caching.

**VI:** Đây là những cơ hội caching mang lại nhiều giá trị nhất vì system prompt và danh sách tool hiếm khi thay đổi giữa các request, khiến chúng trở thành lựa chọn lý tưởng để cache.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Now that we understand the theory, we are going to explore how prompt caching with Claude actually works. The core idea of prompt caching is identical to what we discussed in the last video. We will make an initial request off to Claude. Claude is going to do some processing on that initial message, and then Claude is going to save all that work into a temporary cache. Then if we make a follow-up request at some future point in time, and include the identical exact same message, rather than processing that message all over again, Claude is going to instead look into the cache, find the work that it had already saved, and load it up. Just to be clear, the work that we saved the cache does not persist forever.

**VI [00:00]:** Sau khi đã nắm được phần lý thuyết, chúng ta sẽ tìm hiểu cách prompt caching hoạt động thực tế với Claude. Ý tưởng cốt lõi của prompt caching hoàn toàn giống với những gì chúng ta đã thảo luận ở video trước. Bạn gửi một request ban đầu đến Claude. Claude sẽ thực hiện xử lý trên tin nhắn ban đầu đó, rồi lưu toàn bộ kết quả xử lý vào một bộ nhớ cache tạm thời. Sau đó, nếu bạn gửi một request tiếp theo tại một thời điểm nào đó và vẫn gửi kèm chính xác cùng một tin nhắn y hệt như vậy, thay vì phải xử lý lại toàn bộ tin nhắn đó từ đầu, Claude sẽ tra cứu trong cache, tìm lại kết quả đã lưu sẵn và nạp lên dùng lại. Cần lưu ý rõ rằng phần kết quả đã lưu vào cache này không tồn tại mãi mãi.

> **EN [00:38]:** It is only stored there for five minutes. You're going to find prompt caching is most useful anytime that you are repeatedly sending the same content over to Claude again and again and again, because it really is this kind of two-phase process. We have to make that initial request to write some data into the cache, and then only the follow-up requests are going to be able to take advantage of that work that was done ahead of time. To enable and control prompt caching, we are going to make use of a new type of message part called a cache point. So by default, there is no prompt caching enabled with Claude. We have to add in these additional new types of parts into our different messages. You might recall that we have other types of parts we've already discussed, like a text part and an image part and so on. So this is just yet another type of message part that we're going to need to understand.

**VI [00:38]:** Nó chỉ được lưu trong đó 5 phút thôi. Bạn sẽ thấy prompt caching hữu ích nhất mỗi khi bạn gửi lặp đi lặp lại cùng một nội dung cho Claude hết lần này đến lần khác, vì đây thực chất là một quy trình gồm hai giai đoạn. Bạn phải gửi request ban đầu để ghi dữ liệu vào cache, và sau đó các request tiếp theo mới có thể tận dụng kết quả đã được xử lý trước đó. Để bật và kiểm soát prompt caching, bạn sẽ sử dụng một loại thành phần tin nhắn mới gọi là cache point. Mặc định, Claude không bật sẵn prompt caching. Bạn phải tự thêm loại thành phần mới này vào các tin nhắn của mình. Có thể bạn còn nhớ những loại thành phần khác mà chúng ta đã từng đề cập, như thành phần văn bản (text part), thành phần hình ảnh (image part), v.v. Vậy thì đây cũng chỉ là một loại thành phần tin nhắn nữa mà bạn cần nắm rõ.

> **EN [01:23]:** When we include a cache point inside of a message, we are telling Claude that we want to cache all the work that is done for all the text up to that point inside of our message. Now that's really confusing to hear in just plain words. So let me as usual show you a quick diagram here. All right, so let's imagine we have an initial request we send off to Claude. We have a text part, then a cache point, and then another text part. As usual, because this is an initial request, Claude is going to go through some amount of work that is done to process the first text part and the second text part. And we're going to visualize that with this box right here and this box right here. Because we put the cache point in between these two parts, everything before this cache point is going to be cached. So in other words, this work right here, it's going to be cached. But everything after the cache point, in other words, this right here is not going to be stored in cache. If we then make a follow up request where that initial text part is identical to the one we had sent previously.

**VI [01:23]:** Khi bạn đưa một cache point vào bên trong tin nhắn, bạn đang báo cho Claude biết rằng bạn muốn lưu vào cache toàn bộ kết quả xử lý của tất cả phần văn bản tính đến điểm đó trong tin nhắn. Nghe mô tả suông thế này khá rối, nên như thường lệ, để mình minh họa nhanh cho bạn bằng một sơ đồ. Giả sử bạn gửi một request ban đầu tới Claude gồm một text part, tiếp theo là một cache point, rồi đến một text part khác. Như bình thường, vì đây là request đầu tiên nên Claude sẽ tốn công xử lý cả text part thứ nhất lẫn text part thứ hai. Chúng ta sẽ hình dung phần công việc đó bằng ô này và ô này. Vì bạn đặt cache point ở giữa hai phần này nên mọi thứ đứng trước cache point sẽ được lưu vào cache. Nói cách khác, phần xử lý ở đây sẽ được cache lại. Ngược lại, mọi thứ đứng sau cache point, tức là phần ở đây, sẽ không được lưu vào cache. Sau đó, nếu bạn gửi một request tiếp theo trong đó text part ban đầu giống hệt với nội dung bạn đã gửi trước đó...

> **EN [02:21]:** So here's that same exact text part right here that is above the cache point, rather than trying to process that chunk of text again, Claude is going to see if it already has something stored inside the cache. In this case, it does. So it's going to reuse this bit right here. Claude is not going to look into the cache to see if it has already processed these other text parts previously, because they are all listed after this cache point. Now a key point to understand here is that the caching system is only going to work if everything before the cache point is identical. So in this case, before the cache point, I have one text part that says exactly summarize this long text and then whatever text we want to summarize.

**VI [02:21]:** ...thì đây là chính xác text part đó nằm phía trên cache point. Thay vì cố xử lý lại đoạn văn bản đó lần nữa, Claude sẽ kiểm tra xem trong cache đã có sẵn dữ liệu lưu trữ chưa. Trong trường hợp này là có, nên nó sẽ tái sử dụng phần kết quả ngay tại đây. Claude sẽ không tìm trong cache xem các text part khác đã từng được xử lý hay chưa, vì tất cả chúng đều nằm sau cache point. Một điểm mấu chốt bạn cần hiểu ở đây là hệ thống caching chỉ hoạt động khi mọi thứ đứng trước cache point đều giống hệt nhau. Chẳng hạn trong ví dụ này, trước cache point có một text part ghi chính xác là hãy tóm tắt đoạn văn bản dài này và theo sau là nội dung văn bản cần tóm tắt.

> **EN [02:59]:** If we instead made a follow up request, where the text part was slightly different, if it said something like, please summarize this long text. Well, this text part is now different. So Claude would not attempt to use this cached work that it had previously generated. Instead, Claude is going to ignore the cache and generate a new analysis or go through all the work once again on this brand new text part that it has not seen previously. The next thing to understand is that cache points are not limited to just one single message or one single text part. They can use to store work that is done on multiple different messages, multiple different parts, even assistant messages. For example, if we make an initial request like the one you see right here, where we have our cache point all the way down here at the bottom, Claude is going to process all the different text parts across all the messages before it. We're going to get some intermediate work like what you see. And then Claude is going to cache all that over here.

**VI [02:59]:** Nếu thay vào đó bạn gửi một request tiếp theo mà text part chỉ khác đi một chút, ví dụ thêm chữ "please" thành "please summarize this long text", thì text part này lúc này đã khác rồi. Vì vậy Claude sẽ không sử dụng kết quả đã cache mà nó tạo ra trước đó nữa. Thay vào đó, Claude sẽ bỏ qua cache và thực hiện phân tích mới hoặc xử lý lại toàn bộ từ đầu trên text part hoàn toàn mới mà nó chưa từng thấy này. Điều tiếp theo bạn cần nắm là cache point không bị giới hạn trong chỉ một tin nhắn đơn lẻ hay một text part duy nhất. Chúng có thể được dùng để lưu kết quả xử lý trên nhiều tin nhắn khác nhau, nhiều thành phần khác nhau, kể cả các tin nhắn của assistant. Ví dụ, nếu bạn gửi một request ban đầu như hình bạn thấy ở đây, với cache point đặt tận phía dưới cùng, Claude sẽ xử lý tất cả các text part trải dài qua toàn bộ các tin nhắn đứng trước đó. Chúng ta sẽ có các kết quả xử lý trung gian như thế này, và rồi Claude sẽ lưu toàn bộ phần đó vào cache.

> **EN [03:52]:** Then if we make another follow up message with the exact same text parts across all the different user message, assistant message, user message, we're going to reuse this cache. So here's our follow request. Again, we have everything identical before the cache point. We're going to reuse all that work we had done ahead of time. Before we move on, there are two other very quick ideas I want to share with you around prompt caching. First, there is a minimum amount of content required for Claude to cache its work. There must be at least 1024 tokens worth of content before a cache point in order for Claude to actually cache its work. So in the first example up here, the only content we have before the cache point is a single text message of Haiku. That is definitely not 1024 tokens long.

**VI [03:52]:** Rồi nếu bạn gửi tiếp một tin nhắn khác với các text part giống hệt nhau xuyên suốt tin nhắn của user, tin nhắn của assistant và tin nhắn của user, bạn sẽ tái sử dụng được cache này. Đây là request tiếp theo của bạn. Một lần nữa, mọi thứ trước cache point đều giống hệt, nên bạn sẽ dùng lại được toàn bộ công việc đã xử lý trước đó. Trước khi đi tiếp, có hai ý nhỏ rất nhanh nữa mà mình muốn chia sẻ với bạn về prompt caching. Thứ nhất, Claude yêu cầu một lượng nội dung tối thiểu để thực hiện lưu cache. Phải có ít nhất 1024 token nội dung nằm trước cache point thì Claude mới thực sự cache kết quả xử lý. Vì vậy, trong ví dụ đầu tiên ở trên, nội dung duy nhất nằm trước cache point chỉ là một tin nhắn văn bản đơn lẻ ghi Haiku. Chắc chắn đoạn đó không dài tới 1024 token.

> **EN [04:37]:** So in this case, that we are not going to write anything to cache. But down here, if I've got Haiku, Haiku, Haiku repeated 500 times or so, that is probably going to be greater than 1024 tokens worth of content. So all the different text parts right here, the result of processing all them is going to be cached, and we can make use of that cache on follow-up requests. The other big item that I want you to be aware of around prompt caching is that we are not limited to just caching message parts. We can also put in cache points on tool definition lists, so the actual list of schemas we pass in, and we can also provide cache points on system prompts as well. So for example, when we pass in a list of tools, the actual tool specs where we write out all that JSON can end up being rather long, and they count towards our token budget for any given request. So when we pass in our list of tools, we might put in all of our different JSON schema specs, and then a cache point right after it.

**VI [04:37]:** Vì vậy trong trường hợp này, chúng ta sẽ không ghi bất kỳ nội dung nào vào cache. Nhưng ở phía dưới đây, nếu tôi có chuỗi Haiku, Haiku, Haiku lặp lại khoảng 500 lần, phần nội dung đó có lẽ sẽ vượt quá 1024 token. Khi đó, kết quả xử lý của tất cả các phần văn bản khác nhau ở đây sẽ được đưa vào cache, và chúng ta có thể tái sử dụng cache này trong các request tiếp theo. Một điều quan trọng khác về prompt caching mà tôi muốn bạn nắm rõ là chúng ta không chỉ bị giới hạn ở việc cache các phần của message. Chúng ta còn có thể đặt các cache point cho danh sách định nghĩa tool — tức là danh sách schema thực tế mà chúng ta truyền vào — cũng như đặt cache point cho cả system prompt. Ví dụ, khi truyền vào một danh sách tool, phần đặc tả tool thực tế với toàn bộ mã JSON có thể trở nên khá dài và chúng đều được tính vào ngân sách token của mỗi request. Vì vậy, khi truyền danh sách tool, chúng ta có thể đưa vào tất cả các đặc tả JSON schema khác nhau, rồi đặt một cache point ngay sau đó.

> **EN [05:31]:** The same thing can be done for a system message as well. We can pass in a text part that includes the actual system prompt that we want to cache, and then right after that a cache point. Now even though I'm tossing this idea of caching the tool schemas and system prompts towards the end of this video, this actually ends up being one of the more common locations where you are going to implement prompt caching. Because in reality, it's rather rare that we are going to change our list of tools or even the system prompt between requests. So because we are going to very often make the same request with the same exact list of tools and system prompt, you're very often going to want to put in cache points.

**VI [05:31]:** Chúng ta cũng có thể làm điều tương tự đối với system message. Chúng ta có thể truyền vào một phần văn bản chứa system prompt thực tế muốn cache, và ngay sau đó là một cache point. Mặc dù tôi nhắc đến ý tưởng cache tool schema và system prompt ở gần cuối video này, nhưng trên thực tế đây lại là một trong những chỗ phổ biến nhất để bạn triển khai prompt caching. Bởi vì trong thực tế, việc thay đổi danh sách tool hay thậm chí là system prompt giữa các request là khá hiếm. Vì chúng ta rất thường xuyên thực hiện các request với cùng một danh sách tool và system prompt giống hệt nhau, nên bạn sẽ rất thường xuyên muốn đặt cache point ở những vị trí này.

> **EN [06:08]:** All right, so now that we understand all this theory around prompt caching, it's time to actually get our hands dirty by writing out some code. Let's come back in the next video and test out prompt caching inside of a Jupyter notebook.

**VI [06:08]:** Được rồi, giờ khi đã nắm vững toàn bộ phần lý thuyết về prompt caching, đã đến lúc bắt tay vào thực hành bằng cách viết code thực tế. Hãy cùng quay lại trong video tiếp theo và thử nghiệm prompt caching bên trong một Jupyter notebook nhé.
