# 7.2 — Text chunking strategies
**Tiêu đề (VI):** Chiến lược chia nhỏ văn bản
- **Khóa học:** Building with the Claude API · **Chương 7:** RAG and Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776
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
> This is why choosing the right chunking strategy matters so much. Let's explore three main approaches.

**VI:** Đây là lý do vì sao việc chọn đúng chiến lược chunking lại quan trọng đến vậy. Hãy cùng khám phá ba cách tiếp cận chính.

## Size-Based Chunking
## Chunking theo kích thước (Size-Based Chunking)

> **EN:**
> Size-based chunking is the simplest approach - you divide your text into strings of equal length. If you have a 325-character document, you might split it into three chunks of roughly 108 characters each.

**VI:** Chunking theo kích thước là cách tiếp cận đơn giản nhất — bạn chia văn bản thành các chuỗi có độ dài bằng nhau. Nếu bạn có một tài liệu dài 325 ký tự, bạn có thể tách nó thành ba chunk, mỗi chunk khoảng 108 ký tự.

> **EN:**
> This method is easy to implement and works with any type of document, but it has clear downsides:

**VI:** Phương pháp này dễ triển khai và hoạt động với mọi loại tài liệu, nhưng có những nhược điểm rõ ràng:

> **EN:**
> - Words get cut off mid-sentence

**VI:** - Từ bị cắt ngang giữa câu

> **EN:**
> - Chunks lose important context from surrounding text

**VI:** - Các chunk mất đi ngữ cảnh quan trọng từ phần văn bản xung quanh

> **EN:**
> - Section headers might be separated from their content

**VI:** - Tiêu đề mục có thể bị tách rời khỏi nội dung của nó

> **EN:**
> To address these issues, you can add overlap between chunks. This means each chunk includes some characters from the neighboring chunks, providing better context and ensuring complete words and sentences.

**VI:** Để khắc phục các vấn đề này, bạn có thể thêm phần chồng lấp (overlap) giữa các chunk. Điều này có nghĩa là mỗi chunk sẽ bao gồm một số ký tự từ các chunk lân cận, giúp cung cấp ngữ cảnh tốt hơn và đảm bảo giữ trọn vẹn từ ngữ cũng như câu văn.

> **EN:**
> Here's a basic implementation:

**VI:** Dưới đây là một cách triển khai cơ bản:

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

## Structure-Based Chunking
## Chunking theo cấu trúc (Structure-Based Chunking)

> **EN:**
> Structure-based chunking divides text based on the document's natural structure - headers, paragraphs, and sections. This works great when you have well-formatted documents like Markdown files.

**VI:** Chunking theo cấu trúc chia văn bản dựa trên cấu trúc tự nhiên của tài liệu — như tiêu đề, đoạn văn và các mục. Cách này hoạt động rất tốt khi bạn có những tài liệu được định dạng chuẩn như file Markdown.

> **EN:**
> For a Markdown document, you can split on header markers:

**VI:** Với một tài liệu Markdown, bạn có thể tách dựa trên các dấu hiệu tiêu đề:

```
def chunk_by_section(document_text):
pattern = r"\n## "
return re.split(pattern, document_text)
```

> **EN:**
> This approach gives you the cleanest, most meaningful chunks because each one represents a complete section. However, it only works when you have guarantees about your document structure. Many real-world documents are plain text or PDFs without clear structural markers.

**VI:** Cách tiếp cận này mang lại cho bạn những chunk sạch sẽ và giàu ý nghĩa nhất vì mỗi chunk đại diện cho một mục hoàn chỉnh. Tuy nhiên, nó chỉ hiệu quả khi bạn có thể đảm bảo về cấu trúc của tài liệu. Nhiều tài liệu thực tế ở dạng văn bản thuần hoặc PDF không có các dấu hiệu phân tách cấu trúc rõ ràng.

## Semantic-Based Chunking
## Chunking theo ngữ nghĩa (Semantic-Based Chunking)

> **EN:**
> Semantic-based chunking is the most sophisticated approach. You divide text into sentences, then use natural language processing to determine how related consecutive sentences are. You build chunks from groups of related sentences.

**VI:** Chunking theo ngữ nghĩa là cách tiếp cận tinh vi nhất. Bạn chia văn bản thành từng câu, sau đó sử dụng xử lý ngôn ngữ tự nhiên để xác định mức độ liên quan giữa các câu liên tiếp. Bạn xây dựng các chunk từ những nhóm câu có liên quan với nhau.

> **EN:**
> This method is computationally expensive but produces the most relevant chunks. It requires understanding the meaning of individual sentences and is more complex to implement than the other strategies.

**VI:** Phương pháp này tốn kém về mặt tính toán nhưng tạo ra các chunk phù hợp nhất. Nó đòi hỏi khả năng hiểu ý nghĩa của từng câu riêng lẻ và phức tạp hơn để triển khai so với các chiến lược khác.

