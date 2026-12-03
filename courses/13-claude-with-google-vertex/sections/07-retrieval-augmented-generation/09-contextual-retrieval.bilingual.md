# 7.9 — Contextual retrieval
**Tiêu đề (VI):** Truy xuất theo ngữ cảnh (Contextual retrieval)
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289187
- **Bản tiếng Anh nguyên gốc:** [`09-contextual-retrieval.en.md`](./09-contextual-retrieval.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Contextual retrieval is a technique that improves RAG pipeline accuracy by solving a fundamental problem: when you split a document into chunks, each chunk loses its connection to the broader document context.

**VI:** Contextual retrieval (truy xuất theo ngữ cảnh) là một kỹ thuật giúp cải thiện độ chính xác của RAG pipeline bằng cách giải quyết một vấn đề cốt lõi: khi bạn chia một tài liệu thành nhiều chunk (đoạn văn bản nhỏ), mỗi chunk sẽ mất đi sự liên kết với ngữ cảnh tổng thể của tài liệu đó.

## The Problem with Standard Chunking
## Vấn đề của phương pháp chunking tiêu chuẩn

> **EN:**
> When you take a source document and break it into chunks for your vector database, each individual piece no longer knows where it came from or how it relates to the rest of the document. This can hurt retrieval accuracy because the chunks lack important contextual information.

**VI:** Khi bạn tách một tài liệu nguồn thành các chunk (đoạn văn bản) để đưa vào cơ sở dữ liệu vector, từng đoạn riêng lẻ sẽ không còn biết mình xuất phát từ đâu hay có mối liên hệ gì với phần còn lại của tài liệu. Điều này có thể làm giảm độ chính xác khi truy xuất (retrieval) vì các chunk thiếu thông tin ngữ cảnh quan trọng.

## How Contextual Retrieval Works
## Cách hoạt động của Contextual Retrieval

> **EN:**
> Contextual retrieval adds a preprocessing step before inserting chunks into your retriever database. Here's the process:

**VI:** Contextual retrieval bổ sung một bước tiền xử lý trước khi đưa các chunk vào cơ sở dữ liệu truy xuất của bạn. Quy trình thực hiện như sau:

> **EN:**
> - Take each individual chunk and the original source document

**VI:** - Lấy từng chunk riêng lẻ cùng với tài liệu nguồn ban đầu

> **EN:**
> - Send both to Claude with a specific prompt asking it to add context

**VI:** - Gửi cả hai cho Claude kèm theo một prompt cụ thể yêu cầu bổ sung ngữ cảnh

> **EN:**
> - Claude generates a short snippet that "situates" the chunk within the larger document

**VI:** - Claude sẽ tạo ra một đoạn văn bản ngắn giúp "định vị" chunk đó trong tổng thể tài liệu lớn hơn

> **EN:**
> - Combine this context with the original chunk to create a "contextualized chunk"

**VI:** - Kết hợp phần ngữ cảnh này với chunk gốc để tạo thành một "contextualized chunk" (chunk đã được bổ sung ngữ cảnh)

> **EN:**
> - Use the contextualized chunk in your vector and BM25 indexes

**VI:** - Sử dụng contextualized chunk này cho các chỉ mục (index) vector và BM25 của bạn

> **EN:**
> For example, if you have a section about software engineering that mentions a 2023 incident, Claude might generate context like: "This section is from a larger report about a cross-discipline group. It includes mention of INC-2023-04-011, which is also mentioned in the Cybersecurity Analysis section."

**VI:** Ví dụ: nếu bạn có một mục về kỹ thuật phần mềm có nhắc đến một sự cố năm 2023, Claude có thể tạo ra phần ngữ cảnh như sau: "Mục này trích từ một báo cáo lớn hơn về một nhóm liên ngành. Nội dung có đề cập đến sự cố INC-2023-04-011, vốn cũng được nhắc tới trong mục Phân tích An ninh mạng (Cybersecurity Analysis)."

## Handling Large Documents
## Xử lý tài liệu kích thước lớn

> **EN:**
> A common problem is when your source document is too large to fit into Claude's context window. You can still use contextual retrieval by providing a reduced set of context:

**VI:** Một vấn đề thường gặp là tài liệu nguồn quá lớn, không thể đưa vừa vào context window (cửa sổ ngữ cảnh) của Claude. Bạn vẫn có thể áp dụng contextual retrieval bằng cách cung cấp một tập ngữ cảnh thu gọn hơn:

> **EN:**
> Instead of including the entire document, provide:

**VI:** Thay vì đưa vào toàn bộ tài liệu, hãy cung cấp:

> **EN:**
> - A few chunks from the start of the document (often containing summaries or abstracts)

**VI:** - Một vài chunk ở phần đầu tài liệu (thường chứa phần tóm tắt hoặc tổng quan)

> **EN:**
> - Chunks immediately before the chunk you're contextualizing

**VI:** - Các chunk nằm ngay trước chunk bạn đang bổ sung ngữ cảnh

> **EN:**
> This approach gives Claude enough information to understand the document structure and immediate context without overwhelming the prompt.

**VI:** Cách tiếp cận này cung cấp cho Claude đủ thông tin để hiểu cấu trúc tài liệu và ngữ cảnh liền kề mà không làm quá tải prompt.

## Implementation Example
## Ví dụ triển khai

> **EN:**
> Here's a basic function for adding context to chunks:

**VI:** Dưới đây là một hàm cơ bản để bổ sung ngữ cảnh cho các chunk:

```
def add_context(text_chunk, source_text):
    prompt = """
Write a short and succinct snippet of text to situate this chunk within the
overall source document for the purposes of improving search retrieval of the chunk.

Here is the original source document:
<document>
{source_text}
</document>

Here is the chunk we want to situate within the whole document:
<chunk>
{text_chunk}
</chunk>

Answer only with the succinct context and nothing else.
"""

    messages = []
    add_user_message(messages, prompt)
    result = chat(messages)

    return result["text"] + "\n" + text_chunk
```

> **EN:**
> For large documents, you can implement a strategy that selects relevant context chunks:

**VI:** Với các tài liệu lớn, bạn có thể triển khai một chiến lược chọn lọc các chunk ngữ cảnh liên quan:

```
# Add context to each chunk, then add to the retriever
num_start_chunks = 2
num_prev_chunks = 2

for i, chunk in enumerate(chunks):
    context_parts = []

    # Initial set of chunks from the start of the doc
    context_parts.extend(chunks[: min(num_start_chunks, len(chunks))])

    # Additional chunks ahead of the current chunk we're contextualizing
    start_idx = max(0, i - num_prev_chunks)
    context_parts.extend(chunks[start_idx:i])

    context = "\n".join(context_parts)

    contextualized_chunk = add_context(chunk, context)
    retriever.add_document({"content": contextualized_chunk})
```

## When to Use Contextual Retrieval
## Khi nào nên sử dụng Contextual Retrieval

> **EN:**
> This technique is most valuable when:

**VI:** Kỹ thuật này phát huy giá trị cao nhất khi:

> **EN:**
> - Your documents have complex internal relationships between sections

**VI:** - Tài liệu của bạn có mối liên hệ nội tại phức tạp giữa các mục

> **EN:**
> - Chunks reference concepts defined elsewhere in the document

**VI:** - Các chunk tham chiếu đến những khái niệm được định nghĩa ở vị trí khác trong tài liệu

> **EN:**
> - Understanding the document structure is important for accurate retrieval

**VI:** - Việc nắm bắt cấu trúc tài liệu đóng vai trò quan trọng để truy xuất chính xác

> **EN:**
> - You're working with technical documents, reports, or academic papers

**VI:** - Bạn đang xử lý các tài liệu kỹ thuật, báo cáo hoặc bài báo học thuật

> **EN:**
> While contextual retrieval adds processing time and cost (since you're making additional API calls), it can significantly improve retrieval accuracy for complex documents where context matters.

**VI:** Mặc dù contextual retrieval làm tăng thời gian xử lý và chi phí (do bạn phải thực hiện thêm các lệnh gọi API), kỹ thuật này có thể cải thiện đáng kể độ chính xác khi truy xuất đối với những tài liệu phức tạp mà ngữ cảnh đóng vai trò then chốt.

#### Downloads
#### Tải xuống

> **EN:**
> - [007_contextual.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289187) *(tải từ trang bài học)*

**VI:** - [007_contextual.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289187) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289187) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289187) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're going to take a look at another technique for improving the accuracy of our rag pipeline. This technique is known as contextual retrieval. The idea here is that whenever we take our original source document and split it up into chunks, each individual chunk no longer contains context of the original document. Contextual retrieval aims to fix this by adding in a pre-processing step before we insert each text chunk into our retriever database. So we're going to take each individual chunk that we have produced, and our original source document, and place it into this prompt and then send it off to Claude. This prompt, as you can read, is going to ask Claude to take a look at this individual text chunk and the contents of the overall source document. We then ask Claude to write out a little bit of text to situate or kind of place or add some context to the individual text chunk. We're then going to repeat this process for each text chunk we have over here on the left hand side.

