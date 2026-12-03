# 8.5 — Prompt caching
**Tiêu đề (VI):** Prompt caching
- **Khóa học:** Claude on Google Cloud · **Chương 8:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289196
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
> When you send a message to Claude, it doesn't immediately start generating a response. Instead, Claude performs extensive preprocessing work on your input:

**VI:** Khi bạn gửi một tin nhắn cho Claude, mô hình không bắt đầu tạo câu trả lời ngay lập tức. Thay vào đó, Claude thực hiện rất nhiều bước tiền xử lý trên dữ liệu đầu vào của bạn:

> **EN:**
> - Tokenizes the prompt (breaks text into smaller units)

**VI:** - Tách prompt thành các token (chia văn bản thành các đơn vị nhỏ hơn)

> **EN:**
> - Creates embeddings for each token (mathematical representations)

**VI:** - Tạo các embedding cho từng token (biểu diễn toán học)

> **EN:**
> - Adds context based on surrounding text

**VI:** - Bổ sung ngữ cảnh dựa trên văn bản xung quanh

> **EN:**
> - Only then generates the actual output text

**VI:** - Sau đó mới thực sự sinh ra văn bản đầu ra

> **EN:**
> After sending you the response, Claude discards all this computational work. Everything gets thrown away, and Claude declares itself ready for the next request.

**VI:** Sau khi gửi phản hồi cho bạn, Claude hủy bỏ toàn bộ kết quả tính toán này. Mọi thứ đều bị loại bỏ, và Claude chuyển sang trạng thái sẵn sàng cho yêu cầu tiếp theo.

## The Problem with Repeated Content
## Vấn đề với nội dung lặp lại

> **EN:**
> Here's where things get inefficient. Imagine you're having a conversation with Claude, so your follow-up request includes:

**VI:** Đây chính là chỗ khiến quy trình trở nên kém hiệu quả. Hãy hình dung bạn đang trò chuyện với Claude, nên yêu cầu tiếp theo của bạn sẽ bao gồm:

> **EN:**
> - The same original user message from before

**VI:** - Chính tin nhắn người dùng ban đầu lúc trước

> **EN:**
> - Claude's previous response

**VI:** - Phản hồi trước đó của Claude

> **EN:**
> - Your new follow-up message

**VI:** - Tin nhắn nối tiếp mới của bạn

> **EN:**
> Claude has to reprocess that original message all over again, even though it just analyzed the exact same content moments earlier. As Claude might think: "I just processed that message and threw away all the work I did. I could have reused it!"

**VI:** Claude phải xử lý lại toàn bộ tin nhắn ban đầu đó từ đầu, dù chỉ vài khoảnh khắc trước nó vừa phân tích chính xác nội dung đó xong. Có thể hình dung Claude sẽ nghĩ: "Mình vừa mới xử lý tin nhắn đó rồi vứt bỏ hết công sức vừa làm. Đáng lẽ mình đã có thể tái sử dụng nó!"

## How Prompt Caching Solves This
## Cách prompt caching giải quyết vấn đề này

> **EN:**
> Prompt caching changes this wasteful process. Instead of discarding the preprocessing work, Claude saves it in a cache.

**VI:** Prompt caching thay đổi quy trình lãng phí này. Thay vì hủy bỏ kết quả tiền xử lý, Claude lưu chúng lại vào bộ nhớ đệm (cache).

> **EN:**
> Here's how it works:

**VI:** Cách hoạt động như sau:

> **EN:**
> - Initial request: Claude processes your message and writes the computational work to a cache

**VI:** - Yêu cầu ban đầu: Claude xử lý tin nhắn của bạn và ghi kết quả tính toán vào cache

> **EN:**
> - Follow-up requests: When Claude sees the same content again, it reads the previously processed work from the cache instead of starting over

**VI:** - Các yêu cầu tiếp theo: Khi gặp lại cùng nội dung đó, Claude đọc kết quả đã xử lý trước đó từ cache thay vì phải làm lại từ đầu

> **EN:**
> The cache acts like a lookup table: "If I ever see this message again, I'll reuse this work I already did."

**VI:** Cache hoạt động giống như một bảng tra cứu: "Nếu tôi từng gặp lại tin nhắn này, tôi sẽ tái sử dụng phần việc mình đã làm."

## Key Benefits and Limitations
## Lợi ích chính và các giới hạn

> **EN:**
> Prompt caching offers several advantages:

**VI:** Prompt caching mang lại nhiều lợi ích:

> **EN:**
> - Faster responses: Requests using cached content execute more quickly

**VI:** - Phản hồi nhanh hơn: Các request sử dụng nội dung đã được cache sẽ thực thi nhanh hơn

> **EN:**
> - Lower costs: You pay less for processing that reuses cached work

**VI:** - Chi phí thấp hơn: Bạn trả ít phí hơn cho phần xử lý tái sử dụng kết quả đã được cache

> **EN:**
> - Automatic optimization: The initial request writes to cache, follow-up requests read from it