## Sentence-Based Chunking
## Chunking theo câu (Sentence-Based Chunking)

> **EN:**
> A practical middle ground is chunking by sentences. You split the text into individual sentences using regular expressions, then group them into chunks with optional overlap:

**VI:** Một giải pháp trung hòa thiết thực là chia chunk theo câu. Bạn tách văn bản thành từng câu riêng lẻ bằng biểu thức chính quy (regular expression), rồi nhóm chúng thành các chunk có hoặc không có phần overlap:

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

## Choosing Your Strategy
## Lựa chọn chiến lược phù hợp

> **EN:**
> Your choice depends entirely on your use case and document guarantees:

**VI:** Lựa chọn của bạn phụ thuộc hoàn toàn vào trường hợp sử dụng (use case) và mức độ đảm bảo về cấu trúc tài liệu:

> **EN:**
> - Structure-based: Best results when you control document formatting (like internal company reports)

**VI:** - Theo cấu trúc: Cho kết quả tốt nhất khi bạn kiểm soát được định dạng tài liệu (như các báo cáo nội bộ của công ty)

> **EN:**
> - Sentence-based: Good middle ground for most text documents

**VI:** - Theo câu: Là giải pháp trung hòa tốt cho hầu hết các tài liệu văn bản

> **EN:**
> - Size-based: Most reliable fallback that works with any content type, including code

**VI:** - Theo kích thước: Là phương án dự phòng đáng tin cậy nhất, hoạt động với mọi loại nội dung, bao gồm cả mã nguồn

> **EN:**
> Size-based chunking with overlap is often the go-to choice in production because it's simple, reliable, and works with any document type. While it may not give perfect results, it consistently produces reasonable chunks that won't break your pipeline.

**VI:** Chunking theo kích thước có overlap thường là lựa chọn ưu tiên trong môi trường production vì tính đơn giản, đáng tin cậy và hoạt động được với mọi loại tài liệu. Tuy có thể không cho kết quả hoàn hảo, nó vẫn tạo ra các chunk hợp lý một cách nhất quán và không làm gián đoạn pipeline của bạn.

> **EN:**
> Remember: there's no single "best" chunking strategy. The right approach depends on your specific documents, use cases, and the trade-offs you're willing to make between implementation complexity and chunk quality.

**VI:** Hãy nhớ rằng: không có một chiến lược chunking nào là "tốt nhất" cho mọi trường hợp. Cách tiếp cận phù hợp phụ thuộc vào tài liệu cụ thể, trường hợp sử dụng của bạn, và sự đánh đổi bạn sẵn sàng chấp nhận giữa độ phức tạp khi triển khai với chất lượng chunk.

#### Downloads
#### Tải xuống

> **EN:**
> - [001_chunking.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776) *(tải từ trang bài học)*

**VI:** - [001_chunking.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287776) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** Inside of this video and the next couple of videos, we're going to start to implement our own custom rag workflow inside of a series of different notebooks. We're going to first focus on just making the most simple basic rag setup we can possibly make, and then we're going to add in some additional steps over time. Now, as a reminder, A typical rag pipeline looks a little bit like this to really simplify things. We're going to take a source document, break it up into chunks of text, then whenever user asks us a question, we're going to find some relevant chunk of text, put it into a prompt, and that's pretty much the entire thing. So step one of this entire flow is to take a source document and break it up into chunks of text. Now believe it or not, this process of taking a document and breaking it up into separate chunks is one of the more complex steps of the entire rag pipeline. Simply because how we chunk our document up has a huge output on the quality of our rag pipeline. And I want to give you an example right away to help you understand why that's the case. So take a look at this source document. It's just a couple of little lines, and it's supposed to represent some kind of report from a company or something like that. And just reading

**VI [00:00]:** Trong video này và vài video tiếp theo, chúng ta sẽ bắt đầu tự triển khai quy trình RAG tùy chỉnh của riêng mình qua một loạt các notebook khác nhau. Trước tiên, chúng ta sẽ tập trung vào việc tạo ra một thiết lập RAG cơ bản và đơn giản nhất có thể, rồi sau đó bổ sung thêm các bước khác theo thời gian. Nhắc lại một chút thì để đơn giản hóa tối đa, một pipeline RAG điển hình trông như thế này: chúng ta lấy một tài liệu nguồn, tách nó thành các chunk văn bản, rồi mỗi khi người dùng đặt câu hỏi, chúng ta tìm một chunk văn bản liên quan, đưa vào prompt, và về cơ bản toàn bộ quy trình chỉ có vậy. Vì thế bước đầu tiên của toàn bộ luồng này là lấy tài liệu nguồn và chia nhỏ thành các chunk văn bản. Tin hay không thì tùy, quá trình lấy một tài liệu và tách thành các chunk riêng biệt lại là một trong những bước phức tạp hơn cả trong toàn bộ pipeline RAG. Đơn giản là vì cách chúng ta chia chunk tài liệu có tác động rất lớn đến chất lượng của pipeline RAG. Và tôi muốn đưa ra cho bạn một ví dụ ngay lập tức để giúp bạn hiểu tại sao lại như vậy. Hãy nhìn vào tài liệu nguồn này. Nó chỉ có vài dòng ngắn ngủi, đại diện cho một dạng báo cáo nào đó của công ty chẳng hạn. Và chỉ cần đọc lướt