**VI [00:00]:** Trong video này, chúng ta sẽ tìm hiểu một kỹ thuật khác giúp cải thiện độ chính xác cho pipeline RAG của mình. Kỹ thuật này có tên là contextual retrieval (truy xuất theo ngữ cảnh). Ý tưởng ở đây là bất cứ khi nào chúng ta lấy tài liệu nguồn ban đầu và chia nhỏ thành các chunk, từng chunk riêng lẻ sẽ không còn giữ được ngữ cảnh của tài liệu gốc nữa. Contextual retrieval giải quyết vấn đề này bằng cách thêm một bước tiền xử lý trước khi đưa từng đoạn văn bản vào cơ sở dữ liệu truy xuất. Cụ thể, chúng ta sẽ lấy từng chunk đã tạo ra cùng với tài liệu nguồn ban đầu, đưa cả hai vào prompt này rồi gửi cho Claude. Như bạn có thể thấy, prompt này yêu cầu Claude xem xét đoạn văn bản riêng lẻ đó trong mối tương quan với nội dung tổng thể của tài liệu nguồn. Sau đó, chúng ta yêu cầu Claude viết ra một đoạn ngắn nhằm định vị hoặc bổ sung ngữ cảnh cho chunk đó. Tiếp theo, chúng ta lặp lại quy trình này cho từng chunk văn bản ở phía bên trái đây.