**VI:** - Tối ưu hóa tự động: Yêu cầu ban đầu ghi vào cache, các yêu cầu tiếp theo đọc lại từ đó

> **EN:**
> However, there are important limitations to keep in mind:

**VI:** Tuy nhiên, có một số giới hạn quan trọng bạn cần lưu ý:

> **EN:**
> - Short lifespan: Cache only lives for 5 minutes

**VI:** - Thời gian tồn tại ngắn: Cache chỉ tồn tại trong 5 phút

> **EN:**
> - Exact matches required: Only useful when you're repeatedly sending the same content

**VI:** - Yêu cầu khớp chính xác: Chỉ hữu ích khi bạn gửi lặp đi lặp lại cùng một nội dung

> **EN:**
> - Common use case: This happens extremely frequently in conversational applications and document analysis workflows

**VI:** - Trường hợp sử dụng phổ biến: Tình huống này xảy ra cực kỳ thường xuyên trong các ứng dụng hội thoại và quy trình phân tích tài liệu

> **EN:**
> Prompt caching is particularly valuable for applications where users frequently reference the same documents, continue conversations, or iterate on similar prompts within a short timeframe.

**VI:** Prompt caching đặc biệt giá trị đối với những ứng dụng mà người dùng thường xuyên tham chiếu đến cùng một tài liệu, tiếp tục các cuộc hội thoại hoặc tinh chỉnh lặp lại trên các prompt tương tự trong một khoảng thời gian ngắn.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next feature that we are going to focus on is prompt caching. Prompt caching is used to speed up Claude's response and decrease the cost of text generation. To help you understand how prompt caching works, we're going to walk through what happens inside of Claude during a typical request that we make without any kind of prompt caching enabled at all. So again, this is just a normal request. And we've already spoken a little bit about normal requests on the entire flow. But don't worry, this time, I'm going to add in a little bit of detail on what happens inside of Claude itself. As usual, everything begins with us sending a message off to Claude. And when Claude receives this message, before actually generating any output text at all, it does a tremendous amount of work on the input message.

**VI [00:00]:** Tính năng tiếp theo mà chúng ta sẽ tập trung tìm hiểu là prompt caching. Prompt caching được dùng để tăng tốc phản hồi của Claude và giảm chi phí sinh văn bản. Để giúp bạn hiểu cách prompt caching hoạt động, chúng ta sẽ cùng xem bên trong Claude diễn ra điều gì trong một request thông thường khi hoàn toàn chưa bật prompt caching. Một lần nữa, đây chỉ là một request bình thường. Chúng ta đã nói sơ qua về toàn bộ luồng của một request bình thường trước đây rồi. Nhưng đừng lo, lần này tôi sẽ bổ sung thêm một chút chi tiết về những gì diễn ra bên trong chính Claude. Như thường lệ, mọi thứ bắt đầu khi chúng ta gửi một tin nhắn tới Claude. Và khi Claude nhận được tin nhắn này, trước khi thực sự sinh ra bất kỳ văn bản đầu ra nào, nó phải thực hiện một khối lượng công việc khổng lồ trên tin nhắn đầu vào đó.

> **EN [00:41]:** In other words, Claude is going to internally create a tremendous number of internal data structures and do a tremendous number of calculations solely on the input text. It will then eventually generate the output text using all that earlier work it did, and then send a response back to us in the form of some assistant message. After the response is sent off to us, Claude is going to then take the output text and the result of all those earlier calculations that were done on the input message and just throw them all into the trash. A way it all goes, we see all that work kind of go up in smoke entirely. Once Claude has gone through all that cleanup, it declares the world I am ready to process the next request. Now, let's imagine for a moment that after making this initial request, we then make a follow-up request. And in this follow-up request, let's just imagine that we are continuing this conversation. So we're going to attach a list of messages. The first one will be the exact same message we had sent in a moment ago, and then the assistant message response we got back, and then some new user message that we're going to attach just to further the conversation along. So we're going to take all these

**VI [00:41]:** Nói cách khác, Claude sẽ tạo ra rất nhiều cấu trúc dữ liệu nội bộ và thực hiện vô số phép tính chỉ riêng trên văn bản đầu vào. Sau đó, nó mới sinh ra văn bản đầu ra dựa trên toàn bộ phần việc đã làm trước đó, rồi gửi phản hồi lại cho chúng ta dưới dạng một assistant message (tin nhắn từ trợ lý). Sau khi phản hồi được gửi đi, Claude sẽ lấy văn bản đầu ra cùng kết quả của tất cả những phép tính trước đó trên tin nhắn đầu vào và ném tất cả vào thùng rác. Mọi thứ biến mất hoàn toàn, toàn bộ công sức đó coi như tan thành mây khói. Sau khi hoàn tất việc dọn dẹp đó, Claude tuyên bố với thế giới rằng tôi đã sẵn sàng xử lý request tiếp theo. Bây giờ, hãy thử tưởng tượng rằng sau khi gửi request ban đầu này, chúng ta gửi tiếp một request nữa. Trong request tiếp theo này, giả sử chúng ta đang tiếp tục cuộc hội thoại đó. Vì vậy, chúng ta sẽ đính kèm một danh sách các tin nhắn. Tin nhắn đầu tiên chính là tin nhắn y hệt mà chúng ta vừa gửi cách đó ít phút, tiếp theo là phản hồi assistant message mà chúng ta nhận được, và sau đó là một user message (tin nhắn từ người dùng) mới để tiếp tục cuộc trò chuyện. Vậy là chúng ta sẽ gửi toàn bộ những