> **EN [01:04]:** through it really quickly, we can see that there's really three general areas. We have a header, we have a section about medical research, and then a section about software engineering. Now there are many ways in which we could divide this thing up into separate chunks, but I'm just going to suggest one way. I'm going to say for every kind of distinct line inside this document, we're going to make a separate chunk. So we'd end up with about five separate chunks like the ones you see right here. If you consider each of these different chunks now, you will notice something really interesting. The third chunk of text right here is all about medical research. That's what this text is about. It was inside of the medical research section. But it contains the word bug. So at kind of a high level, if you just glanced at this paragraph alone, it is almost like it's kind of about software engineering, just because it contains the word bug. And then likewise, down here, we have the software engineering section, and inside of it is the word infection vectors. Infection vectors is a little bit more of a medical term. So once again, we have a section that is about software engineering, but the language inside of it is kind of about medical research.

**VI [01:04]:** qua thật nhanh, chúng ta có thể thấy nhìn chung có ba phần chính. Chúng ta có một tiêu đề, một phần về nghiên cứu y khoa, và sau đó là một phần về kỹ thuật phần mềm. Hiện có nhiều cách để chúng ta chia tài liệu này thành các chunk riêng biệt, nhưng tôi sẽ gợi ý một cách. Giả sử cứ mỗi dòng riêng biệt trong tài liệu này, chúng ta tạo thành một chunk riêng. Như vậy chúng ta sẽ có khoảng năm chunk tách biệt giống như những gì bạn thấy ngay tại đây. Bây giờ nếu bạn xem xét từng chunk khác nhau này, bạn sẽ nhận ra một điều rất thú vị. Chunk văn bản thứ ba ngay tại đây hoàn toàn nói về nghiên cứu y khoa. Đó là chủ đề của đoạn văn bản này. Nó nằm bên trong phần nghiên cứu y khoa. Nhưng nó lại chứa từ "bug". Vậy nên ở góc độ tổng quan, nếu bạn chỉ liếc qua riêng đoạn này, trông nó gần như đang nói về kỹ thuật phần mềm, chỉ vì nó có chứa từ "bug". Và tương tự, ở dưới đây, chúng ta có phần kỹ thuật phần mềm, và bên trong nó lại có cụm từ "infection vectors" (tác nhân lây nhiễm). "Infection vectors" nghe giống một thuật ngữ y khoa hơn một chút. Vậy một lần nữa, chúng ta có một phần nói về kỹ thuật phần mềm, nhưng ngôn từ bên trong nó lại hơi giống về nghiên cứu y khoa.

> **EN [02:05]:** So now we want you to think about what would happen if we took these chugs and we added them into our rag pipeline. Let's imagine that a user asked a question of something like, how many bugs did engineers fix this year? So now our job as a part of the rag pipeline would be to find the chunks of text we have that are most relevant for the user's question. Well, the user said something about bugs. So, well, at first glance, this chunk of text right here seems relevant, just because it contains the word bug. So we might decide to take this chunk of text and add it as context into the overall prompt. And as you can tell right away, this is a huge error.

**VI [02:05]:** Bây giờ chúng tôi muốn bạn nghĩ xem chuyện gì sẽ xảy ra nếu chúng ta lấy các chunk này và đưa vào pipeline RAG của mình. Hãy tưởng tượng một người dùng hỏi một câu đại loại như: năm nay các kỹ sư đã sửa bao nhiêu bug? Lúc này nhiệm vụ của chúng ta trong pipeline RAG sẽ là tìm ra những chunk văn bản liên quan nhất đến câu hỏi của người dùng. Chà, người dùng có nhắc đến "bug". Vậy nên thoáng nhìn qua, chunk văn bản ngay tại đây có vẻ rất liên quan, chỉ vì nó chứa từ "bug". Do đó chúng ta có thể quyết định lấy chunk văn bản này và thêm nó làm ngữ cảnh vào prompt tổng thể. Và như bạn có thể nhận ra ngay lập tức, đây là một sai lầm nghiêm trọng.

> **EN [02:43]:** The user wants to understand something about software engineering from the report. So we definitely wanted this section, but we erroneously got something about medical research instead. So this is an example where a chunking strategy can easily introduce huge errors and very bad context inserts into your prompt. So to solve this problem, we're going to spend a lot of time thinking about how we're going to take our original source document and break it up into different chunks of text. In this video, we're going to cover three different chunking strategies or methods to divide our document into separate chunks of text, each of which have some feature or some technique meant to address the problem that we just saw. So we are going to discuss size-based chunking, structure-based, and semantic-based.

