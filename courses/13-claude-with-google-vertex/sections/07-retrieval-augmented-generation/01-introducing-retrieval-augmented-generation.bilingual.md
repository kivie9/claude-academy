# 7.1 — Introducing Retrieval Augmented Generation
**Tiêu đề (VI):** Giới thiệu về Retrieval Augmented Generation
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289191
- **Bản tiếng Anh nguyên gốc:** [`01-introducing-retrieval-augmented-generation.en.md`](./01-introducing-retrieval-augmented-generation.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Retrieval Augmented Generation (RAG) is a technique that helps you work with large documents when using Claude. Instead of cramming an entire 800-page financial report into a single prompt, RAG lets you intelligently find and include only the most relevant sections for each question.

**VI:** Retrieval Augmented Generation (RAG — Tạo sinh tăng cường truy xuất) là một kỹ thuật giúp bạn xử lý các tài liệu lớn khi làm việc với Claude. Thay vì nhồi nhét toàn bộ báo cáo tài chính dài 800 trang vào một prompt duy nhất, RAG cho phép bạn tìm kiếm thông minh và chỉ đưa vào những phần liên quan nhất cho từng câu hỏi.

## The Problem with Large Documents
## Vấn đề với các tài liệu lớn

> **EN:**
> Imagine you have a massive financial document and want to ask Claude specific questions about it, like "What risk factors does this company have?" You face a fundamental challenge: how do you get the right information from the document into Claude so it can answer your question effectively?

**VI:** Hãy tưởng tượng bạn có một tài liệu tài chính đồ sộ và muốn hỏi Claude những câu hỏi cụ thể về tài liệu đó, chẳng hạn như "Công ty này có những yếu tố rủi ro nào?". Bạn sẽ đối mặt với một thách thức cốt lõi: làm thế nào để đưa đúng thông tin từ tài liệu vào Claude nhằm giúp nó trả lời câu hỏi một cách hiệu quả?

## Option 1: Include Everything in the Prompt
## Phương án 1: Đưa toàn bộ nội dung vào prompt

> **EN:**
> The first approach seems straightforward - extract all the text from the document and stuff it directly into your prompt along with the user's question.

**VI:** Cách tiếp cận đầu tiên có vẻ rất đơn giản — trích xuất toàn bộ văn bản từ tài liệu và đưa thẳng vào prompt cùng với câu hỏi của người dùng.

> **EN:**
> This approach has several problems:

**VI:** Cách tiếp cận này gặp phải một số vấn đề:

> **EN:**
> - There's a hard limit on how much text Claude can process - your document might be too long

**VI:** - Có giới hạn cứng về lượng văn bản mà Claude có thể xử lý — tài liệu của bạn có thể quá dài

> **EN:**
> - Claude becomes less effective with very long prompts

**VI:** - Claude hoạt động kém hiệu quả hơn khi prompt quá dài

> **EN:**
> - Larger prompts cost more money and take longer to process

**VI:** - Prompt càng lớn thì chi phí càng cao và thời gian xử lý càng lâu

## Option 2: Break Documents into Chunks
## Phương án 2: Chia nhỏ tài liệu thành các chunk

> **EN:**
> The second approach is more sophisticated. You break the document into smaller chunks during a preprocessing step, then find and include only the chunks relevant to each user question.

**VI:** Cách tiếp cận thứ hai tinh vi hơn. Bạn chia tài liệu thành các chunk (đoạn nhỏ) trong bước tiền xử lý, sau đó tìm kiếm và chỉ đưa vào những chunk liên quan đến từng câu hỏi của người dùng.

> **EN:**
> Here's how it works: when a user asks "What risks does this company face?", you search through your chunks to find the one about "Risk Factors" and include only that section in your prompt to Claude.

**VI:** Cơ chế hoạt động như sau: khi người dùng hỏi "Công ty này đối mặt với những rủi ro nào?", bạn tìm kiếm trong các chunk để lấy phần nói về "Risk Factors" (Các yếu tố rủi ro) và chỉ đưa phần đó vào prompt gửi cho Claude.

## Benefits of the Chunking Approach
## Lợi ích của phương pháp chia nhỏ (Chunking)

> **EN:**
> - Claude can focus on only the most relevant content

**VI:** - Claude có thể tập trung vào đúng phần nội dung liên quan nhất

> **EN:**
> - Scales up to very large documents

**VI:** - Mở rộng tốt cho các tài liệu cực kỳ lớn

> **EN:**
> - Works with multiple documents

**VI:** - Hoạt động hiệu quả với nhiều tài liệu cùng lúc

> **EN:**
> - Smaller prompts cost less and run faster

**VI:** - Prompt nhỏ hơn giúp tiết kiệm chi phí và chạy nhanh hơn

## Challenges with Chunking
## Thách thức của phương pháp Chunking

> **EN:**
> - Requires a preprocessing step to split documents

**VI:** - Yêu cầu bước tiền xử lý để tách tài liệu

> **EN:**
> - Need a searching mechanism to find "relevant" chunks

**VI:** - Cần một cơ chế tìm kiếm để xác định các chunk "liên quan"

> **EN:**
> - Included chunks might not contain all the context Claude needs

**VI:** - Các chunk được chọn có thể không chứa đầy đủ ngữ cảnh mà Claude cần

> **EN:**
> - Many ways to chunk text - which approach is best?

**VI:** - Có nhiều cách chia nhỏ văn bản — đâu là phương pháp tốt nhất?

> **EN:**
> For example, if you only include the "Risk Factors" section, you might miss important context from the "Strategy Outlook" section that addresses how the company plans to handle those risks.

**VI:** Ví dụ, nếu bạn chỉ đưa vào phần "Risk Factors" (Các yếu tố rủi ro), bạn có thể bỏ sót ngữ cảnh quan trọng từ phần "Strategy Outlook" (Triển vọng chiến lược) — nơi đề cập đến kế hoạch xử lý các rủi ro đó của công ty.

## This is RAG
## Đây chính là RAG

> **EN:**
> Option 2 is Retrieval Augmented Generation. Despite its complexity, RAG offers significant advantages for working with large documents, but it comes with technical challenges that require careful consideration.

**VI:** Lựa chọn thứ hai chính là Retrieval Augmented Generation. Dù có phần phức tạp, RAG mang lại nhiều lợi thế đáng kể khi làm việc với các tài liệu lớn, nhưng đồng thời cũng đi kèm những thách thức kỹ thuật đòi hỏi bạn phải cân nhắc kỹ lưỡng.

> **EN:**
> The key components of RAG are:

**VI:** Các thành phần chính của RAG bao gồm:

> **EN:**
> - Document preprocessing and chunking

**VI:** - Tiền xử lý và chia nhỏ tài liệu (chunking)

> **EN:**
> - A search mechanism to find relevant chunks

**VI:** - Cơ chế tìm kiếm để xác định các chunk liên quan

> **EN:**
> - Intelligent selection of which chunks to include in prompts

**VI:** - Lựa chọn thông minh những chunk cần đưa vào prompt

> **EN:**
> When considering RAG for your application, you need to evaluate whether the benefits outweigh the additional complexity for your specific use case. The technique shines when working with large document collections where you need precise, contextual answers, but it requires more upfront engineering work than simply including entire documents in prompts.

**VI:** Khi cân nhắc áp dụng RAG cho ứng dụng của mình, bạn cần đánh giá xem liệu lợi ích có vượt trội hơn mức độ phức tạp phát sinh đối với trường hợp sử dụng cụ thể hay không. Kỹ thuật này phát huy hiệu quả cao nhất khi làm việc với các bộ sưu tập tài liệu lớn đòi hỏi câu trả lời chính xác và giàu ngữ cảnh, nhưng nó đòi hỏi nhiều công sức kỹ thuật ban đầu hơn so với việc chỉ đưa toàn bộ tài liệu vào prompt.

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this module, we are going to discuss a tremendous amount about a technique referred to as retrieval augmented generation, or rag for short. In this video in particular, I want to give you a really solid idea of what rag is all about. To help you understand rag, we're going to walk through a very quick example. So I want you to imagine that you have a very large financial document, like the one seen on the right-hand side. There might be a tremendous amount of text in this. It might have anywhere from, who knows, a hundred to a thousand pages. And we might want to ask, Claude, very specific questions about very specific areas of the document. For example, we might want to ask a question like, what risk factors does this company have? Now, presumably, this document might have some relevant information inside of it. So we need to solve a very fundamental issue here. How do we get some information out of this document and into Claude so it can help us answer our question? I want to show you two possible ways that we could solve this problem.

**VI [00:00]:** Trong mô-đun này, chúng ta sẽ tìm hiểu chuyên sâu về một kỹ thuật gọi là Retrieval Augmented Generation, hay viết tắt là RAG. Riêng trong video này, tôi muốn giúp bạn nắm được một bức tranh thật rõ ràng về bản chất của RAG. Để bạn dễ hình dung, chúng ta sẽ cùng đi qua một ví dụ nhanh. Hãy tưởng tượng bạn có một tài liệu tài chính rất lớn, giống như tài liệu hiển thị ở phía bên phải. Tài liệu này có thể chứa lượng văn bản khổng lồ, dài từ khoảng một trăm cho đến một nghìn trang. Và chúng ta muốn hỏi Claude những câu hỏi rất cụ thể về các phần nội dung nhất định trong tài liệu đó. Chẳng hạn như: công ty này có những yếu tố rủi ro nào? Giả sử tài liệu này có chứa thông tin liên quan bên trong. Vậy vấn đề cốt lõi cần giải quyết ở đây là: làm thế nào để trích xuất thông tin từ tài liệu và đưa cho Claude nhằm giúp chúng ta trả lời câu hỏi? Tôi sẽ giới thiệu cho bạn hai cách khả dĩ để giải quyết bài toán này.

> **EN [00:57]:** So option number one, we could take all of the text out of this document and just place it directly into a prompt, like the one you see on the right hand side. So we might ask Claude to answer a user's question, we'll then put in the user question, and then take all the text out of the document and put it into the prompt as well. Now, this is perhaps not the best solution. It might work, it also might not. Just so you know, there is a hard limit on how much text we can feed into Claude. So if this document is really, really long and we take all the text out of it and feed all the text into Claude, we might immediately end up getting an error, which means just right off the gate, this solution would not work if our document is really, really long. The second problem with this approach is that Claude gets a little bit less effective as your prompt gets longer. So if you start putting a tremendous amount of text into a prompt, Claude is going to have just harder time understanding exactly what you want and answering your question because there is just a tremendous amount of information inside the prompt. And then finally, larger prompts cost more money to process and take longer to process.

**VI [00:57]:** Với phương án thứ nhất, chúng ta có thể lấy toàn bộ văn bản từ tài liệu và đặt thẳng vào trong một prompt, như bạn thấy ở phía bên phải. Tức là chúng ta yêu cầu Claude trả lời câu hỏi của người dùng, đưa câu hỏi đó vào, rồi lấy toàn bộ văn bản từ tài liệu và nhét cả vào prompt. Tuy nhiên, đây có lẽ không phải giải pháp tối ưu. Nó có thể hiệu quả, nhưng cũng có thể không. Cần lưu ý rằng lượng văn bản chúng ta có thể truyền cho Claude có một giới hạn cứng. Vì vậy, nếu tài liệu cực kỳ dài mà bạn lấy toàn bộ văn bản để nạp vào Claude, bạn có thể gặp lỗi ngay lập tức — đồng nghĩa giải pháp này hoàn toàn bất khả thi ngay từ đầu với những tài liệu quá dài. Vấn đề thứ hai là Claude sẽ hoạt động kém hiệu quả hơn đôi chút khi prompt ngày càng dài ra. Nếu bạn đưa một lượng văn bản khổng lồ vào prompt, Claude sẽ khó nắm bắt chính xác điều bạn muốn và khó trả lời câu hỏi hơn vì có quá nhiều thông tin bên trong prompt. Và cuối cùng, prompt càng lớn thì chi phí xử lý càng cao và thời gian xử lý cũng lâu hơn.

> **EN [02:02]:** So there's a financial burden here as well and a user experience burden because they just have to wait around longer to get back some kind of answer. So option number one might work in some scenarios, in other scenarios, it might fail entirely. So at that point, let's take a look at option number two. Option number two is a little bit more complex. So Option number two has two separate steps. In step one, we'll take all the text out of the document and break it up into small chunks. Then whenever a user asks a question, we're going to take their question and put it into the prompt as before. But we're also going to go through an extra little step. We're going to examine the user's question very closely. And we're going to find a chunk of text that seems most relevant to the user's question.

**VI [02:02]:** Như vậy sẽ phát sinh cả gánh nặng về chi phí lẫn trải nghiệm người dùng, vì họ phải chờ đợi lâu hơn để nhận được câu trả lời. Tóm lại, phương án thứ nhất có thể dùng được trong vài tình huống, nhưng sẽ thất bại hoàn toàn ở những tình huống khác. Lúc này, hãy cùng xem xét phương án thứ hai. Phương án thứ hai phức tạp hơn một chút và gồm hai bước tách biệt. Ở bước một, chúng ta lấy toàn bộ văn bản từ tài liệu và chia nhỏ thành các chunk. Sau đó, mỗi khi người dùng đặt câu hỏi, ta vẫn đưa câu hỏi của họ vào prompt như trước, nhưng thực hiện thêm một bước phụ: xem xét thật kỹ câu hỏi của người dùng và tìm ra chunk văn bản có vẻ liên quan nhất đến câu hỏi đó.

> **EN [02:47]:** In this case, if a user asks us what risk does this company face, and we have a chunk of text right here that seems to be about risk factors, we would then take that chunk of text and include it inside of the prompt. So now we are focusing all of Claude's attention on just this very small snippet of the overall financial document. And hopefully Claude can do a much better job of answering the user's question than before when we were just putting all of the text of the document into the prompt. So option number two has a distinct set of upsides and downsides. The upsides here are that Claude can focus on just the relevant content. Secondly, this can scale up to really, really large documents with a tremendous number of pages. And it also works if we have multiple documents. We can take all these different documents, separate them all into chunks, and then once again, only include chunks relevant to user's question inside of a prompt. This technique also generally leads to much smaller prompts, which means it's going to take less time to run and it's going to cost us a lot less. But there

**VI [02:47]:** Trong trường hợp này, nếu người dùng hỏi công ty này đang đối mặt với những rủi ro nào, và chúng ta có ngay một chunk văn bản đề cập đến các yếu tố rủi ro, ta sẽ lấy chunk đó đưa vào prompt. Nhờ vậy, toàn bộ sự chú ý của Claude được dồn vào đúng một đoạn trích rất nhỏ trong tổng thể tài liệu tài chính. Và kỳ vọng là Claude sẽ trả lời câu hỏi tốt hơn hẳn so với lúc chúng ta nhồi toàn bộ nội dung tài liệu vào prompt. Phương án thứ hai này có những ưu điểm và nhược điểm rất rõ rệt. Về ưu điểm: thứ nhất, Claude chỉ cần tập trung vào phần nội dung liên quan. Thứ hai, cách này có thể mở rộng cho những tài liệu cực kỳ lớn với số lượng trang đồ sộ, và cũng hoạt động tốt khi bạn có nhiều tài liệu. Chúng ta có thể tách tất cả các tài liệu khác nhau thành từng chunk, rồi một lần nữa chỉ đưa những chunk liên quan đến câu hỏi của người dùng vào prompt. Kỹ thuật này thường giúp prompt gọn nhẹ hơn nhiều, đồng nghĩa thời gian chạy nhanh hơn và chi phí thấp hơn đáng kể. Tuy nhiên, phương án này

> **EN [03:50]:** are some big downsides to this approach as well. First off, there's just naturally a lot more complexity. This requires a pre-processing step, where we take all the text out of the document and split it into chunks. We also have to figure out some way of searching through all these chunks to find the ones that are most relevant to the user's question, and we even need to define what it means to be relevant to the user's question. When we do find some relevant chunks and include them in the prompt, there's really no guarantee that they will contain all the context that Claude needs to actually answer the question. If the user asks what risk does this company face and include only the risk factor section, that might include some other important area of the document, maybe strategy outlook, where some of those risks get addressed in some way. And then finally, there are many different ways in which we can split the text up. So we could just take all the text of the document and divide it into equal portions.

**VI [03:50]:** cũng có những nhược điểm lớn. Trước hết, bản chất của nó phức tạp hơn nhiều. Bạn cần có một bước tiền xử lý để trích xuất toàn bộ văn bản từ tài liệu và chia thành các chunk. Chúng ta cũng phải xây dựng cách thức tìm kiếm qua toàn bộ các chunk này để lọc ra những phần liên quan nhất đến câu hỏi của người dùng, thậm chí còn phải định nghĩa thế nào là "liên quan" đến câu hỏi. Khi đã tìm được các chunk liên quan và đưa vào prompt, cũng không có gì đảm bảo chúng chứa toàn bộ ngữ cảnh mà Claude thực sự cần để trả lời câu hỏi. Chẳng hạn, nếu người dùng hỏi công ty đối mặt với rủi ro gì mà ta chỉ đưa vào phần yếu tố rủi ro, ta có thể bỏ sót một phần quan trọng khác của tài liệu — chẳng hạn phần định hướng chiến lược — nơi một số rủi ro đó được đề cập theo một cách nào đó. Và cuối cùng, có rất nhiều cách khác nhau để chia nhỏ văn bản; chẳng hạn ta có thể lấy toàn bộ nội dung tài liệu rồi chia thành các phần có kích thước bằng nhau.

> **EN [04:44]:** Or we could go through the document and find all these different headers and say for every header, we're going to make a new chunk. So we might have chunk one and then two and then three somewhere down here. There are many different ways in which we can define what a chunk is. And so we have to do a little bit of evaluation and decide which technique is the best for our particular application. So as you might guess, option number two is rag. It is retrieval augmented generation. As we just discussed, rag has many big upsides and many big downsides as well. There's a lot of technical challenges around it. It requires a pre-processing step. We also have to figure out some kind of searching mechanism to find those relevant chunks.

**VI [04:44]:** Hoặc chúng ta có thể duyệt qua tài liệu, tìm tất cả các tiêu đề khác nhau này và quy ước rằng với mỗi tiêu đề, ta sẽ tạo một chunk mới. Như vậy, ta có thể có chunk một, rồi chunk hai, và chunk ba ở đâu đó phía dưới này. Có rất nhiều cách khác nhau để định nghĩa thế nào là một chunk. Vì thế, chúng ta cần thực hiện một chút đánh giá để quyết định kỹ thuật nào phù hợp nhất cho ứng dụng cụ thể của mình. Như bạn có thể đoán ra, lựa chọn số hai chính là RAG — tức Retrieval Augmented Generation (tạo sinh tăng cường truy xuất). Như chúng ta vừa thảo luận, RAG có nhiều ưu điểm lớn nhưng cũng đi kèm không ít nhược điểm lớn. Có rất nhiều thách thức kỹ thuật xoay quanh phương pháp này. Nó đòi hỏi một bước tiền xử lý. Chúng ta cũng phải xây dựng một cơ chế tìm kiếm nào đó để tìm ra những chunk liên quan.

> **EN [05:25]:** We have to chunk documents. All in all, there's just a lot more work than option number one. So whenever we are considering implementing rag inside an application, we really have to analyze all these different steps and figure out whether or not it is right for our particular use case. All right, so now we have kind of a very, very high level understanding of what rag is all about. Let's start to take a look at the actual implementation of this process in just a moment.

**VI [05:25]:** Chúng ta phải chia nhỏ (chunk) các tài liệu. Nhìn chung, khối lượng công việc nhiều hơn hẳn so với lựa chọn số một. Vì vậy, bất cứ khi nào cân nhắc triển khai RAG trong một ứng dụng, chúng ta thực sự cần phân tích kỹ tất cả các bước khác nhau này và xác định xem liệu nó có phù hợp với use case cụ thể của mình hay không. Được rồi, vậy là bây giờ chúng ta đã có cái nhìn rất tổng quan về bản chất của RAG. Hãy cùng bắt đầu xem xét cách triển khai thực tế của quy trình này ngay sau đây.