> **EN [01:45]:** messages and send them into Claude. And internally, Claude is probably going to be a little bit frustrated when it sees that first message. Because Claude is going to see that first message and think to itself, of course, this isn't quite what happens. We can imagine this is kind of what's going on behind the scenes. Claude is going to see that first message and say, I just saw this message. I just did so much work to process it. And then I threw away all those calculations. And Claude is going to think to itself, I really wish I could reuse all that work that I did just 10 seconds ago and threw away. If Claude had saved that work that it threw away just a moment ago, it would probably be able to send us back a response much more quickly because it doesn't have to repeat all that work. So now that we have seen this problem, let's think of some possible way to solve it. Well, here's one possible way that we could handle this problem. Maybe we could say that whenever we make an initial request off to Claude, and Claude goes through all that initial work on our user message that we are sending in, rather than taking the results of all that analysis and throwing into the trash, maybe we could instead cache

**VI [01:45]:** các tin nhắn đó rồi gửi cho Claude. Và ở bên trong, có lẽ Claude sẽ thấy hơi bức bối khi nhìn thấy tin nhắn đầu tiên đó. Bởi vì Claude sẽ nhìn vào tin nhắn đầu tiên ấy và tự nhủ — tất nhiên thực tế không hẳn diễn ra đúng như vậy, nhưng chúng ta có thể hình dung đại khái chuyện gì đang xảy ra đằng sau hậu trường. Claude sẽ thấy tin nhắn đầu tiên và nói: mình vừa mới thấy tin nhắn này xong, mình vừa tốn bao nhiêu công sức để xử lý nó, rồi sau đó lại vứt bỏ hết tất cả những tính toán đó. Và Claude sẽ thầm nghĩ: giá mà mình có thể tái sử dụng toàn bộ phần việc vừa làm cách đây chỉ 10 giây rồi lại đem bỏ đi ấy. Nếu Claude lưu lại phần việc mà nó vừa vứt bỏ cách đó một lát, có lẽ nó đã có thể gửi lại phản hồi cho chúng ta nhanh hơn nhiều vì không phải lặp lại toàn bộ công việc đó. Vậy giờ khi đã thấy rõ vấn đề này, hãy cùng nghĩ xem có cách nào để giải quyết nó không. À, đây là một cách khả thi để xử lý vấn đề này. Có lẽ chúng ta có thể quy ước rằng bất cứ khi nào gửi một yêu cầu ban đầu tới Claude, và Claude thực hiện toàn bộ phần việc khởi tạo trên tin nhắn người dùng mà chúng ta gửi vào, thay vì lấy kết quả của tất cả phân tích đó rồi ném vào thùng rác, có lẽ thay vào đó chúng ta có thể cache

> **EN [02:49]:** all that work or put it into some temporary data store. Then if we ever make a follow-up request and we include the exact same input user message, Claude could go into its cache and say, hey, I just saw this exact same message a moment ago and I saved the work of all the analysis around that particular message. So rather than re-analyze the message again, it could reuse all the work that it did previously. And hopefully this would dramatically speed up the process of generating some output text because again, we are reusing some work that we had already done. This idea of saving some work from request to be used later on is exactly what prompt caching is all about. So let's come back in just a moment and we're going to walk through some of the implementation details of prompt caching and really understand how it is implemented by Claude.

**VI [02:49]:** toàn bộ phần việc đó hoặc đưa nó vào một kho lưu trữ dữ liệu tạm thời nào đó. Sau đó, nếu chúng ta gửi một yêu cầu tiếp theo có kèm chính xác tin nhắn người dùng đầu vào giống hệt như vậy, Claude có thể tìm vào cache của mình và nói: này, mình vừa mới thấy đúng y chang tin nhắn này cách đây một lát và đã lưu lại kết quả của toàn bộ quá trình phân tích xung quanh tin nhắn đó rồi. Thế nên thay vì phân tích lại tin nhắn một lần nữa, nó có thể tái sử dụng toàn bộ phần việc đã làm trước đó. Và hy vọng điều này sẽ tăng tốc đáng kể quá trình tạo văn bản đầu ra, bởi một lần nữa, chúng ta đang tái sử dụng phần việc vốn đã hoàn thành từ trước. Ý tưởng lưu lại một phần kết quả xử lý từ yêu cầu trước để dùng cho về sau này chính là bản chất của prompt caching. Vậy hãy quay lại sau một lát nữa và chúng ta sẽ cùng đi sâu vào một số chi tiết triển khai của prompt caching để hiểu thật rõ cách Claude thực hiện tính năng này.