**VI [02:43]:** Người dùng muốn tìm hiểu một thông tin về kỹ thuật phần mềm từ bản báo cáo. Vậy nên chắc chắn chúng ta muốn lấy phần này, nhưng kết quả lại lấy nhầm sang thông tin về nghiên cứu y khoa. Đây là một ví dụ cho thấy chiến lược chunking có thể dễ dàng gây ra những lỗi lớn và chèn các ngữ cảnh rất tệ vào prompt của bạn. Vì vậy, để giải quyết vấn đề này, chúng ta sẽ dành nhiều thời gian suy nghĩ về cách lấy tài liệu nguồn ban đầu và chia nhỏ nó thành các chunk văn bản khác nhau. Trong video này, chúng ta sẽ tìm hiểu ba chiến lược hay phương pháp chunking khác nhau để chia tài liệu thành các chunk văn bản riêng biệt, mỗi phương pháp đều có một đặc điểm hoặc kỹ thuật riêng nhằm giải quyết vấn đề chúng ta vừa thấy. Cụ thể, chúng ta sẽ thảo luận về chunking theo kích thước (size-based), theo cấu trúc (structure-based) và theo ngữ nghĩa (semantic-based).

> **EN [03:27]:** The first one we're going to cover is size-based chunking. This is where we take our big old document, so a big chunk of text, and we just divide it into a number of strings of equal length. This is by far the easiest technique to implement, and in some, also probably the one you're going to see most often in production implementations. So let's take a look at how size-based chunking is done. With size-based chunking, we're going to take our original document and divide it into some number of strings of more or less equal length. In our particular case, we have a source document with about 325 characters. So we could decide just completely arbitrarily to divide that into three separate chunks. And that means each chunk would have about 108 characters or so.

**VI [03:27]:** Chiến lược đầu tiên chúng ta sẽ tìm hiểu là chunking theo kích thước. Đây là cách chúng ta lấy tài liệu lớn ban đầu — tức một khối văn bản lớn — rồi chia đều nó thành một số chuỗi có độ dài bằng nhau. Cho đến nay đây là kỹ thuật dễ triển khai nhất, và ở một góc độ nào đó, có lẽ cũng là kỹ thuật bạn sẽ gặp thường xuyên nhất trong các hệ thống triển khai thực tế (production). Vậy hãy cùng xem cách thực hiện chunking theo kích thước. Với chunking theo kích thước, chúng ta sẽ lấy tài liệu gốc và chia nó thành một số lượng chuỗi có độ dài xấp xỉ nhau. Trong trường hợp cụ thể của chúng ta, tài liệu nguồn có khoảng 325 ký tự. Vì vậy chúng ta có thể quyết định một cách hoàn toàn tùy ý là chia nó thành ba chunk riêng biệt. Điều đó có nghĩa là mỗi chunk sẽ dài khoảng 108 ký tự.

> **EN [04:09]:** So we might take the first 108 characters, put them into chunk 1, the next 108 put them into chunk 2, and just repeat for the entire document. Now, very simple technique, but right away it has a big downside. And that is that each chunk is probably going to end up with some number of cutoff words inside of it. You can see right away the first chunk has the word significant cutoff. So it's just significant key. in the first chunk and then ends the word in the next one. In addition, each chunk ends up lacking context. So for example, the third chunk down here unfortunately does not really include the section header that was right above it. And this section header would have provided a lot of context on what this text right here is really talking about. So to solve this problem that starts to come up right away if you use size-based chunking, we can implement a overlap strategy.

**VI [04:09]:** Vì vậy, chúng ta có thể lấy 108 ký tự đầu tiên đưa vào chunk 1, 108 ký tự tiếp theo đưa vào chunk 2, và cứ lặp lại như vậy cho toàn bộ tài liệu. Đây là một kỹ thuật rất đơn giản, nhưng ngay lập tức nó bộc lộ một nhược điểm lớn. Đó là mỗi chunk nhiều khả năng sẽ chứa một số từ bị cắt dở bên trong. Bạn có thể thấy ngay chunk đầu tiên có từ "significant" bị cắt dở. Trong chunk đầu tiên chỉ còn "significant key.", rồi phần kết của từ đó lại nằm ở chunk tiếp theo. Ngoài ra, mỗi chunk còn bị thiếu ngữ cảnh. Chẳng hạn, chunk thứ ba ở dưới đây đáng tiếc là không bao gồm tiêu đề mục nằm ngay phía trên nó. Trong khi tiêu đề mục đó lẽ ra đã cung cấp rất nhiều ngữ cảnh về điều mà đoạn văn bản này thực sự đang đề cập. Vì thế, để giải quyết vấn đề phát sinh ngay lập tức khi bạn dùng size-based chunking (chia chunk theo kích thước), chúng ta có thể áp dụng chiến lược overlap (chồng lấn).

