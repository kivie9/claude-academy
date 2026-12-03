# 6.2 — Text chunking strategies
**Tiêu đề (VI):** Chiến lược chia nhỏ văn bản
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782
- **Bản tiếng Anh nguyên gốc:** [`02-text-chunking-strategies.en.md`](./02-text-chunking-strategies.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> Text chunking is one of the most critical steps in building a RAG (Retrieval Augmented Generation) pipeline. How you break up your documents directly impacts the quality of your entire system. A poor chunking strategy can lead to irrelevant context being inserted into your prompts, causing your AI to give completely wrong answers.

**VI:** Chia nhỏ văn bản (text chunking) là một trong những bước quan trọng nhất khi xây dựng pipeline RAG (Retrieval Augmented Generation). Cách bạn tách tài liệu ảnh hưởng trực tiếp đến chất lượng của toàn bộ hệ thống. Một chiến lược chunking kém có thể dẫn đến việc đưa ngữ cảnh không liên quan vào các prompt của bạn, khiến AI trả lời sai hoàn toàn.

> **EN:**
> Consider this example: you have a document with sections on medical research and software engineering. If you chunk poorly, a user asking "How many bugs did engineers fix this year?" might get information about medical research instead of software engineering, simply because the medical section happened to contain the word "bug" in a different context.

**VI:** Hãy xem xét ví dụ sau: bạn có một tài liệu gồm các phần về nghiên cứu y khoa và kỹ thuật phần mềm. Nếu bạn chia chunk không tốt, một người dùng hỏi "Năm nay các kỹ sư đã sửa bao nhiêu bug?" có thể nhận lại thông tin về nghiên cứu y khoa thay vì kỹ thuật phần mềm, chỉ vì phần y khoa tình cờ có từ "bug" trong một ngữ cảnh khác.

> **EN:**
> This demonstrates why chunking strategy matters so much. The goal is to create chunks that maintain semantic coherence and provide useful context when retrieved.

**VI:** Điều này cho thấy lý do vì sao chiến lược chunking (chia nhỏ văn bản) lại quan trọng đến vậy. Mục tiêu là tạo ra các chunk vừa duy trì được tính mạch lạc về mặt ngữ nghĩa, vừa cung cấp ngữ cảnh hữu ích khi được truy xuất.

## Three Main Chunking Strategies
## Ba chiến lược chunking chính

> **EN:**
> There are three primary approaches to dividing text into chunks:

**VI:** Có ba hướng tiếp cận chính để chia văn bản thành các chunk:

> **EN:**
> - Size-based: Divide text into strings of equal length

**VI:** - Dựa trên kích thước (Size-based): Chia văn bản thành các chuỗi có độ dài bằng nhau

> **EN:**
> - Structure-based: Split based on document structure (headers, paragraphs, sections)

**VI:** - Dựa trên cấu trúc (Structure-based): Tách dựa theo cấu trúc tài liệu (tiêu đề, đoạn văn, các mục)

> **EN:**
> - Semantic-based: Group related sentences or sections using NLP techniques

**VI:** - Dựa trên ngữ nghĩa (Semantic-based): Nhóm các câu hoặc phần liên quan lại với nhau bằng các kỹ thuật NLP

## Size-Based Chunking
## Chunking theo kích thước (Size-Based Chunking)

> **EN:**
> Size-based chunking is the most straightforward approach. You simply divide your document into chunks of roughly equal character or word count. It's easy to implement and works reliably across different document types.

**VI:** Chunking dựa trên kích thước là cách tiếp cận đơn giản nhất. Bạn chỉ cần chia tài liệu thành các chunk có số lượng ký tự hoặc số từ gần bằng nhau. Cách này dễ triển khai và hoạt động ổn định trên nhiều loại tài liệu khác nhau.

> **EN:**
> However, this approach has clear downsides:

**VI:** Tuy nhiên, cách tiếp cận này có những nhược điểm rõ rệt:

> **EN:**
> - Words get cut off mid-sentence

**VI:** - Từ bị cắt ngang giữa câu

> **EN:**
> - Chunks lose important context from surrounding text

**VI:** - Các chunk mất đi ngữ cảnh quan trọng từ phần văn bản xung quanh

> **EN:**
> - Related content might be split across multiple chunks

**VI:** - Nội dung liên quan có thể bị tách rời sang nhiều chunk khác nhau

## Adding Overlap
## Thêm phần chồng lấp (Overlap)

> **EN:**
> To address the context problem, you can implement an overlap strategy. Each chunk includes some characters from neighboring chunks, providing additional context and ensuring important information isn't lost at chunk boundaries.

**VI:** Để giải quyết vấn đề thiếu ngữ cảnh, bạn có thể áp dụng chiến lược chồng lấp (overlap). Mỗi chunk sẽ bao gồm một số ký tự từ các chunk lân cận, giúp bổ sung ngữ cảnh và đảm bảo thông tin quan trọng không bị mất tại ranh giới giữa các chunk.

> **EN:**
> While this creates some duplication, the trade-off is usually worth it for the improved context each chunk receives.

**VI:** Dù cách này tạo ra một phần nội dung trùng lặp, sự đánh đổi này thường rất xứng đáng nhờ ngữ cảnh của mỗi chunk được cải thiện rõ rệt.

## Structure-Based Chunking
## Chunking theo cấu trúc (Structure-Based Chunking)

> **EN:**
> When your documents have consistent formatting (like markdown with clear headers), structure-based chunking can produce excellent results. You split on structural elements like headers, creating chunks that align with the document's natural organization.

**VI:** Khi tài liệu của bạn có định dạng nhất quán (như Markdown với các tiêu đề rõ ràng), chunking dựa trên cấu trúc có thể mang lại kết quả rất tốt. Bạn tách văn bản theo các thành phần cấu trúc như tiêu đề, tạo ra các chunk khớp với bố cục tự nhiên của tài liệu.

> **EN:**
> This works beautifully for well-formatted documents but requires guarantees about document structure. It won't work reliably with plain text files or inconsistently formatted documents.

**VI:** Cách này hoạt động rất hiệu quả với các tài liệu được định dạng tốt, nhưng đòi hỏi cấu trúc tài liệu phải được đảm bảo. Nó sẽ không hoạt động ổn định với các file văn bản thuần túy (plain text) hoặc tài liệu có định dạng thiếu nhất quán.

## Implementation Examples
## Ví dụ triển khai

> **EN:**
> Here are three practical chunking functions you can implement:

**VI:** Dưới đây là ba hàm chunking thực tế mà bạn có thể triển khai:

### Character-Based Chunking
### Chunking theo ký tự (Character-Based)

```
def chunk_by_char(text, chunk_size=150, chunk_overlap=20):
chunks = []
start_idx = 0

while start_idx < len(text):
end_idx = min(start_idx + chunk_size, len(text))
chunk_text = text[start_idx:end_idx]
chunks.append(chunk_text)

start_idx = (
end_idx - chunk_overlap if end_idx < len(text) else len(text)
)

return chunks
```

### Sentence-Based Chunking
### Chunking theo câu (Sentence-Based)

```
def chunk_by_sentence(text, max_sentences_per_chunk=5, overlap_sentences=1):
sentences = re.split(r"(?<=[.!?])\s+", text)
chunks = []
start_idx = 0

while start_idx < len(sentences):
end_idx = min(start_idx + max_sentences_per_chunk, len(sentences))
current_chunk = sentences[start_idx:end_idx]
chunks.append(" ".join(current_chunk))

start_idx += max_sentences_per_chunk - overlap_sentences

if start_idx < 0:
start_idx = 0

return chunks
```

### Section-Based Chunking
### Chunking theo mục (Section-Based)

```
def chunk_by_section(document_text):
pattern = r"\n## "
return re.split(pattern, document_text)
```

## Choosing the Right Strategy
## Chọn chiến lược phù hợp

> **EN:**
> Your choice of chunking strategy depends entirely on your specific use case:

**VI:** Việc lựa chọn chiến lược chunking phụ thuộc hoàn toàn vào trường hợp sử dụng (use case) cụ thể của bạn:

> **EN:**
> - Character-based: Most reliable fallback, works with any document type

**VI:** - Theo ký tự: Phương án dự phòng đáng tin cậy nhất, hoạt động với mọi loại tài liệu

> **EN:**
> - Sentence-based: Good balance of context and meaning for prose

**VI:** - Theo câu: Cân bằng tốt giữa ngữ cảnh và ý nghĩa đối với văn bản thông thường

> **EN:**
> - Section-based: Excellent results when you have structured documents

**VI:** - Theo mục: Cho kết quả xuất sắc khi bạn có các tài liệu được cấu trúc rõ ràng

> **EN:**
> For user-uploaded documents with no formatting guarantees, character-based chunking is often your safest bet. For well-structured internal documents, section-based chunking can provide superior results. Sentence-based chunking works well for most prose but can struggle with code or technical documents that use periods in unexpected ways.

**VI:** Đối với tài liệu do người dùng tải lên và không có đảm bảo về định dạng, chunking theo ký tự thường là lựa chọn an toàn nhất. Với tài liệu nội bộ có cấu trúc tốt, chunking theo mục có thể mang lại kết quả vượt trội. Chunking theo câu hoạt động tốt với hầu hết các văn bản văn xuôi nhưng có thể gặp khó khăn với mã nguồn hoặc tài liệu kỹ thuật sử dụng dấu chấm theo những cách không thông thường.

> **EN:**
> Remember that chunking is often an iterative process. Start with a simple approach, test it with your specific documents and use cases, then refine based on the quality of results you're getting from your RAG system.

**VI:** Hãy nhớ rằng chunking thường là một quá trình lặp đi lặp lại để cải thiện. Hãy bắt đầu với một cách tiếp cận đơn giản, kiểm thử trên các tài liệu và trường hợp sử dụng cụ thể của bạn, rồi tinh chỉnh dần dựa trên chất lượng kết quả thu được từ hệ thống RAG.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_chunking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782) *(tải từ trang bài học)*