> **EN [00:54]:** So as an example of the output we might get from this, let's imagine that we put in Section 1 software engineering right here, which includes a mention to that 2023 incident. And there's also a similar mention down inside of Section 2 cybersecurity analysis. The added context that Claude might generate could look like this, might say something like this is a section from a larger report, and this section includes a mention of this incident, and that incident is also mentioned in this other section. So now we're taking this input chunk and adding some additional ties to the larger document. Once Claude generates this extra little bit of context, we're then going to join together that context with this input text into something that we refer to as our contextualized chunk. So right here is the extra context that Claude generated, and out here is the original chunk text. We will then use this contextualized chunk as the input to our vector index and our BM25 index as well. Now right away, a very common problem that you're probably going to run into. Your original source document right here, we're saying that we want to take all of the text out of that

**VI [00:54]:** Để minh họa cho kết quả có thể nhận được, hãy hình dung chúng ta đưa vào Mục 1 về kỹ thuật phần mềm ở đây, trong đó có nhắc đến sự cố năm 2023. Và ở Mục 2 về phân tích an ninh mạng bên dưới cũng có một đề cập tương tự. Phần ngữ cảnh bổ sung mà Claude tạo ra có thể trông như thế này: đại loại như đây là một mục trích từ một báo cáo lớn hơn, mục này có nhắc đến sự cố đó, và sự cố này cũng được đề cập trong mục kia. Như vậy, chúng ta đang lấy chunk đầu vào và tạo thêm các mối liên kết với tài liệu lớn hơn. Khi Claude đã tạo ra đoạn ngữ cảnh bổ sung này, chúng ta sẽ ghép phần ngữ cảnh đó với văn bản đầu vào để tạo thành thứ gọi là contextualized chunk. Phần này chính là ngữ cảnh bổ sung do Claude tạo ra, còn phần ngoài này là văn bản gốc của chunk. Sau đó, chúng ta sẽ sử dụng contextualized chunk này làm đầu vào cho cả chỉ mục vector lẫn chỉ mục BM25. Tuy nhiên, có một vấn đề rất phổ biến mà bạn gần như chắc chắn sẽ gặp phải ngay lập tức. Với tài liệu nguồn ban đầu ở đây, chúng ta đang muốn lấy toàn bộ văn bản từ

> **EN [01:58]:** original document and put it into a single prompt and then send that off to Claude. In many cases, this original source document might be simply too large to fit into Claude by itself. If you're in that scenario, don't worry, there's still a way we can make use of contextual retrieval. If our source document is too large to fit into a single prompt, here's what we might do. Let's imagine that we are trying to contextualize chunk 9 down here. So this is the one that we really want to feed into Claude, and ideally, we would provide the original source document in its entirety. But instead, we might decide to include some of the chunks from the very start of the document, so maybe chunks 1, 2, and 3 right here, and then some of the chunks right before chunk 9.