> **EN [04:58]:** An overlap strategy is where we are still going to do size-based chunking, but we're also going to include a little bit of overlap from the neighboring chunks. So for example, we have the original chunk one right here, but we might decide to include just a number of characters from the next chunk down. So in this case, we might include the rest of the word significant plus the end of that entire sentence. So we would end up with a chunk that looks like this that just has a little bit more meaning to it. And then for chunk 2, we would still have the body be this area right here, but we'd include an overlap of some number of characters from before the chunk and after the chunk. So with the strategy, we are going to end up with a decent amount of duplicated text. For example, in this case, we have section 1 medical research inside the second chunk, and that was also included inside the first one as well.

**VI [04:58]:** Chiến lược overlap là cách chúng ta vẫn chia chunk theo kích thước, nhưng đồng thời lấy thêm một phần chồng lấn từ các chunk lân cận. Chẳng hạn, chúng ta có chunk 1 ban đầu ở đây, nhưng có thể quyết định lấy thêm một số ký tự từ chunk kế tiếp bên dưới. Trong trường hợp này, ta có thể lấy nốt phần còn lại của từ "significant" cùng với phần cuối của cả câu đó. Nhờ vậy, ta sẽ thu được một chunk trông như thế này và có ý nghĩa đầy đủ hơn một chút. Còn với chunk 2, phần thân chính vẫn là vùng này, nhưng chúng ta sẽ lấy thêm một đoạn chồng lấn gồm một số ký tự ở trước và sau chunk đó. Với chiến lược này, chúng ta sẽ có một lượng văn bản bị lặp lại đáng kể. Ví dụ, trong trường hợp này, phần "section 1 medical research" xuất hiện trong chunk thứ hai, đồng thời cũng đã nằm trong chunk đầu tiên.

> **EN [05:44]:** So there is duplication of text, but the upside here is that each chunk of text has, in general, a little bit more context provided for it. The next kind of strategy that you're going to see is structure-based chunking. This is where we are going to divide off the text based upon the overall structure of our document. So we might try to find headers or paragraphs or general sections and use those as our dividing lines for each chunk. Implementing this strategy of chunking with our document would be really easy because our document is written with markdown syntax. We know that because it has a little pounds right here, the double hashes for each section. So we might look for these little pound symbols, and then say that every time we see this kind of symbol, that means we must be starting a brand new section. So we could very easily write out some code to programmatically split on the double hash characters. And we would end up with some pretty well-formed sections, like what you see right here. Now this might sound like a fantastic strategy, but unfortunately, reality just doesn't favor it quite so often.

**VI [05:44]:** Như vậy tuy có sự trùng lặp văn bản, nhưng điểm cộng ở đây là nhìn chung mỗi chunk văn bản đều có thêm ngữ cảnh. Loại chiến lược tiếp theo mà bạn sẽ thấy là structure-based chunking (chia chunk dựa trên cấu trúc). Đây là cách chúng ta chia nhỏ văn bản dựa trên cấu trúc tổng thể của tài liệu. Chẳng hạn, ta có thể tìm các tiêu đề, đoạn văn hoặc các mục lớn và dùng chúng làm ranh giới phân tách cho từng chunk. Việc triển khai chiến lược chia chunk này với tài liệu của chúng ta sẽ rất dễ dàng vì tài liệu được viết bằng cú pháp Markdown. Ta biết điều đó vì ở đây có các dấu thăng, cụ thể là hai dấu thăng cho mỗi mục. Vì vậy, ta có thể tìm các ký hiệu dấu thăng này và quy ước rằng mỗi khi gặp ký hiệu đó nghĩa là một mục hoàn toàn mới đang bắt đầu. Ta có thể dễ dàng viết một đoạn code để tự động tách chuỗi dựa trên hai ký tự dấu thăng. Kết quả thu được sẽ là các mục có cấu trúc khá chuẩn chỉnh, như những gì bạn thấy ngay tại đây. Nghe thì có vẻ là một chiến lược tuyệt vời, nhưng đáng tiếc là thực tế lại không thường xuyên thuận lợi như vậy.

> **EN [06:39]:** In many cases, you are going to be trying to ingest documents that are not formatted with Markdown syntax at all. They might be plain PDF documents that just contain plain text, in which case you will not get these very clearly delineated sections. So again, even though this seems like a great technique, implementing it can be really challenging, especially if you do not have any guarantees around the structure of your different documents. The last chunking strategy that we are going to discuss is semantic-based chunking. This is where you might take all of your text, divide it up into sentences or sections, and then use some kind of natural language processing technique to figure out how related each consecutive sentence is.