**VI:** - [001_chunking.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276782) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Inside of this video and the next couple of videos, we're gonna start to implement our own custom rag workflow inside of a series of different notebooks. We're gonna first focus on just making the most simple basic rag setup we can possibly make, and then we're going to add in some additional steps over time. Now, as a reminder, a typical rag pipeline looks a little bit like this to really simplify things. We're gonna take a source document, break it up into chunks of text, then whenever user asks us a question, we're gonna find some relevant chunk of text, put it into a prompt, and that's pretty much the entire thing. So step one of this entire flow is to take a source document and break it up into chunks of text. Now, believe it or not, this process of taking a document and breaking it up into separate chunks is one of the more complex steps of the entire rag pipeline, simply because how we chunk our document up has a huge output on the quality of our rag pipeline.

**VI [00:00]:** Trong video này và một vài video tiếp theo, chúng ta sẽ bắt đầu triển khai quy trình RAG tùy chỉnh của riêng mình thông qua một loạt notebook khác nhau. Trước tiên, chúng ta sẽ tập trung xây dựng thiết lập RAG cơ bản và đơn giản nhất có thể, sau đó mới bổ sung thêm các bước xử lý theo thời gian. Để nhắc lại, nếu nói một cách thật đơn giản, một pipeline RAG điển hình sẽ trông như thế này: chúng ta lấy một tài liệu nguồn, chia nó thành các chunk văn bản; sau đó mỗi khi người dùng đặt câu hỏi, chúng ta tìm các chunk văn bản liên quan, đưa vào prompt, và về cơ bản toàn bộ quy trình là như vậy. Như vậy, bước đầu tiên của toàn bộ luồng này là lấy tài liệu nguồn và chia nhỏ thành các chunk văn bản. Tin hay không thì tùy, quá trình lấy một tài liệu rồi chia thành các chunk riêng biệt lại là một trong những bước phức tạp nhất của cả pipeline RAG, đơn giản vì cách chúng ta chunk tài liệu có tác động rất lớn đến chất lượng của pipeline RAG.

