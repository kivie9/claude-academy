# 6.9 — Contextual retrieval
**Tiêu đề (VI):** Truy xuất theo ngữ cảnh (Contextual retrieval)
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778
- **Bản tiếng Anh nguyên gốc:** [`09-contextual-retrieval.en.md`](./09-contextual-retrieval.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Contextual retrieval is a technique that improves RAG pipeline accuracy by solving a fundamental problem: when you split a document into chunks, each chunk loses its connection to the broader document context.

**VI:** Contextual retrieval (truy xuất theo ngữ cảnh) là một kỹ thuật giúp cải thiện độ chính xác của RAG pipeline bằng cách giải quyết một vấn đề cốt lõi: khi bạn chia một tài liệu thành nhiều chunk (đoạn văn bản nhỏ), mỗi chunk sẽ mất đi sự liên kết với ngữ cảnh tổng thể của tài liệu đó.

> **EN:**
> The basic idea is simple. After chunking your source document, you ask Claude to add context to each chunk before storing it in your retriever database. This pre-processing step helps "situate" each chunk within the larger document.

**VI:** Ý tưởng cơ bản rất đơn giản. Sau khi chia nhỏ tài liệu gốc thành các chunk, bạn yêu cầu Claude bổ sung ngữ cảnh cho từng chunk trước khi lưu vào cơ sở dữ liệu truy xuất (retriever database). Bước tiền xử lý này giúp "định vị" mỗi chunk trong bối cảnh của tài liệu lớn hơn.

## How It Works
## Cách hoạt động

> **EN:**
> For each text chunk, you send both the chunk and the original source document to Claude with a prompt like this:

**VI:** Với mỗi chunk văn bản, bạn gửi cả chunk đó lẫn tài liệu gốc ban đầu cho Claude kèm theo một prompt như sau:

```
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
```

> **EN:**
> Claude might generate context like: "This section is from a larger report about a cross-discipline group. It includes mention of INC-2023-04-011, which is also mentioned in the Cybersecurity Analysis section."

**VI:** Claude có thể tạo ra phần ngữ cảnh như sau: "Phần này thuộc một báo cáo lớn hơn về một nhóm liên ngành. Trong đó có đề cập đến mã sự cố INC-2023-04-011, vốn cũng được nhắc tới trong mục Cybersecurity Analysis."

> **EN:**
> You then combine this generated context with the original chunk text to create a "contextualized chunk" that gets stored in your vector and BM25 indexes.

**VI:** Sau đó, bạn kết hợp phần ngữ cảnh vừa được tạo này với nội dung chunk gốc để tạo thành một "contextualized chunk" (chunk đã được bổ sung ngữ cảnh) và lưu vào các chỉ mục vector index và BM25 index của bạn.

## Handling Large Documents
## Xử lý tài liệu kích thước lớn

> **EN:**
> If your source document is too large to fit in a single prompt, you can provide a reduced set of context instead of the entire document.

**VI:** Nếu tài liệu gốc của bạn quá lớn để đưa gọn vào một prompt duy nhất, bạn có thể cung cấp một tập ngữ cảnh rút gọn thay vì toàn bộ tài liệu.

> **EN:**
> For any given chunk you're contextualizing, include:

**VI:** Với bất kỳ chunk nào bạn đang bổ sung ngữ cảnh, hãy đính kèm:

> **EN:**
> - A few chunks from the start of the document (often containing summaries or abstracts)

**VI:** - Một vài chunk ở phần đầu tài liệu (thường chứa phần tóm tắt hoặc tổng quan)

> **EN:**
> - Chunks immediately preceding the target chunk (providing local context)

**VI:** - Các chunk nằm ngay trước chunk mục tiêu (cung cấp ngữ cảnh cục bộ)

> **EN:**
> This approach gives Claude enough information to generate meaningful context without overwhelming the prompt with the entire document.

**VI:** Cách tiếp cận này cung cấp cho Claude đủ thông tin để tạo ra ngữ cảnh có ý nghĩa mà không làm quá tải prompt bằng toàn bộ tài liệu.

## Implementation Example
## Ví dụ triển khai

> **EN:**
> Here's a basic implementation of the contextual retrieval function:

**VI:** Dưới đây là một ví dụ triển khai cơ bản cho hàm contextual retrieval:

```
def add_context(text_chunk, source_text):
    prompt = f"""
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
> When processing your document chunks, you'd loop through each one and generate contextualized versions:

**VI:** Khi xử lý các chunk của tài liệu, bạn sẽ lặp qua từng chunk và tạo ra các phiên bản đã được bổ sung ngữ cảnh:

```
# Add context to each chunk, then add to the retriever
for i, chunk in enumerate(chunks):
    # Build context from start chunks and preceding chunks
    context_parts = []
    context_parts.extend(chunks[:min(num_start_chunks, len(chunks))])

    start_idx = max(0, i - num_prev_chunks)
    context_parts.extend(chunks[start_idx:i])

    context = "\n".join(context_parts)

    contextualized_chunk = add_context(chunk, context)
    retriever.add_document({"content": contextualized_chunk})
```

## Expected Results
## Kết quả kỳ vọng

> **EN:**
> The generated context provides valuable information about document structure and relationships. For example, Claude might describe a chunk as "Section 2 of an Annual Interdisciplinary Research Review, detailing software engineering efforts to resolve stability issues in Project Phoenix. It follows the Methodology section and precedes Financial Analysis, forming part of a comprehensive report that covers ten research domains across the organization."

**VI:** Phần ngữ cảnh được tạo ra cung cấp thông tin giá trị về cấu trúc và mối liên hệ trong tài liệu. Ví dụ, Claude có thể mô tả một chunk là "Mục 2 của Báo cáo Đánh giá Nghiên cứu Liên ngành Thường niên, trình bày chi tiết các nỗ lực kỹ thuật phần mềm nhằm khắc phục sự cố ổn định trong Dự án Phoenix. Phần này nằm sau mục Methodology và đứng trước mục Financial Analysis, thuộc một báo cáo toàn diện bao quát mười lĩnh vực nghiên cứu trong toàn tổ chức."

> **EN:**
> This additional context helps the retrieval system better understand not just what each chunk contains, but how it fits into the larger document structure and relates to other sections. While you might not see dramatic improvements with simple documents, contextual retrieval becomes increasingly valuable as your documents become more complex with intricate cross-references and dependencies between sections.

**VI:** Ngữ cảnh bổ sung này giúp hệ thống truy xuất hiểu rõ hơn không chỉ nội dung bên trong từng chunk, mà còn cách chunk đó khớp vào cấu trúc tài liệu lớn hơn và liên hệ với các phần khác ra sao. Dù với những tài liệu đơn giản bạn có thể chưa thấy sự cải thiện rõ rệt, nhưng contextual retrieval sẽ ngày càng phát huy giá trị khi tài liệu của bạn trở nên phức tạp hơn với nhiều tham chiếu chéo và phụ thuộc đan xen giữa các phần.

#### Downloads
#### Tải xuống

> **EN:**
> - [007_contextual.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778) *(tải từ trang bài học)*

**VI:** - [007_contextual.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276778) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** In this video, we're gonna take a look at another technique for improving the accuracy of our rag pipeline. This technique is known as contextual retrieval. The idea here is that whenever we take our original source document and split it up into chunks, each individual chunk no longer contains context of the original document. Contextual retrieval aims to fix this by adding in a pre-processing step before we insert each text chunk into our retriever database. So we're going to take each individual chunk that we have produced and our original source document and place it into this prompt and then send it off to Claude. This prompt, as you can read, is gonna ask Claude to take a look at this individual text chunk and the contents of the overall source document.

**VI [00:00]:** Trong video này, chúng ta sẽ tìm hiểu thêm một kỹ thuật khác để cải thiện độ chính xác cho RAG pipeline. Kỹ thuật này được gọi là contextual retrieval (truy xuất theo ngữ cảnh). Ý tưởng ở đây là bất cứ khi nào chúng ta lấy tài liệu gốc ban đầu và chia nhỏ thành các chunk, từng chunk riêng lẻ sẽ không còn giữ được ngữ cảnh của tài liệu gốc nữa. Contextual retrieval giải quyết vấn đề này bằng cách thêm vào một bước tiền xử lý trước khi chèn từng chunk văn bản vào cơ sở dữ liệu truy xuất. Cụ thể, chúng ta sẽ lấy từng chunk đã tạo cùng với tài liệu gốc ban đầu, đưa vào prompt này rồi gửi đến Claude. Như bạn có thể thấy, prompt này sẽ yêu cầu Claude xem xét chunk văn bản riêng lẻ đó cùng với nội dung tổng thể của tài liệu gốc.

> **EN [00:41]:** We then ask Claude to write out a little bit of text to situate or kind of place or add some context to the individual text chunk. We're then going to repeat this process for each text chunk we have over here on the left-hand side. So as an example of the output we might get from this, let's imagine that we put in section one, software engineering right here, which includes a mention to that 2023 incident. And there's also a similar mention down inside of section two, cybersecurity analysis. The added context that Claude might generate could look like this. Might say something like this is a section from a larger report and this section includes a mention of this incident and that incident is also mentioned in this other section.

**VI [00:41]:** Sau đó, chúng ta yêu cầu Claude viết ra một đoạn ngắn để định vị hoặc bổ sung ngữ cảnh cho chunk văn bản riêng lẻ đó. Chúng ta sẽ lặp lại quy trình này cho từng chunk văn bản ở phía bên trái. Để minh họa cho kết quả đầu ra có thể nhận được, hãy hình dung chúng ta đưa vào mục một, software engineering ở đây, trong đó có nhắc đến sự cố năm 2023. Và bên dưới ở mục hai, cybersecurity analysis, cũng có một đề cập tương tự. Phần ngữ cảnh bổ sung mà Claude tạo ra có thể trông như thế này: đại loại như đây là một phần trích từ báo cáo lớn hơn, phần này có đề cập đến sự cố này và sự cố đó cũng được nhắc đến trong một mục khác.

> **EN [01:22]:** So now we're taking this input chunk and adding some additional ties to the larger document. Once Claude generates this extra little bit of context, we're then going to join together that context with this input text into something that we're referred to as our contextualized chunk. So right here is the extra context that Claude generated and out here is the original chunk text. We will then use this contextualized chunk as the input to our vector index and our BM25 index as well. Now right away a very common problem that you're probably going to run into, your original source document right here, we're saying that we want to take all the text out of that original document and put it into a single prompt and then send that off to Claude.

**VI [01:22]:** Như vậy, chúng ta đang lấy chunk đầu vào này và bổ sung thêm các mối liên kết với tài liệu lớn hơn. Một khi Claude tạo ra đoạn ngữ cảnh ngắn này, chúng ta sẽ ghép phần ngữ cảnh đó với văn bản đầu vào thành thứ gọi là contextualized chunk (chunk đã được bổ sung ngữ cảnh). Ngay tại đây là phần ngữ cảnh bổ sung do Claude tạo ra, còn bên ngoài này là nội dung chunk gốc. Sau đó, chúng ta sẽ dùng contextualized chunk này làm đầu vào cho cả vector index và BM25 index. Tuy nhiên, có một vấn đề rất phổ biến mà bạn có thể gặp ngay lập tức: với tài liệu gốc ở đây, chúng ta đang nói đến việc lấy toàn bộ văn bản từ tài liệu gốc đó, đưa vào một prompt duy nhất rồi gửi đến Claude.

> **EN [02:02]:** In many cases, this original source document might be simply too large to fit into Claude by itself. If you're in that scenario, don't worry, there's still a way we can make use of contextual retrieval. If our source document is too large to fit into a single prompt, here's what we might do. Let's imagine that we are trying to contextualize chunk nine down here. So this is the one that we really want to feed into Claude and ideally we would provide the original source document in its entirety. But instead we might decide to include some of the chunks from the very start of the document. So maybe chunks one, two, and three right here. And then some of the chunks right before chunk nine. The idea here is that the starter chunks at the very top of the document provide possibly a summary or an abstract or something to kind of explain what the entire document is about.

**VI [02:02]:** Trong nhiều trường hợp, bản thân tài liệu gốc này có thể quá lớn để đưa trọn vẹn vào Claude. Nếu rơi vào tình huống đó, bạn đừng lo, vẫn có cách để chúng ta áp dụng contextual retrieval. Nếu tài liệu gốc quá lớn để vừa trong một prompt duy nhất, đây là cách chúng ta có thể làm. Hãy hình dung chúng ta đang muốn bổ sung ngữ cảnh cho chunk số chín ở dưới này. Đây là chunk mà chúng ta thực sự muốn đưa vào Claude, và lý tưởng nhất là cung cấp toàn bộ tài liệu gốc ban đầu. Nhưng thay vào đó, chúng ta có thể chọn đính kèm một vài chunk từ ngay phần đầu tài liệu, chẳng hạn như chunk một, hai và ba ở đây, cùng với một số chunk nằm ngay trước chunk số chín. Ý tưởng là các chunk mở đầu ở phần trên cùng của tài liệu sẽ cung cấp phần tóm tắt, tổng quan hoặc thông tin giúp giải thích toàn bộ tài liệu nói về điều gì.

> **EN [02:46]:** And then the chunks right before chunk nine are going to provide some context for chunk nine itself. And chunk four, five, and six, while they might be important, they're probably not going to provide quite as much context as all the others that we might include for chunk nine. So this is how we can significantly pair down the amount of text we're going to push into Claude to provide this context when trying to contextualize chunk nine. Now once again, let's take a look at a Jupyter notebook to get a better idea of how this stuff works. All right, so back over here, I've opened up a new notebook called 007_contextual. We still have a ton of helper code. And then I've added in a new cell with a function named add context.

**VI [02:46]:** Còn các chunk ngay trước chunk số chín sẽ cung cấp ngữ cảnh trực tiếp cho chính chunk số chín. Trong khi đó, các chunk bốn, năm và sáu tuy có thể quan trọng nhưng nhiều khả năng sẽ không cung cấp nhiều ngữ cảnh hữu ích cho chunk số chín bằng những chunk kia. Nhờ vậy, chúng ta có thể cắt giảm đáng kể lượng văn bản cần gửi cho Claude để tạo ngữ cảnh khi xử lý chunk số chín. Bây giờ, hãy cùng xem lại một Jupyter notebook để hiểu rõ hơn cách hoạt động của kỹ thuật này. Được rồi, quay lại đây, tôi đã mở một notebook mới tên là `007_contextual`. Chúng ta vẫn có sẵn rất nhiều mã hỗ trợ, và tôi đã thêm một cell mới chứa hàm tên là `add context`.

> **EN [03:25]:** This function is going to take in a single text chunk that we're trying to generate some context for and some source text. So that would be the text from the original source document. We're then going to ask Claude to write out some succinct context to kind of place or give us a better idea of what this particular text chunk is really all about in the context of the larger document. We're then going to get back our response. We're going to add together whatever response we got with the original text chunk and return it. So I'm going to run that cell and I've already ran all the cells above it. Now let's test this out really quickly. So I'm going to chunk the source document like so.

**VI [03:25]:** Hàm này sẽ nhận vào một chunk văn bản mà chúng ta đang muốn tạo ngữ cảnh cùng với văn bản gốc — tức là nội dung từ tài liệu gốc ban đầu. Tiếp theo, chúng ta sẽ yêu cầu Claude viết ra một phần ngữ cảnh súc tích để định vị và giúp hiểu rõ hơn chunk văn bản này thực sự nói về điều gì trong bối cảnh của tài liệu lớn hơn. Sau đó, chúng ta nhận lại phản hồi, ghép phần phản hồi thu được với chunk văn bản gốc rồi trả về kết quả. Giờ tôi sẽ chạy cell này, và tôi cũng đã chạy toàn bộ các cell phía trên rồi. Hãy kiểm tra nhanh nhé. Tôi sẽ chia nhỏ tài liệu gốc thành các chunk như thế này.

> **EN [04:04]:** I'm going to add in a new cell right here and I'm going to call add context with chunks at five and the report text. And let's see what we get out. All right, here's my output. Now this might look like a lot, but remember this is both the added context, which is really just that part right there, plus the text from the original chunk. So section two software engineering right there. So in this case, our added context says, this is a chunk of section two from this larger report and it is following the methodology and it's before financial analysis and it is a part of a larger report that covers 10 separate research domains.

**VI [04:04]:** Tôi sẽ thêm một cell mới ngay tại đây và gọi hàm `add context` với `chunks` ở vị trí số 5 và phần văn bản báo cáo. Hãy xem chúng ta nhận được gì nhé. Rồi, đây là kết quả đầu ra. Trông có vẻ khá dài, nhưng hãy nhớ rằng kết quả này bao gồm cả phần ngữ cảnh được bổ sung — thực chất chỉ là đoạn ngay ở đây — cộng với nội dung từ chunk gốc, tức là mục hai software engineering ngay bên dưới. Trong trường hợp này, phần ngữ cảnh bổ sung cho biết: đây là một chunk thuộc mục hai của báo cáo lớn hơn, nằm sau phần phương pháp luận (methodology), đứng trước phần phân tích tài chính (financial analysis) và là một phần của báo cáo lớn bao quát 10 lĩnh vực nghiên cứu riêng biệt.

> **EN [04:45]:** So I would say this is some pretty effective context. It really gives us a better idea of what this individual section is a part of, kind of the nature of the surrounding report or the surrounding document around it. All right, so next up in the next cell down, I'm going to still create my two indexes and the retriever. And then here's where things start to get interesting. So again, if we have a really large source document where we can't fit everything into a single prompt, we might use this little extra strategy where we include just some starter chunks and then chunks from right before the chunk that we're trying to situate. That's what this code right here does.

**VI [04:45]:** Có thể nói đây là một phần ngữ cảnh khá hiệu quả. Nó thực sự giúp chúng ta hiểu rõ hơn phần riêng lẻ này thuộc về đâu, cũng như bản chất của báo cáo hay tài liệu bao quanh nó. Được rồi, tiếp theo ở cell bên dưới, tôi vẫn sẽ tạo hai index và retriever của mình. Và từ đây mọi thứ bắt đầu trở nên thú vị. Một lần nữa, nếu chúng ta có một tài liệu nguồn rất lớn không thể đưa toàn bộ vào trong một prompt duy nhất, chúng ta có thể dùng thêm chiến lược nhỏ này: chỉ đưa vào một vài chunk mở đầu và các chunk nằm ngay trước chunk mà chúng ta đang cần định vị ngữ cảnh. Đó chính là những gì đoạn mã này thực hiện.

> **EN [05:23]:** I've got some configurable variables right here. So we are going to try to take two chunks from the very start of the report and then two chunks from right before the chunk that we are trying to contextualize. I've then got some code to make sure we don't get any duplicates or anything like that. I'm going to get all that context from the report, join it together and then pass it off to the add context function with the chunk that we're currently operating on. Once we get back that contextualized chunk, we will add it into our retriever. So I'm going to run this. This will take a while to complete because we are generating context for every section inside of our report. But once it is done, we can then go down and test it out.

**VI [05:23]:** Tôi có một vài biến có thể cấu hình ngay tại đây. Chúng ta sẽ thử lấy hai chunk từ ngay phần đầu của báo cáo, sau đó lấy thêm hai chunk nằm ngay trước chunk mà chúng ta đang muốn bổ sung ngữ cảnh. Tiếp theo tôi có một đoạn mã để đảm bảo không bị trùng lặp hay gặp vấn đề tương tự. Tôi sẽ lấy toàn bộ phần ngữ cảnh đó từ báo cáo, ghép chúng lại với nhau rồi truyền vào hàm add context cùng với chunk mà chúng ta đang xử lý. Sau khi nhận lại chunk đã được bổ sung ngữ cảnh, chúng ta sẽ thêm nó vào retriever. Bây giờ tôi sẽ chạy đoạn mã này. Quá trình này sẽ mất một lúc để hoàn tất vì chúng ta đang tạo ngữ cảnh cho mọi phần bên trong báo cáo. Nhưng sau khi xong, chúng ta có thể kéo xuống và kiểm thử ngay.

> **EN [06:01]:** Now in this case, using the same query right here of what did the engineering team do with incident 2023, we're probably still going to get some really good output because we already had good output. But you can imagine that by including this extra context, if we add a much more complex document with individual text chunks or sections that have a lot more ties between the overall document, well, then I would expect this contextual retrieval technique to give me some better accuracy.

**VI [06:01]:** Trong trường hợp này, khi sử dụng cùng một truy vấn ngay tại đây là đội ngũ kỹ thuật đã làm gì với sự cố 2023, có lẽ chúng ta vẫn sẽ nhận được kết quả rất tốt vì vốn dĩ kết quả trước đó đã tốt rồi. Nhưng bạn có thể hình dung rằng nhờ việc đưa thêm phần ngữ cảnh bổ sung này vào, nếu chúng ta nạp một tài liệu phức tạp hơn nhiều với các chunk văn bản hoặc các phần riêng lẻ có nhiều mối liên hệ chặt chẽ hơn với tổng thể tài liệu, thì tôi kỳ vọng kỹ thuật contextual retrieval này sẽ mang lại độ chính xác cao hơn.