**VI [06:39]:** Trong nhiều trường hợp, bạn sẽ phải xử lý đầu vào là những tài liệu hoàn toàn không được định dạng bằng cú pháp Markdown. Chúng có thể chỉ là các tệp PDF thuần túy chứa văn bản thô, và khi đó bạn sẽ không có sẵn những mục được phân định rõ ràng như vậy. Vì thế, một lần nữa, dù đây có vẻ là một kỹ thuật rất hay, việc triển khai nó có thể rất thách thức, đặc biệt nếu bạn không có bất kỳ đảm bảo nào về cấu trúc của các tài liệu khác nhau. Chiến lược chia chunk cuối cùng mà chúng ta sẽ thảo luận là semantic-based chunking (chia chunk dựa trên ngữ nghĩa). Ở đây, bạn có thể lấy toàn bộ văn bản, tách thành các câu hoặc các đoạn, rồi dùng một kỹ thuật xử lý ngôn ngữ tự nhiên nào đó để xác định mức độ liên quan giữa các câu liền kề nhau.

> **EN [07:17]:** you'll then build up your chunks out of groups of these somehow related sentences or sections. Now, as you can tell just by the description, this is by far definitely more advanced technique, so we're not going to look too closely into the actual implementation. The only reason I mention it at all is just to make it clear that there's really no set finite fixed number of chunking strategies. There's really an infinite number of ways in which we can decide to divide up our text. And so deciding upon which method you use really comes down to your particular use case and what guarantees you have around the documents that you are trying to ingest. Now before we move on, I want to go over a very quick example with you. So I've got a Jupyter notebook put together with three different chunking strategies implemented inside of it. So I would encourage you to find a notebook called 001 chunking. Also make sure that you download the accompanying report.md file and place it inside the same directory as that notebook. This report.md file has a little sample kind of fictional report inside of it that we're going to use for testing purposes as we learn about how to implement a rag pipeline. So

**VI [07:17]:** Sau đó, bạn sẽ gộp các nhóm câu hoặc đoạn có liên quan với nhau thành từng chunk. Như bạn có thể thấy ngay qua phần mô tả, đây chắc chắn là một kỹ thuật nâng cao hơn hẳn, nên chúng ta sẽ không đi sâu vào phần triển khai thực tế. Lý do duy nhất tôi nhắc đến nó là để làm rõ rằng thực tế không có một số lượng cố định, hữu hạn các chiến lược chia chunk nào cả. Có vô số cách khác nhau để chúng ta quyết định phân chia văn bản của mình. Vì vậy, việc lựa chọn phương pháp nào thực sự phụ thuộc vào trường hợp sử dụng cụ thể của bạn và những gì được đảm bảo về cấu trúc của các tài liệu bạn cần xử lý. Trước khi chuyển sang phần tiếp theo, tôi muốn cùng bạn xem qua một ví dụ rất nhanh. Tôi đã chuẩn bị sẵn một Jupyter notebook có cài đặt ba chiến lược chia chunk khác nhau bên trong. Bạn hãy tìm notebook có tên 001 chunking. Đồng thời, hãy đảm bảo bạn tải xuống tệp report.md đi kèm và đặt nó trong cùng thư mục với notebook đó. Tệp report.md này chứa một báo cáo mẫu hư cấu nhỏ mà chúng ta sẽ dùng cho mục đích kiểm thử khi tìm hiểu cách triển khai một RAG pipeline. Vậy thì

> **EN [08:20]:** inside of here, you'll find a couple of different cells. The first one contains a sample implementation of a chunk by character. So this is an implementation based upon the size-based strategy, where we are going to divide up our text into strings of equal length that also have some amount of overlap on them. You'll notice that the arguments are going to be the text, the size of each chunk, and then some amount of chunk overlap. So again, that is the number of characters we want to have on either side of the chunk. The next cell shows how we might chunk by sentence. So very similar idea, but now I'm using a regular expression to split the text up into individual sentences, and then each chunk will be formed out of some number of sentences with optionally a little bit of overlap on each side.

**VI [08:20]:** bên trong đây, bạn sẽ thấy một vài cell khác nhau. Cell đầu tiên chứa một ví dụ triển khai cho chunk by character (chia chunk theo ký tự). Đây là cách triển khai dựa trên chiến lược theo kích thước, trong đó ta sẽ chia văn bản thành các chuỗi có độ dài bằng nhau và có một phần chồng lấn nhất định. Bạn sẽ thấy các tham số truyền vào gồm có văn bản, kích thước của mỗi chunk và độ dài phần chồng lấn (chunk overlap). Nhắc lại, đó chính là số lượng ký tự mà chúng ta muốn lấy thêm ở hai phía của chunk. Cell tiếp theo minh họa cách chúng ta có thể chia chunk theo câu (chunk by sentence). Ý tưởng rất tương tự, nhưng lúc này tôi dùng biểu thức chính quy (regular expression) để tách văn bản thành từng câu riêng lẻ, và sau đó mỗi chunk sẽ được tạo thành từ một số lượng câu nhất định, kèm theo tùy chọn có thêm một phần chồng lấn nhỏ ở mỗi phía.

