# 8.5 — Prompt caching
**Tiêu đề (VI):** Prompt caching
- **Khóa học:** Building with the Claude API · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287772
- **Bản tiếng Anh nguyên gốc:** [`05-prompt-caching.en.md`](./05-prompt-caching.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching is a feature that speeds up Claude's responses and reduces the cost of text generation by reusing computational work from previous requests. Instead of throwing away all the processing work after each request, Claude can save and reuse it when you send similar content again.

**VI:** Prompt caching là tính năng giúp tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản bằng cách tái sử dụng kết quả tính toán từ các request trước đó. Thay vì loại bỏ toàn bộ công việc xử lý sau mỗi request, Claude có thể lưu lại và dùng lại khi bạn gửi tiếp nội dung tương tự.

## How Claude Normally Processes Requests
## Cách Claude xử lý request thông thường

> **EN:**
> To understand prompt caching, let's first look at what happens during a typical request without caching enabled.

**VI:** Để hiểu về prompt caching, trước tiên hãy xem điều gì xảy ra trong một request thông thường khi chưa bật tính năng caching.

> **EN:**
> When you send a message to Claude, it doesn't immediately start generating a response. Instead, Claude does a tremendous amount of preprocessing work on your input:

**VI:** Khi bạn gửi một tin nhắn cho Claude, nó không bắt đầu sinh phản hồi ngay lập tức. Thay vào đó, Claude thực hiện một lượng lớn công việc tiền xử lý trên dữ liệu đầu vào của bạn:

> **EN:**
> - Tokenizes the prompt into smaller pieces

**VI:** - Tách prompt thành các token nhỏ hơn

> **EN:**
> - Creates embeddings for each token

**VI:** - Tạo các embedding cho từng token

> **EN:**
> - Adds context based on surrounding text

**VI:** - Bổ sung ngữ cảnh dựa trên văn bản xung quanh

> **EN:**
> - Only then generates the actual output text

**VI:** - Sau đó mới thực sự sinh ra văn bản đầu ra

> **EN:**
> After sending you the response, Claude throws away all this computational work - the tokenization, embeddings, and context analysis all get discarded.

**VI:** Sau khi gửi phản hồi cho bạn, Claude sẽ loại bỏ toàn bộ kết quả tính toán này — quá trình tokenization, các embedding và phần phân tích ngữ cảnh đều bị bỏ đi.

## The Problem with Discarding Work
## Vấn đề khi loại bỏ kết quả xử lý

> **EN:**
> This becomes inefficient when you make follow-up requests that include the same content. For example, in a conversation where you're asking Claude to refine a summary of the same long text:

**VI:** Cách làm này trở nên kém hiệu quả khi bạn gửi các request tiếp theo có chứa cùng nội dung đó. Ví dụ, trong một cuộc hội thoại mà bạn yêu cầu Claude tinh chỉnh bản tóm tắt của cùng một đoạn văn bản dài:

> **EN:**
> Claude has to repeat all the same preprocessing work on content it just analyzed moments ago. As Claude might think to itself: "I just processed that message and threw away all the work I did - I could have reused it!"

**VI:** Claude phải lặp lại toàn bộ quá trình tiền xử lý y hệt trên nội dung mà nó vừa phân tích cách đó ít phút. Giống như Claude có thể tự nhủ: "Mình vừa xử lý tin nhắn đó xong rồi lại bỏ hết công sức đi — đáng lẽ mình đã có thể dùng lại nó!"

## How Prompt Caching Solves This
## Cách prompt caching giải quyết vấn đề này

> **EN:**
> Prompt caching changes this workflow by saving the preprocessing work instead of discarding it:

**VI:** Prompt caching thay đổi quy trình này bằng cách lưu lại kết quả tiền xử lý thay vì bỏ đi:

> **EN:**
> When you make an initial request, Claude performs all the usual preprocessing but stores the results in a cache instead of throwing them away. The cache acts like a lookup table that says "If I ever see this message again, I'll reuse this work I already did."

**VI:** Khi bạn gửi một request ban đầu, Claude thực hiện mọi bước tiền xử lý như bình thường nhưng lưu kết quả vào cache (bộ nhớ đệm) thay vì vứt bỏ. Cache hoạt động như một bảng tra cứu với nguyên tắc: "Nếu gặp lại tin nhắn này lần nữa, mình sẽ dùng lại phần việc đã làm trước đó."

## Key Benefits and Limitations
## Lợi ích chính và các giới hạn

> **EN:**
> Prompt caching offers several advantages:

**VI:** Prompt caching mang lại nhiều lợi ích:

> **EN:**
> - Faster responses: Requests using cached content execute more quickly

**VI:** - Phản hồi nhanh hơn: Các request sử dụng nội dung đã được cache sẽ thực thi nhanh hơn

> **EN:**
> - Lower costs: You pay less for the cached portions of your requests

**VI:** - Chi phí thấp hơn: Bạn trả ít phí hơn cho các phần được cache trong request

> **EN:**
> - Automatic optimization: The initial request writes to the cache, follow-up requests read from it

**VI:** - Tối ưu hóa tự động: Request đầu tiên ghi dữ liệu vào cache, các request tiếp theo đọc lại từ đó

> **EN:**
> However, there are important limitations to keep in mind:

**VI:** Tuy nhiên, có một số giới hạn quan trọng bạn cần lưu ý:

> **EN:**
> - Cache duration: Cached content only lives for one hour

**VI:** - Thời gian tồn tại của cache: Nội dung được cache chỉ tồn tại trong một giờ

> **EN:**
> - Limited use cases: Only beneficial when you're repeatedly sending the same content

**VI:** - Trường hợp sử dụng hạn chế: Chỉ mang lại lợi ích khi bạn gửi lặp đi lặp lại cùng một nội dung

> **EN:**
> - High frequency requirement: Most effective when the same content appears extremely frequently in your requests

**VI:** - Yêu cầu tần suất cao: Hiệu quả nhất khi cùng một nội dung xuất hiện với tần suất cực kỳ thường xuyên trong các request của bạn

> **EN:**
> Prompt caching works best for scenarios like document analysis workflows, where you're asking multiple questions about the same large document, or iterative editing tasks where the base content remains constant while you refine specific aspects.

**VI:** Prompt caching phát huy hiệu quả cao nhất trong các kịch bản như quy trình phân tích tài liệu — nơi bạn đặt nhiều câu hỏi về cùng một tài liệu lớn — hoặc các tác vụ chỉnh sửa lặp đi lặp lại trong đó phần nội dung nền giữ nguyên còn bạn chỉ tinh chỉnh một vài khía cạnh cụ thể.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next feature that we are going to focus on is prompt caching. Prompt caching is used to speed up Claude's response and decrease the cost of text generation. To help you understand how prompt caching works, we're going to walk through what happens inside of Claude during a typical request that we make without any kind of prompt caching enabled at all. So again, this is just a normal request. And we've already spoken a little bit about normal requests on the entire flow. But don't worry, this time, I'm going to add in a little bit of detail on what happens inside of Claude itself. As usual, everything begins with us sending a message off to Claude. And when Claude receives this message, before actually generating any output text at all, it does a tremendous amount of work on the input message.

**VI [00:00]:** Tính năng tiếp theo mà chúng ta sẽ tập trung tìm hiểu là prompt caching. Prompt caching được dùng để tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản. Để giúp bạn hiểu cách prompt caching hoạt động, chúng ta sẽ cùng xem bên trong Claude diễn ra điều gì trong một request thông thường khi hoàn toàn chưa bật prompt caching. Một lần nữa, đây chỉ là một request bình thường. Chúng ta đã nói sơ qua về toàn bộ luồng của một request bình thường trước đây rồi. Nhưng đừng lo, lần này tôi sẽ bổ sung thêm một chút chi tiết về những gì diễn ra bên trong chính Claude. Như thường lệ, mọi thứ bắt đầu khi chúng ta gửi một tin nhắn tới Claude. Và khi Claude nhận được tin nhắn này, trước khi thực sự sinh ra bất kỳ văn bản đầu ra nào, nó phải thực hiện một khối lượng công việc khổng lồ trên tin nhắn đầu vào đó.

> **EN [00:41]:** In other words, Claude is going to internally create a tremendous number of internal data structures and do a tremendous number of calculations solely on the input text. It will then eventually generate the output text using all that earlier work it did, and then send a response back to us in the form of some assistant message. After the response is sent off to us, Claude is going to then take the output text and the result of all those earlier calculations that were done on the input message and just throw them all into the trash. A way it all goes, we see all that work kind of go up in smoke entirely. Once Claude has gone through all that cleanup, it declares the world I am ready to process the next request. Now, let's imagine for a moment that after making this initial request, we then make a follow-up request. And in this follow-up request, let's just imagine that we are continuing this conversation. So we're going to attach a list of messages. The first one will be the exact same message we had sent in a moment ago, and then the assistant message response we got back, and then some new user message that we're going to attach just to further the conversation along. So we're going to take all these

**VI [00:41]:** Nói cách khác, Claude sẽ tạo ra rất nhiều cấu trúc dữ liệu nội bộ và thực hiện vô số phép tính chỉ riêng trên văn bản đầu vào. Sau đó, nó mới sinh ra văn bản đầu ra dựa trên toàn bộ phần việc đã làm trước đó, rồi gửi phản hồi lại cho chúng ta dưới dạng một assistant message (tin nhắn từ trợ lý). Sau khi phản hồi được gửi đi, Claude sẽ lấy văn bản đầu ra cùng kết quả của tất cả những phép tính trước đó trên tin nhắn đầu vào và ném tất cả vào thùng rác. Mọi thứ biến mất hoàn toàn, toàn bộ công sức đó coi như tan thành mây khói. Sau khi hoàn tất việc dọn dẹp đó, Claude tuyên bố với thế giới rằng tôi đã sẵn sàng xử lý request tiếp theo. Bây giờ, hãy thử tưởng tượng rằng sau khi gửi request ban đầu này, chúng ta gửi tiếp một request nữa. Trong request tiếp theo này, giả sử chúng ta đang tiếp tục cuộc hội thoại đó. Vì vậy, chúng ta sẽ đính kèm một danh sách các tin nhắn. Tin nhắn đầu tiên chính là tin nhắn y hệt mà chúng ta vừa gửi cách đó ít phút, tiếp theo là phản hồi assistant message mà chúng ta nhận được, và sau đó là một user message (tin nhắn từ người dùng) mới để tiếp tục cuộc trò chuyện. Vậy là chúng ta sẽ gửi toàn bộ những

> **EN [01:45]:** messages and send them into Claude. And internally, Claude is probably going to be a little bit frustrated when it sees that first message. Because Claude is going to see that first message and think to itself, of course, isn't quite what happens. We can imagine this is kind of what's going on behind the scenes. Claude is going to see that first message and say, I just saw this message. I just did so much work to process it. And then I threw away all those calculations. And Claude is going to think to itself, I really wish I could reuse all that work that I did just 10 seconds ago and threw away. If Claude had saved that work that it threw away just a moment ago, it would probably be able to send us back a response much more quickly because it doesn't have to repeat all that work. So now that we have seen this problem, let's think of some possible way to solve it. Well, here's one possible way that we could handle this problem. Maybe we could say that whenever we make an initial request off to Claude, and Claude goes through all that initial work on our user message that we are sending in, rather than taking the results of all that analysis and throwing into the trash, maybe we could instead cache

**VI [01:45]:** tin nhắn này vào Claude. Và bên trong, có lẽ Claude sẽ hơi bực một chút khi nhìn thấy tin nhắn đầu tiên đó. Bởi vì Claude sẽ thấy tin nhắn đầu tiên và tự nhủ — tất nhiên thực tế không hẳn diễn ra đúng như vậy, chúng ta chỉ hình dung đây là những gì xảy ra phía sau hậu trường — Claude sẽ nhìn thấy tin nhắn đầu tiên và nói: mình vừa mới thấy tin nhắn này xong. Mình vừa tốn bao nhiêu công sức để xử lý nó. Rồi mình lại vứt bỏ hết toàn bộ các phép tính đó. Và Claude sẽ nghĩ thầm: ước gì mình có thể dùng lại toàn bộ công việc mà mình vừa làm cách đây 10 giây rồi lỡ vứt đi mất. Nếu Claude lưu lại phần việc vừa vứt đi đó, có lẽ nó đã có thể gửi phản hồi lại cho chúng ta nhanh hơn nhiều vì không phải lặp lại toàn bộ công việc kia nữa. Vậy là sau khi thấy rõ vấn đề này, hãy cùng nghĩ xem có cách nào để giải quyết không. Đây là một hướng khả thi để xử lý vấn đề đó. Có lẽ chúng ta có thể quy định rằng mỗi khi gửi một request ban đầu tới Claude và Claude hoàn thành toàn bộ phần xử lý ban đầu trên user message gửi vào, thay vì đem kết quả phân tích đó vứt vào thùng rác, chúng ta có thể cache

> **EN [02:49]:** all that work or put it into some temporary data store. Then if we ever make a follow-up request and we include the exact same input user message, Claude could go into its cache and say, hey, I just saw this exact same message a moment ago and I saved the work of all the analysis around that particular message. So rather than re-analyze the message again, it could reuse all the work that it did previously. And hopefully this would dramatically speed up the process of generating some out of text because again, we are reusing some work that we had already done. This idea of saving some work from request to be used later on is exactly what prompt caching is all about. So let's come back in just a moment and we're going to walk through some of the implementation details of prompt caching and really understand how it is implemented by Claude.

**VI [02:49]:** toàn bộ phần việc đó hoặc lưu nó vào một vùng lưu trữ dữ liệu tạm thời nào đó. Sau đó, nếu chúng ta gửi một request tiếp theo có chứa chính xác cùng user message đầu vào đó, Claude có thể tìm vào cache của mình và nói: này, mình vừa thấy đúng tin nhắn này cách đây một lúc và mình đã lưu lại toàn bộ kết quả phân tích xoay quanh tin nhắn đó rồi. Thế nên thay vì phải phân tích lại tin nhắn từ đầu, nó có thể dùng lại toàn bộ phần việc đã làm trước đó. Và hy vọng rằng điều này sẽ đẩy nhanh đáng kể quá trình sinh văn bản đầu ra vì một lần nữa, chúng ta đang tái sử dụng phần việc đã thực hiện sẵn. Ý tưởng lưu lại một phần công việc từ request để dùng lại về sau chính là cốt lõi của prompt caching. Vậy hãy quay lại ngay sau đây để chúng ta đi sâu vào một số chi tiết triển khai của prompt caching và thực sự hiểu cách Claude hiện thực hóa tính năng này.
