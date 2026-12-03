# 7.5 — Prompt caching
**Tiêu đề (VI):** Prompt caching
- **Khóa học:** Claude with Amazon Bedrock · **Chương 7:** Features of Claude
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276786
- **Bản tiếng Anh nguyên gốc:** [`05-prompt-caching.en.md`](./05-prompt-caching.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Prompt caching is a feature that speeds up Claude's responses and reduces the cost of text generation by reusing computational work from previous requests. To understand how this works, let's first look at what normally happens inside Claude during a typical request.

**VI:** Prompt caching là một tính năng giúp tăng tốc độ phản hồi của Claude và giảm chi phí sinh văn bản bằng cách tái sử dụng kết quả tính toán từ các yêu cầu trước đó. Để hiểu rõ cơ chế này, trước tiên hãy cùng xem điều gì thường diễn ra bên trong Claude trong một yêu cầu thông thường.

## How Claude Normally Processes Requests
## Cách Claude xử lý request thông thường

> **EN:**
> When you send a message to Claude, a lot happens behind the scenes before you get a response back. Claude doesn't just immediately start generating text - it first does extensive work on your input message.

**VI:** Khi bạn gửi một tin nhắn cho Claude, rất nhiều bước xử lý diễn ra ở phía sau trước khi bạn nhận được phản hồi. Claude không chỉ bắt đầu sinh văn bản ngay lập tức — trước hết, nó thực hiện một khối lượng lớn công việc xử lý trên tin nhắn đầu vào của bạn.

> **EN:**
> Here's what Claude does with your message:

**VI:** Đây là những gì Claude thực hiện với tin nhắn của bạn:

> **EN:**
> - Tokenize the prompt

**VI:** - Tách prompt thành các token

> **EN:**
> - Create embeddings for each token

**VI:** - Tạo embedding cho từng token

> **EN:**
> - Add context based on surrounding text

**VI:** - Bổ sung ngữ cảnh dựa trên phần văn bản xung quanh

> **EN:**
> - Generate output text

**VI:** - Sinh văn bản đầu ra

> **EN:**
> All of this preprocessing work happens before Claude generates any actual response. Once Claude finishes processing your request and sends back the response, it throws away all the computational work it just did.

**VI:** Toàn bộ công việc tiền xử lý này diễn ra trước khi Claude thực sự tạo ra bất kỳ phản hồi nào. Sau khi Claude xử lý xong yêu cầu và gửi lại phản hồi cho bạn, nó sẽ hủy bỏ toàn bộ kết quả tính toán vừa thực hiện.

## The Problem with Throwing Away Work
## Vấn đề khi hủy bỏ kết quả tính toán

> **EN:**
> This creates an inefficiency when you're having conversations with Claude. Let's say you make a follow-up request that includes the same message from earlier, plus Claude's previous response, plus a new message to continue the conversation.

**VI:** Điều này gây ra sự kém hiệu quả khi bạn trò chuyện nhiều lượt với Claude. Giả sử bạn gửi một yêu cầu tiếp theo bao gồm lại chính tin nhắn trước đó, cộng thêm phản hồi trước của Claude và một tin nhắn mới để tiếp tục cuộc hội thoại.

> **EN:**
> When Claude sees that original message again, it has to redo all the same computational work it just threw away moments earlier. Claude essentially thinks: "I just processed this exact message and did all this work, then threw it away. Now I have to do it all over again."

**VI:** Khi Claude gặp lại tin nhắn ban đầu đó, nó phải làm lại toàn bộ các bước tính toán giống hệt như lúc vừa hủy bỏ ít giây trước. Về cơ bản, Claude như đang nghĩ: "Mình vừa xử lý chính xác tin nhắn này và làm hết ngần ấy việc, rồi lại vứt đi. Giờ mình phải làm lại từ đầu."

## How Prompt Caching Solves This
## Cách prompt caching giải quyết vấn đề này

> **EN:**
> Prompt caching addresses this inefficiency by saving the computational work instead of discarding it. Here's how it works:

**VI:** Prompt caching giải quyết sự kém hiệu quả này bằng cách lưu lại kết quả tính toán thay vì vứt bỏ nó. Cách hoạt động như sau:

> **EN:**
> When Claude processes your initial request, instead of throwing away all the preprocessing work, it stores that work in a cache. The cache acts like a lookup table that maps specific input messages to their corresponding computational results.

**VI:** Khi Claude xử lý yêu cầu ban đầu của bạn, thay vì hủy bỏ toàn bộ phần tiền xử lý, nó lưu kết quả đó vào bộ nhớ đệm (cache). Cache hoạt động giống như một bảng tra cứu ánh xạ các tin nhắn đầu vào cụ thể tới kết quả tính toán tương ứng của chúng.

> **EN:**
> When you make a follow-up request that includes the same content, Claude can check its cache and reuse the previous work instead of starting from scratch.

**VI:** Khi bạn gửi một yêu cầu tiếp theo có chứa cùng nội dung đó, Claude có thể kiểm tra cache và tái sử dụng kết quả trước đó thay vì tính toán lại từ đầu.

## Key Benefits and Limitations
## Lợi ích chính và các giới hạn

> **EN:**
> Prompt caching offers several advantages:

**VI:** Prompt caching mang lại nhiều lợi ích:

> **EN:**
> - Requests that use cached content are cheaper and faster to execute

**VI:** - Các yêu cầu sử dụng nội dung trong cache sẽ có chi phí thấp hơn và thời gian thực thi nhanh hơn

> **EN:**
> - Initial request will write to the cache

**VI:** - Yêu cầu ban đầu sẽ ghi dữ liệu vào cache

> **EN:**
> - Follow up requests can read from the cache

**VI:** - Các yêu cầu tiếp theo có thể đọc dữ liệu từ cache

> **EN:**
> - Cache lives for 5 minutes

**VI:** - Cache tồn tại trong 5 phút

> **EN:**
> - Only useful if you're repeatedly sending the same content (but this happens extremely frequently)

**VI:** - Chỉ hữu ích khi bạn gửi lặp lại cùng một nội dung (nhưng tình huống này xảy ra cực kỳ thường xuyên)

> **EN:**
> The cache has a 5-minute lifespan, so it's most beneficial for conversations or workflows where you're making multiple requests with overlapping content within a short timeframe. This pattern is actually very common in real applications - think about chatbots, document analysis tools, or any system that maintains conversation context.

**VI:** Cache có thời gian sống là 5 phút, vì vậy nó mang lại lợi ích cao nhất cho các cuộc hội thoại hoặc quy trình làm việc (workflow) mà bạn gửi nhiều yêu cầu có phần nội dung trùng lặp trong một khoảng thời gian ngắn. Trên thực tế, mô hình này rất phổ biến trong các ứng dụng thực tế — chẳng hạn như chatbot, công cụ phân tích tài liệu hoặc bất kỳ hệ thống nào duy trì ngữ cảnh hội thoại.

> **EN:**
> Prompt caching is particularly valuable because many AI applications do repeatedly send the same content. Whether it's system prompts, conversation history, or large documents being analyzed, the same text often appears across multiple requests in a session.

**VI:** Prompt caching đặc biệt giá trị vì nhiều ứng dụng AI thực sự phải gửi lặp lại cùng một nội dung. Dù đó là system prompt, lịch sử hội thoại hay các tài liệu lớn đang được phân tích, cùng một đoạn văn bản thường xuyên xuất hiện xuyên suốt nhiều yêu cầu trong một phiên làm việc.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** The next feature that we are going to focus on is prompt caching. Prompt caching is used to speed up Claude's response and decrease the cost of text generation. To help you understand how prompt caching works, we're going to walk through what happens inside of Claude during a typical request that we make without any kind of prompt caching enabled at all. So again, this is just a normal request. Now, we've already spoken a little bit about normal requests in the entire flow, but don't worry, this time I'm going to add in a little bit of detail on what happens inside of Claude itself. As usual, everything begins with us sending a message off to Claude. And when Claude receives this message, before actually generating any output text at all, it does a tremendous amount of work on the input message.

**VI [00:00]:** Tính năng tiếp theo mà chúng ta sẽ tập trung tìm hiểu là prompt caching. Prompt caching được dùng để tăng tốc độ phản hồi của Claude và giảm chi phí sinh văn bản. Để giúp bạn hiểu cách prompt caching hoạt động, chúng ta sẽ cùng đi qua những gì diễn ra bên trong Claude trong một yêu cầu thông thường khi chưa hề bật bất kỳ tính năng prompt caching nào. Nhắc lại, đây chỉ là một yêu cầu bình thường. Trước đây chúng ta đã nói sơ qua về các yêu cầu thông thường trong toàn bộ luồng xử lý, nhưng đừng lo, lần này tôi sẽ bổ sung thêm một chút chi tiết về những gì diễn ra ngay bên trong bản thân Claude. Như thường lệ, mọi thứ bắt đầu bằng việc chúng ta gửi một tin nhắn đến Claude. Và khi Claude nhận được tin nhắn này, trước khi thực sự sinh ra bất kỳ văn bản đầu ra nào, nó phải thực hiện một khối lượng công việc khổng lồ trên tin nhắn đầu vào đó.

> **EN [00:40]:** In other words, Claude is going to internally create a tremendous number of internal data structures and do a tremendous number of calculations solely on the input text. It will then eventually generate the output text using all that earlier work it did and then send a response back to us in the form of some assistant message. After the response is sent off to us, Claude is going to then take the output text and the result of all those earlier calculations that were done on the input message and just throw them all into the trash. Away it all goes, we see all that work kind of go up in smoke entirely. Once Claude has gone through all that cleanup, it declares to the world "I am ready to process the next request." Now, let's imagine for a moment that after making this initial request, we then make a follow-up request.

**VI [00:40]:** Nói cách khác, ở bên trong, Claude sẽ tạo ra vô số cấu trúc dữ liệu nội bộ và thực hiện hàng loạt phép tính chỉ riêng trên phần văn bản đầu vào. Sau đó, nó mới sử dụng toàn bộ kết quả xử lý trước đó để sinh ra văn bản đầu ra, rồi gửi phản hồi lại cho chúng ta dưới dạng một assistant message. Sau khi phản hồi được gửi đi, Claude sẽ gom toàn bộ văn bản đầu ra cùng kết quả của tất cả các phép tính trước đó trên tin nhắn đầu vào và ném thẳng vào sọt rác. Tất cả biến mất sạch sẽ, toàn bộ công sức đó coi như tan thành mây khói. Sau khi hoàn tất việc dọn dẹp đó, Claude tuyên bố với cả thế giới rằng: "Tôi đã sẵn sàng xử lý yêu cầu tiếp theo." Giờ hãy thử tưởng tượng rằng sau khi gửi yêu cầu ban đầu này, chúng ta tiếp tục gửi một yêu cầu tiếp theo.

> **EN [01:25]:** And in this follow-up request, let's just imagine that we are continuing this conversation. So we're going to attach a list of messages. The first one will be the exact same message we had sent in a moment ago, and then the assistant message response we got back, and then some new user message that we're going to attach just to further the conversation along. So we're going to take all these messages and send them into Claude. And internally, Claude is probably going to be a little bit frustrated when it sees that first message because Claude is going to see that first message and think to itself. Of course, this isn't quite what happens. We can imagine this is kind of what's going on behind the scenes. Claude is going to see that first message and say, "I just saw this message. I just did so much work to process it, and then I threw away all those calculations." And Claude is going to think to itself, "I really wish I could reuse all that work that I did just 10 seconds ago and threw away." If Claude had saved that work that it threw away just a moment ago, it would probably be able to send us back a response much more quickly because it doesn't have to repeat all that work.

**VI [01:25]:** Và trong yêu cầu tiếp theo này, hãy tưởng tượng chúng ta đang tiếp tục cuộc hội thoại đó. Vì vậy, chúng ta sẽ đính kèm một danh sách các tin nhắn. Tin nhắn đầu tiên sẽ chính xác là tin nhắn mà chúng ta đã gửi cách đó ít giây, tiếp theo là phản hồi assistant message mà chúng ta nhận được, và sau đó là một user message mới để kéo dài cuộc trò chuyện. Chúng ta gộp tất cả các tin nhắn này và gửi cho Claude. Và ở bên trong, có lẽ Claude sẽ hơi bực mình một chút khi nhìn thấy tin nhắn đầu tiên đó, bởi vì nó sẽ thầm nghĩ — tất nhiên thực tế không hẳn diễn ra như vậy, nhưng ta có thể hình dung đó là những gì xảy ra phía sau hậu trường — Claude sẽ nhìn tin nhắn đầu tiên và tự nhủ: "Mình vừa mới thấy tin nhắn này xong. Mình vừa bỏ bao nhiêu công sức để xử lý nó, rồi lại ném hết đống tính toán đó đi." Và Claude sẽ nghĩ: "Ước gì mình có thể tái sử dụng toàn bộ công việc mà mình vừa làm cách đây 10 giây rồi vứt bỏ đó." Nếu Claude lưu lại phần việc mà nó vừa vứt đi chỉ vài giây trước, có lẽ nó đã có thể gửi phản hồi lại cho chúng ta nhanh hơn rất nhiều vì không phải lặp lại toàn bộ công việc đó nữa.

> **EN [02:25]:** So now that we have seen this problem, let's think of some possible way to solve it. Well, here's one possible way that we could handle this problem. Maybe we could say that whenever we make an initial request off to Claude, and Claude goes through all that initial work on our user message that we are sending in, rather than taking the result of all that analysis and throwing into the trash, maybe we could instead cache all that work or put it into some temporary data store. Then if we ever make a follow-up request and we include the exact same input user message, Claude could go into its cache and say, "Hey, I just saw this exact same message a moment ago, and I saved the work of all the analysis around that particular message." So rather than reanalyze the message again, it could reuse all the work that it did previously.

**VI [02:25]:** Vậy sau khi đã thấy rõ vấn đề này, hãy cùng nghĩ xem có những cách nào để giải quyết nó. Đây là một hướng xử lý khả dĩ. Có thể mỗi khi chúng ta gửi một yêu cầu ban đầu đến Claude và Claude thực hiện toàn bộ phần xử lý ban đầu trên user message gửi vào, thay vì lấy kết quả phân tích đó rồi ném vào sọt rác, chúng ta có thể cache toàn bộ phần việc đó hoặc đưa nó vào một kho lưu trữ dữ liệu tạm thời. Sau đó, nếu chúng ta gửi một yêu cầu tiếp theo và có kèm chính xác cùng user message đầu vào đó, Claude có thể tìm vào cache của mình và nói: "Khoan đã, mình vừa thấy chính xác tin nhắn này lúc nãy, và mình đã lưu lại toàn bộ kết quả phân tích xoay quanh tin nhắn đó rồi." Nhờ vậy, thay vì phải phân tích lại tin nhắn đó một lần nữa, nó có thể tái sử dụng toàn bộ công việc đã làm trước đó.

> **EN [03:13]:** And hopefully this would dramatically speed up the process of generating some output text because again, we are reusing some work that we had already done. This idea of saving some work from a request to be used later on is exactly what prompt caching is all about. So let's come back in just a moment and we're going to walk through some of the implementation details of prompt caching and really understand how it is implemented by Anthropic.

**VI [03:13]:** Và hy vọng điều này sẽ giúp đẩy nhanh đáng kể quá trình sinh văn bản đầu ra, bởi vì một lần nữa, chúng ta đang tái sử dụng lại phần công việc đã làm sẵn trước đó. Ý tưởng lưu giữ kết quả xử lý từ một yêu cầu để dùng lại về sau chính là cốt lõi của prompt caching. Chúng ta sẽ quay lại ngay sau đây để đi sâu vào một số chi tiết triển khai của prompt caching và thực sự hiểu cách Anthropic xây dựng tính năng này.