> **EN [09:03]:** And then finally, if we have really strong guarantees around the structure of our document and its exact contents, we might try to use a chunk by section, which would be an example of structure-based chunking. So in this example, it's going to look for a new line character, and then two pound signs, and then a space. And that is going to be our separation criteria. So we would get kind of executive summary would be the first chunk. Well, technically the second one, this would be the first chunk up here. But then we would get everything inside the executive summary all the way down to the table of contents that would start off our second chunk. And then the next chunk would be the methodology and then section one and so on. This will give us the best formatting for each chunk, because each chunk will consist of exactly one section, but it really only works because we have a guarantee around the structure of the document. We know it is marked down, and we know that we're only going to see that new line, pound, pound space, in the case that we have a new section beginning. Now let's test each of these really quickly. So back inside my notebook, I'm going to go down to the bottom cell and I'm going to first try out the chunk by character. So

**VI [09:03]:** Và cuối cùng, nếu có những đảm bảo thực sự chắc chắn về cấu trúc tài liệu cũng như nội dung chính xác của nó, chúng ta có thể thử dùng chunk by section (chia chunk theo mục) — một ví dụ của chia chunk dựa trên cấu trúc. Trong ví dụ này, code sẽ tìm ký tự xuống dòng, theo sau là hai dấu thăng và một khoảng trắng. Đó sẽ là tiêu chí phân tách của chúng ta. Nhờ vậy, phần tóm tắt điều hành (executive summary) sẽ trở thành chunk đầu tiên — à, về mặt kỹ thuật thì là chunk thứ hai, vì phần trên này mới là chunk đầu tiên. Nhưng sau đó ta sẽ lấy được toàn bộ nội dung trong phần tóm tắt điều hành kéo dài xuống tận phần mục lục, nơi bắt đầu chunk tiếp theo. Rồi chunk kế nữa sẽ là phần phương pháp luận (methodology), tiếp theo là mục một, v.v. Cách này mang lại định dạng tốt nhất cho mỗi chunk vì mỗi chunk sẽ bao gồm chính xác một mục, nhưng nó thực sự chỉ hiệu quả khi ta có sự đảm bảo về cấu trúc của tài liệu. Chúng ta biết nó là Markdown, và biết rằng chuỗi xuống dòng, hai dấu thăng, khoảng trắng đó chỉ xuất hiện khi bắt đầu một mục mới. Bây giờ hãy kiểm thử nhanh từng cách này. Quay lại notebook của tôi, tôi sẽ kéo xuống cell cuối cùng và thử nghiệm chunk by character trước. Vậy

> **EN [10:07]:** I'm opening up the file, getting all the text out of it. I'm going to chunk by character and then just print out each chunk with a little separator between each one. So I'll run that. and I will see that we get our first chunk right here, second, and so on. And right away, you can see that the default settings do not produce very good chunks. So the default settings are a chunk length of 150 with a overlap of 20. So in this case, each chunk doesn't really provide a whole lot of meaning. Like, what does this sentence right here really do for us? And can we really use it to answer any user question? I don't know, maybe not. So we might decide to dramatically change our default settings here. Maybe I want a chunk length of 500 with a overlap of 150. Let's see if that gives us something a little bit better. Okay, that's a little bit better than what we had before. So now I can start to see the formation of actual individual sections here that give us a little bit of information. You'll also very quickly start to notice the overlaps. So I can see addressing complex challenges.

**VI [10:07]:** tôi sẽ mở tệp lên và lấy toàn bộ văn bản bên trong ra. Tôi sẽ chia chunk theo ký tự rồi in ra từng chunk kèm một đường phân cách nhỏ giữa chúng. Bây giờ tôi chạy đoạn code đó, và thấy rằng chúng ta nhận được chunk đầu tiên ở đây, chunk thứ hai, v.v. Và ngay lập tức, bạn có thể thấy các thiết lập mặc định không tạo ra các chunk thực sự tốt. Thiết lập mặc định là độ dài chunk 150 với phần overlap là 20. Trong trường hợp này, mỗi chunk không mang lại quá nhiều ý nghĩa. Chẳng hạn, câu ngay tại đây thực sự giúp ích được gì cho chúng ta? Và liệu ta có thể dùng nó để trả lời câu hỏi nào của người dùng không? Chắc là không rồi. Vì vậy, chúng ta có thể quyết định thay đổi mạnh các thiết lập mặc định ở đây. Chẳng hạn, tôi muốn độ dài chunk là 500 với phần overlap là 150. Hãy xem liệu điều đó có mang lại kết quả khá hơn một chút không. Được rồi, kết quả này đã khá hơn trước một chút. Bây giờ tôi bắt đầu thấy sự hình thành của các mục riêng lẻ thực thụ cung cấp cho chúng ta một lượng thông tin nhất định. Bạn cũng sẽ nhanh chóng nhận thấy các phần chồng lấn. Ví dụ như tôi có thể thấy cụm "addressing complex challenges".