> **EN [00:50]:** And I wanna give you an example right away to help you understand why that's the case. So take a look at this source document. It's just a couple of little lines, and it's supposed to kind of represent some kind of report from a company or something like that. And just reading through it really quickly, we can see there's really three general areas. We have a header, we have a section about medical research, and then a section about software engineering. Now, there are many ways in which we could divide this thing up into separate chunks, but I'm just gonna suggest one way. I'm gonna say for every kind of distinct line inside this document, we're gonna make a separate chunk. So we'd end up with about five separate chunks like the ones you see right here.

**VI [00:50]:** Và tôi muốn đưa cho bạn một ví dụ ngay để bạn hiểu vì sao lại như vậy. Hãy nhìn vào tài liệu nguồn này. Nó chỉ gồm vài dòng ngắn, đại diện cho một dạng báo cáo công ty hay tài liệu tương tự. Đọc lướt qua thật nhanh, ta có thể thấy có ba phần chính: một tiêu đề, một mục về nghiên cứu y khoa, và một mục về kỹ thuật phần mềm. Có rất nhiều cách để chia tài liệu này thành các chunk riêng biệt, nhưng tôi sẽ thử đề xuất một cách: với mỗi dòng tách biệt trong tài liệu này, ta sẽ tạo thành một chunk riêng. Khi đó ta sẽ có khoảng năm chunk riêng biệt như bạn thấy ở đây.