**VI [01:58]:** tài liệu gốc đó, đưa hết vào một prompt duy nhất rồi gửi cho Claude. Trong nhiều trường hợp, tài liệu nguồn ban đầu có thể quá lớn nên không thể đưa trọn vẹn vào Claude. Nếu gặp tình huống đó, bạn đừng lo, chúng ta vẫn có cách áp dụng contextual retrieval. Nếu tài liệu nguồn quá lớn để gói gọn trong một prompt, chúng ta có thể làm như sau. Hãy giả sử bạn đang muốn bổ sung ngữ cảnh cho chunk 9 ở dưới này. Đây là đoạn mà chúng ta thực sự muốn đưa vào Claude, và lý tưởng nhất là cung cấp toàn bộ tài liệu nguồn gốc. Nhưng thay vào đó, chúng ta có thể chọn lọc đưa vào một số chunk ngay từ đầu tài liệu — chẳng hạn các chunk 1, 2 và 3 ở đây — cùng với một vài chunk nằm ngay trước chunk 9.

> **EN [02:36]:** The idea here is that the starter chunks at the very top of the document provide possibly a summary or an abstract or something to kind of explain what the entire document is about. And then the chunks right before chunk 9 are going to provide some context for chunk 9 itself. And chunk 4, 5, 6, while they might be important, they're probably not going to provide quite as much context as all the others that we might include for chunk 9. So this is how we can significantly tear down the amount of text we're going to push into Claude to provide this context when trying to contextualize chunk 9. Now, once again, let's take a look at a Jupiter notebook to get a better idea of how this stuff works. All right, so back over here, I've opened up a new notebook called 007 underscore contextual. We still have a ton of helper code, and then I've added in a new cell with a function named add_context. This function is going to take in a single text chunk that we're trying to generate some context for, and some source text.

**VI [02:36]:** Ý tưởng ở đây là những chunk mở đầu ở phần trên cùng của tài liệu thường chứa phần tóm tắt, khái quát hoặc nội dung giải thích tổng quan toàn bộ tài liệu nói về gì. Còn những chunk nằm ngay trước chunk 9 sẽ cung cấp ngữ cảnh trực tiếp cho bản thân chunk 9. Trong khi đó, các chunk 4, 5, 6 tuy có thể quan trọng nhưng nhiều khả năng không mang lại nhiều ngữ cảnh bằng những phần còn lại mà chúng ta giữ lại cho chunk 9. Nhờ vậy, chúng ta có thể cắt giảm đáng kể lượng văn bản cần gửi cho Claude để tạo ngữ cảnh cho chunk 9. Bây giờ, hãy cùng mở một Jupyter notebook lên để hiểu rõ hơn cách hoạt động thực tế của kỹ thuật này. Được rồi, quay lại đây, tôi đã mở một notebook mới có tên 007_contextual. Chúng ta vẫn có sẵn rất nhiều đoạn mã hỗ trợ, và tôi đã thêm một cell mới chứa hàm có tên add_context. Hàm này sẽ nhận vào một chunk văn bản đơn lẻ mà chúng ta muốn tạo ngữ cảnh, cùng với một phần văn bản nguồn.

> **EN [03:32]:** So that would be the text from the original source document. We're going to ask Claude to write out some succinct context to kind of place or give us a better idea of what this particular text chunk is really all about in the context of the larger document. We're then going to get back our response. We're going to add together whatever response we got with the original text chunk and return it. So I'm going to run that cell and I've already ran all the cells above it. Now let's test this out really quickly. So I'm going to chunk the source document like so. I'm going to add in a new cell right here and I'm going to call add_context with chunks at five and the report text. And let's see what we get out.

**VI [03:32]:** Đó chính là văn bản từ tài liệu nguồn ban đầu. Chúng ta sẽ yêu cầu Claude viết ra một đoạn ngữ cảnh súc tích nhằm định vị hoặc giúp hiểu rõ hơn đoạn văn bản cụ thể này thực sự nói về điều gì trong bối cảnh của tài liệu lớn hơn. Sau đó chúng ta nhận về phản hồi, ghép phần phản hồi đó với chunk văn bản gốc rồi trả về kết quả. Giờ tôi sẽ chạy cell này — tôi đã chạy tất cả các cell phía trên rồi. Hãy thử kiểm tra nhanh kết quả nhé. Tôi sẽ chia chunk tài liệu nguồn như thế này. Tiếp theo, tôi thêm một cell mới ở đây và gọi hàm add_context với chunks tại vị trí 5 và văn bản báo cáo. Hãy xem kết quả nhận được là gì.

> **EN [04:18]:** All right, here's my output. Now, this might look like a lot, but remember, this is both the added context, which is really just that part right there, plus the text from the original chunk, so section two software engineering right there. So in this case, our added context says this is a chunk of section two from this larger report, and it is following the methodology and it's before financial analysis, and it is a part of a larger report that covers 10 separate research domains. So I would say this is some pretty effective context. It really gives us a better idea of what this individual section is a part of, the nature of the surrounding report or the surrounding document around it. All right, so next up, in the next cell down, I'm going to still create my two indexes and the retriever, and then here's where things start to get interesting. So again, if we have a really large source document where we can't fit everything into a single prompt, we might use this little extra strategy where we include just some starter chunks and the chunks from right before the chunk that we're trying to situate. That's