> **EN [11:10]:** Let turns out that exact phrase is included inside of the chunk right above. So that's an example of the overlapping that we get. All right, next up, let's try our second strategy, which is chunk by sentence. And again, I'm going to use the default arguments. And this one actually looks like it's pretty strong. So this should give us five sentences by default in each chunk with one sentence of overlap. And we are using a regular expression to split up each sentence. So there might be cases where it doesn't split a sentence correctly. But at first glance, yeah, I'd say this looks pretty good. Each chunk appears to give us a solid amount of information. And then finally, we can try out chunk by section.

**VI [11:10]:** Hóa ra cụm từ đó lại nằm chính xác trong chunk ngay phía trên. Đó là một ví dụ về phần chồng lặp (overlapping) mà chúng ta nhận được. Được rồi, tiếp theo hãy thử chiến lược thứ hai của chúng ta: chia chunk theo câu (chunk by sentence). Một lần nữa, mình sẽ giữ nguyên các tham số mặc định. Cách này thực sự có vẻ khá hiệu quả. Theo mặc định, nó sẽ chia mỗi chunk gồm 5 câu với 1 câu overlap. Ở đây chúng ta đang dùng regular expression để tách từng câu, nên có thể có những trường hợp câu không được tách chính xác. Nhưng thoạt nhìn thì kết quả này trông khá ổn. Mỗi chunk dường như đều cung cấp một lượng thông tin vững chắc. Và cuối cùng, chúng ta có thể thử chiến lược chia chunk theo mục (chunk by section).

> **EN [11:52]:** Now run that. And now we can see that the first chunk is not going to contain a lot of useful information, but everything after that is really, really strong because we are getting exactly a single section each time. I get just the executive summary, and then the table of contents, and then section one, section two, section three, and so on. So once again, which strategy you use entirely comes down to the nature of your document and what guarantees you have around its structure. For us, chunk by section looks fantastic. But if we are expecting to receive user-provided documents where there are no guarantees around the formatting of each document, then using chunk by section is probably not going to work out in the long run. In that case, we might fall back to chunk by sentence. But even this might not work pretty well, work out pretty well. Imagine that we are trying to chunk user-provided code, for example.

**VI [11:52]:** Bây giờ hãy chạy thử đoạn này. Chúng ta có thể thấy chunk đầu tiên sẽ không chứa nhiều thông tin hữu ích, nhưng mọi thứ sau đó thì thực sự rất tốt, vì mỗi lần chúng ta lấy được chính xác trọn vẹn một phần duy nhất. Mình nhận được riêng phần tóm tắt tổng quan (executive summary), rồi đến mục lục, tiếp theo là phần một, phần hai, phần ba, v.v. Một lần nữa, việc bạn chọn chiến lược nào phụ thuộc hoàn toàn vào bản chất của tài liệu và mức độ đảm bảo về mặt cấu trúc của nó. Với tài liệu của chúng ta, chia chunk theo mục trông rất tuyệt vời. Nhưng nếu chúng ta dự kiến nhận vào các tài liệu do người dùng cung cấp — nơi không có gì đảm bảo về định dạng của từng tài liệu — thì về lâu dài, việc chia chunk theo mục có lẽ sẽ không hiệu quả. Trong trường hợp đó, chúng ta có thể chuyển sang phương án dự phòng là chia chunk theo câu. Tuy nhiên, ngay cả cách này cũng có thể không hoạt động tốt lắm. Ví dụ, hãy tưởng tượng chúng ta đang cố chia chunk cho mã nguồn do người dùng cung cấp chẳng hạn.

> **EN [12:43]:** Well, if we try to split code up into individual sentences, we are probably going to get a lot of unexpected results, because code tends to have periods in very unexpected places. So that might mean that we just fall back to the old reliable standard, which is chunk by character. Chunk by character is not guaranteed to give you the best results, but it's going to work vast majority of the time and it's going to work out reasonably well.

**VI [12:43]:** Nếu chúng ta cố gắng tách mã nguồn thành từng câu riêng lẻ, rất có thể sẽ gặp phải hàng loạt kết quả ngoài ý muốn, bởi vì trong code thường xuất hiện dấu chấm ở những vị trí rất bất ngờ. Vì vậy, điều đó có nghĩa là chúng ta chỉ cần quay về giải pháp tiêu chuẩn lâu đời và đáng tin cậy nhất: chia chunk theo ký tự (chunk by character). Chia chunk theo ký tự không đảm bảo sẽ cho bạn kết quả tốt nhất, nhưng nó sẽ hoạt động ổn định trong phần lớn trường hợp và cho ra kết quả khá hợp lý.