> **EN [01:26]:** If you consider each of these different chunks now, you'll notice something really interesting. The third chunk of text right here is all about medical research. That's what this text is about. It was inside of the medical research section, but it contains the word bug. So at kind of a high level, if you just glanced at this paragraph alone, it is almost like it's kind of about software engineering, just because it contains the word bug. And then likewise, down here, we have the software engineering section, and inside of it is the word infection vectors. Infection vectors is a little bit more of a medical term. So once again, we have a section that is about software engineering, but the language inside of it is kind of about medical research.

**VI [01:26]:** Giờ nếu xem xét từng chunk khác nhau này, bạn sẽ nhận ra một điều rất thú vị. Chunk văn bản thứ ba ở đây hoàn toàn nói về nghiên cứu y khoa — đó là chủ đề của đoạn văn bản này, nằm trong mục nghiên cứu y khoa — nhưng nó lại chứa từ "bug" (lỗi/vi khuẩn). Vì vậy ở góc độ tổng quan, nếu chỉ liếc qua riêng đoạn này, trông nó gần như đang nói về kỹ thuật phần mềm, chỉ vì có chứa từ "bug". Tương tự, ở bên dưới, chúng ta có mục kỹ thuật phần mềm, và bên trong nó lại có cụm từ "infection vectors" (véc-tơ lây nhiễm). "Infection vectors" nghe giống thuật ngữ y khoa hơn. Một lần nữa, chúng ta có một mục nói về kỹ thuật phần mềm, nhưng ngôn từ bên trong lại mang hơi hướng nghiên cứu y khoa.

> **EN [02:05]:** So now we want you to think about what would happen if we took these chunks and we add them into our rag pipeline. Let's imagine that a user asked a question of something like how many bugs did engineers fix this year? So now our job as a part of the rag pipeline would be to find the chunks of texts we have that are most relevant for the user's question. Well, the user said something about bugs. So, well, at first glance, this chunk of text right here seems relevant, just because it contains the word bug. So we might decide to take this chunk of text and add it as context into the overall prompt. And as you can tell right away, this is a huge error.