**VI [04:18]:** Được rồi, đây là kết quả đầu ra. Trông có vẻ hơi dài, nhưng hãy nhớ rằng đây là sự kết hợp của cả phần ngữ cảnh được bổ sung — thực chất chỉ là đoạn ngay đây — cộng với văn bản của chunk gốc, tức là Mục 2 về kỹ thuật phần mềm ở phía dưới. Trong trường hợp này, phần ngữ cảnh được thêm vào cho biết đây là một chunk thuộc Mục 2 của báo cáo lớn hơn, nằm ngay sau phần phương pháp luận và trước phần phân tích tài chính, đồng thời thuộc về một báo cáo tổng thể bao quát 10 lĩnh vực nghiên cứu riêng biệt. Có thể nói đây là phần ngữ cảnh rất hiệu quả. Nó thực sự giúp chúng ta hình dung rõ hơn mục riêng lẻ này thuộc về phần nào, cũng như bản chất của báo cáo hay tài liệu bao quanh nó. Tiếp theo, ở cell bên dưới, tôi vẫn sẽ tạo hai chỉ mục và bộ truy xuất (retriever), và từ đây mọi thứ bắt đầu trở nên thú vị hơn. Một lần nữa, nếu chúng ta có một tài liệu nguồn quá lớn không thể đưa hết vào một prompt duy nhất, chúng ta có thể áp dụng thêm chiến lược nhỏ này: chỉ đưa vào một vài chunk mở đầu cùng các chunk nằm ngay trước chunk mà chúng ta đang cần định vị. Điều đó

> **EN [05:22]:** what this code right here does. I've got some configurable variables right here, so we are going to try to take two chunks from the very start of the report, and then two chunks from right before the chunk that we are trying to contextualize. I've then got some code to make sure we don't get any duplicates or anything like that. I'm going to get all that context from the report, join it together, and then pass it off to the add_context function with the chunk that we're currently operating on. Once we get back that contextualized chunk, we will add it into our retriever. So I'm going to run this. This will take a while to complete because we are generating context for every section inside of our report. Well, once it is done, we can then go down and test it out.

**VI [05:22]:** những gì đoạn code ngay đây thực hiện. Tôi có một vài biến cấu hình ở đây, vì vậy chúng ta sẽ lấy hai chunk (đoạn văn bản) ngay từ đầu báo cáo, rồi lấy thêm hai chunk ngay trước chunk mà chúng ta đang cần bổ sung ngữ cảnh. Tiếp theo, tôi có một đoạn code để đảm bảo không bị trùng lặp hay phát sinh vấn đề tương tự. Tôi sẽ lấy toàn bộ phần ngữ cảnh đó từ báo cáo, ghép chúng lại với nhau, rồi truyền vào hàm add_context cùng với chunk hiện tại đang xử lý. Khi nhận lại được chunk đã bổ sung ngữ cảnh, chúng ta sẽ thêm nó vào retriever của mình. Giờ tôi sẽ chạy đoạn này. Quá trình này sẽ mất một lúc để hoàn tất vì chúng ta đang tạo ngữ cảnh cho mọi phần bên trong báo cáo. Khi chạy xong, chúng ta có thể kéo xuống dưới và kiểm thử.

> **EN [06:02]:** Now, in this case, using the same query right here of what did the entering team do with Incident 2023, we're probably still going to get some really good output because we already had good output. But you can imagine that by including this extra context, if we add a much more complex document with individual text chunks or sections that have a lot more ties between the overall document, well, then I would expect this contextual retrieval technique to give me some better accuracy.

**VI [06:02]:** Trong trường hợp này, khi dùng lại đúng câu truy vấn ở đây là nhóm entering đã làm gì với Incident 2023, có lẽ chúng ta vẫn sẽ nhận được kết quả rất tốt vì vốn dĩ đầu ra trước đó đã tốt sẵn rồi. Nhưng bạn có thể hình dung rằng nhờ việc đưa thêm phần ngữ cảnh này vào, nếu chúng ta xử lý một tài liệu phức tạp hơn nhiều với các chunk văn bản riêng lẻ hoặc những phần có nhiều mối liên hệ qua lại với tổng thể tài liệu, thì khi đó tôi kỳ vọng kỹ thuật contextual retrieval (truy xuất theo ngữ cảnh) này sẽ giúp đạt được độ chính xác cao hơn.