**VI [02:05]:** Bây giờ hãy nghĩ xem điều gì sẽ xảy ra nếu ta lấy các chunk này và đưa vào pipeline RAG của mình. Giả sử người dùng hỏi một câu đại loại như: các kỹ sư đã sửa được bao nhiêu bug trong năm nay? Nhiệm vụ của chúng ta trong pipeline RAG là tìm ra những chunk văn bản liên quan nhất đến câu hỏi của người dùng. Vì người dùng có nhắc đến "bug", nên thoạt nhìn, chunk văn bản ở đây có vẻ liên quan chỉ vì nó chứa từ "bug". Thế là ta có thể chọn lấy chunk văn bản này và đưa vào làm ngữ cảnh trong prompt tổng thể. Và như bạn có thể thấy ngay, đây là một sai sót rất lớn.

> **EN [02:43]:** The user wants to understand something about software engineering from the report. So we definitely wanted this section, but we erroneously got something about medical research instead. So this is an example where a chunking strategy can easily introduce huge errors and very bad context inserts into your prompt. So to solve this problem, we're gonna spend a lot of time thinking about how we're going to take our original source document and break it up into different chunks of text. In this video, we're going to cover three different chunking strategies or methods to divide our document into separate chunks of text, each of which have some feature or some technique meant to address the problem that we just saw.

**VI [02:43]:** Người dùng muốn tìm hiểu thông tin về kỹ thuật phần mềm từ báo cáo. Vì vậy lẽ ra ta phải lấy được mục này, nhưng lại lấy nhầm sang nội dung về nghiên cứu y khoa. Đây là một ví dụ cho thấy chiến lược chunking kém có thể dễ dàng gây ra sai sót lớn và chèn ngữ cảnh rất tệ vào prompt của bạn. Do đó, để giải quyết vấn đề này, chúng ta sẽ dành nhiều thời gian cân nhắc cách chia tài liệu nguồn ban đầu thành các chunk văn bản khác nhau. Trong video này, chúng ta sẽ tìm hiểu ba chiến lược hay phương pháp chunking khác nhau để chia tài liệu thành các chunk riêng biệt, mỗi cách đều có đặc điểm hoặc kỹ thuật nhằm khắc phục vấn đề ta vừa thấy.

> **EN [03:22]:** So we are going to discuss size-based chunking, structure-based, and semantic-based. The first one we're going to cover is size-based chunking. This is where we take our big old document, so a big chunk of text, and we just divide it into a number of strings of equal length. This is by far the easiest technique to implement, and it's also probably the one you're gonna see most often in production implementations. So let's take a look at how size-based chunking is done. With size-based chunking, we're going to take our original document and divide it into some number of strings of more or less equal length. In our particular case, we have a source document with about 325 characters. So we could decide just completely arbitrarily to divide that into three separate chunks, and that means each chunk would have about 108 characters or so.

**VI [03:22]:** Chúng ta sẽ thảo luận về chunking dựa trên kích thước (size-based), dựa trên cấu trúc (structure-based) và dựa trên ngữ nghĩa (semantic-based). Phương pháp đầu tiên là chunking dựa trên kích thước. Ở đây ta lấy toàn bộ tài liệu lớn — tức một khối văn bản lớn — và chia nó thành một số chuỗi có độ dài bằng nhau. Đây là kỹ thuật dễ triển khai nhất, và có lẽ cũng là kỹ thuật bạn sẽ thấy phổ biến nhất trong các hệ thống triển khai thực tế (production). Hãy xem chunking dựa trên kích thước hoạt động như thế nào. Với cách này, ta lấy tài liệu gốc và chia thành một số chuỗi có độ dài ít nhiều bằng nhau. Trong trường hợp cụ thể này, ta có một tài liệu nguồn dài khoảng 325 ký tự. Ta có thể tùy ý quyết định chia nó thành 3 chunk riêng biệt, nghĩa là mỗi chunk sẽ dài khoảng 108 ký tự.

> **EN [04:09]:** So we might take the first 108 characters, put them in the chunk one, the next 108, put them in the chunk two, and just repeat for the entire document. Now, very simple technique, but right away, it has a big downside, and that is that each chunk is probably gonna end up with some number of cut-off words inside of it. You could see right away, the first chunk has the word significant cut-off. So it's just significant key in the first chunk, and then it ends the word in the next one. In addition, each chunk ends up lacking context. So for example, the third chunk down here, unfortunately does not really include the section header that was right above it, and this section header would have provided a lot of context on what this text right here is really talking about.

**VI [04:09]:** Vậy ta có thể lấy 108 ký tự đầu tiên đưa vào chunk một, 108 ký tự tiếp theo đưa vào chunk hai, và cứ lặp lại như vậy cho toàn bộ tài liệu. Kỹ thuật này rất đơn giản, nhưng ngay lập tức bộc lộ một nhược điểm lớn: mỗi chunk nhiều khả năng sẽ chứa một số từ bị cắt ngang. Bạn có thể thấy ngay chunk đầu tiên có từ "significant" bị cắt ngang — chunk đầu chỉ còn lại phần "significant key", rồi phần cuối của từ mới nằm ở chunk kế tiếp. Ngoài ra, mỗi chunk còn bị thiếu ngữ cảnh. Ví dụ, chunk thứ ba ở dưới đây đáng tiếc là không bao gồm tiêu đề mục nằm ngay phía trên nó, trong khi tiêu đề mục đó lẽ ra đã cung cấp rất nhiều ngữ cảnh cho biết đoạn văn bản này thực sự đang nói về điều gì.

> **EN [04:51]:** So to solve this problem that starts to come up right away if you use size-based chunking, we can implement a overlap strategy. An overlap strategy is where we are still going to do size-based chunking, but we're also going to include a little bit of overlap from the neighboring chunks. So for example, we have the original chunk one right here, but we might decide to include just a number of characters from the next chunk down. So in this case, we might include the rest of the word significant plus the end of that entire sentence. So we would end up with a chunk that looks like this that just has a little bit more meaning to it. And then for chunk two, we would still have the body be this area right here, but we'd include an overlap of some number of characters from before the chunk and after the chunk.

**VI [04:51]:** Để giải quyết vấn đề nảy sinh ngay lập tức khi bạn sử dụng size-based chunking (chia chunk theo kích thước), chúng ta có thể áp dụng chiến lược overlap (gối đầu). Với chiến lược overlap, bạn vẫn chia chunk theo kích thước, nhưng đồng thời lấy thêm một phần nội dung gối đầu từ các chunk lân cận. Ví dụ, chúng ta có chunk 1 ban đầu ngay tại đây, và bạn có thể quyết định lấy thêm một vài ký tự từ chunk kế tiếp bên dưới. Trong trường hợp này, bạn có thể lấy nốt phần còn lại của từ significant cùng với phần cuối của toàn bộ câu đó. Kết quả thu được sẽ là một chunk như thế này, có ngữ nghĩa đầy đủ hơn một chút. Tương tự với chunk 2, phần nội dung chính vẫn nằm ở đoạn này, nhưng chúng ta sẽ lấy thêm phần gối đầu gồm một số ký tự từ cả trước lẫn sau chunk.

> **EN [05:33]:** So with the strategy, we are going to end up with a decent amount of duplicated text. For example, in this case, we have section one medical research inside the second chunk, and that was also included inside the first one as well. So there is duplication of text, but the upside here is that each chunk of text has in general a little bit more context provided for it. The next kind of strategy that you're going to see is structure-based chunking. This is where we are going to divide up the text based upon the overall structure of our document. So we might try to find headers, or paragraphs, or general sections and use those as our dividing lines for each chunk. Implementing this strategy of chunking with our document would be really easy because our document is written with markdown syntax.

**VI [05:33]:** Như vậy, với chiến lược này, kết quả sẽ có một lượng văn bản bị trùng lặp đáng kể. Ví dụ, trong trường hợp này, cụm "section one medical research" nằm trong chunk thứ hai nhưng cũng đã xuất hiện ở chunk đầu tiên. Dù có sự trùng lặp văn bản, mặt tích cực là nhìn chung mỗi chunk văn bản sẽ có thêm ngữ cảnh đi kèm. Chiến lược tiếp theo mà bạn sẽ gặp là structure-based chunking (chia chunk theo cấu trúc). Đây là cách chia văn bản dựa trên cấu trúc tổng thể của tài liệu. Bạn có thể tìm các tiêu đề, đoạn văn hoặc các mục chung để làm ranh giới phân tách cho từng chunk. Việc triển khai chiến lược chunking này với tài liệu của chúng ta sẽ rất dễ dàng vì tài liệu được viết bằng cú pháp Markdown.

> **EN [06:13]:** We know that because it has the little pounds right here, the double hashes for each section. So we might look for these little pound symbols and then say that every time we see this kind of symbol, that means we must be starting a brand new section. So we could very easily write out some code to programmatically split on the double hash characters, and we would end up with some pretty well-formed sections, like what you see right here. Now this might sound like a fantastic strategy, but unfortunately, reality just doesn't favor it quite so often. In many cases, you are going to be trying to ingest documents that are not formatted with markdown syntax at all. They might be plain PDF documents that just contain plain text, in which case you will not get these very clearly delineated sections.

**VI [06:13]:** Chúng ta biết điều đó nhờ các ký hiệu dấu thăng ngay tại đây — hai dấu thăng cho mỗi mục. Vì thế, bạn có thể tìm các ký hiệu dấu thăng này và quy ước rằng mỗi khi gặp ký hiệu đó, nghĩa là một mục hoàn toàn mới đang bắt đầu. Bạn có thể dễ dàng viết một đoạn code để tự động tách văn bản theo các ký tự hai dấu thăng đó, và kết quả sẽ là các mục được định dạng khá chỉn chu, giống như những gì bạn thấy ở đây. Nghe thì có vẻ đây là một chiến lược tuyệt vời, nhưng đáng tiếc là thực tế không phải lúc nào cũng thuận lợi như vậy. Trong nhiều trường hợp, bạn sẽ phải nạp các tài liệu hoàn toàn không được định dạng bằng cú pháp Markdown. Chúng có thể là các tệp PDF thông thường chỉ chứa văn bản thuần túy, khi đó bạn sẽ không có được các mục được phân tách rõ ràng như thế.

> **EN [06:53]:** So again, even though this seems like a great technique, implementing it can be really challenging, especially if you do not have any guarantees around the structure of your different documents. The last chunking strategy that we are going to discuss is semantic-based chunking. This is where you might take all of your text, divide it up into sentences or sections, and then use some kind of natural language processing technique to figure out how related each consecutive sentence is. You'll then build up your chunks out of groups of these somehow related sentences or sections. Now, as you can tell just by the description, this is by far definitely more advanced technique, so we're not going to look too closely into the actual implementation.

**VI [06:53]:** Do đó, một lần nữa, dù đây có vẻ là một kỹ thuật rất hay, việc triển khai nó lại có thể rất thách thức, đặc biệt khi bạn không có bất kỳ đảm bảo nào về cấu trúc của các tài liệu khác nhau. Chiến lược chunking cuối cùng mà chúng ta sẽ thảo luận là semantic-based chunking (chia chunk theo ngữ nghĩa). Với cách này, bạn lấy toàn bộ văn bản, tách thành các câu hoặc các đoạn, sau đó dùng một kỹ thuật xử lý ngôn ngữ tự nhiên nào đó để xác định mức độ liên quan giữa các câu liên tiếp. Tiếp theo, bạn ghép các nhóm câu hoặc đoạn có liên quan với nhau thành từng chunk. Như bạn có thể thấy ngay từ phần mô tả, đây chắc chắn là kỹ thuật nâng cao hơn hẳn, vì vậy chúng ta sẽ không đi sâu vào chi tiết cách triển khai thực tế.

> **EN [07:31]:** The only reason I mention it at all is just to make it clear that there's really no set finite

**VI [07:31]:** Lý do duy nhất tôi nhắc đến nó chỉ để làm rõ rằng thực sự không có một tập hợp hữu hạn cố định
