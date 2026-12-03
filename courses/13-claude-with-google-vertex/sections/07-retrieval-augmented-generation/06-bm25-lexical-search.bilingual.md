# 7.6 — BM25 lexical search
**Tiêu đề (VI):** Tìm kiếm từ vựng BM25
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289195
- **Bản tiếng Anh nguyên gốc:** [`06-bm25-lexical-search.en.md`](./06-bm25-lexical-search.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building a RAG pipeline, you'll quickly discover that semantic search alone doesn't always return the best results. Sometimes you need exact term matches that semantic search might miss. The solution is to combine semantic search with lexical search using a technique called BM25.

**VI:** Khi xây dựng một RAG pipeline, bạn sẽ nhanh chóng nhận ra rằng chỉ riêng semantic search (tìm kiếm ngữ nghĩa) không phải lúc nào cũng trả về kết quả tốt nhất. Đôi khi bạn cần khớp chính xác từng thuật ngữ mà semantic search có thể bỏ sót. Giải pháp là kết hợp semantic search với lexical search (tìm kiếm từ vựng) bằng một kỹ thuật gọi là BM25.

## The Problem with Semantic Search Alone
## Vấn đề khi chỉ dùng Semantic Search

> **EN:**
> Let's say you're searching for a specific incident ID like "INC-2023-Q4-011" in a document. While this exact term appears multiple times in relevant sections, semantic search might return unrelated sections that are semantically similar but don't actually contain the specific term you're looking for.

**VI:** Giả sử bạn đang tìm kiếm một mã sự cố cụ thể như "INC-2023-Q4-011" trong một tài liệu. Dù cụm từ chính xác này xuất hiện nhiều lần trong các phần liên quan, semantic search có thể trả về những phần không liên quan chỉ vì chúng tương đồng về mặt ngữ nghĩa, nhưng thực tế lại không chứa đúng cụm từ bạn đang tìm.

> **EN:**
> This happens because semantic search focuses on meaning rather than exact matches. When you need precise term matching, you need a different approach.

**VI:** Điều này xảy ra do semantic search tập trung vào ý nghĩa thay vì khớp chính xác từ khóa. Khi cần khớp chính xác thuật ngữ, bạn cần một cách tiếp cận khác.

## Hybrid Search Strategy
## Chiến lược Hybrid Search (Tìm kiếm kết hợp)

> **EN:**
> The solution is to run two searches in parallel and merge the results:

**VI:** Giải pháp là chạy song song hai cơ chế tìm kiếm rồi gộp kết quả lại:

> **EN:**
> - Semantic Search - Uses embeddings and vector databases for meaning-based matching

**VI:** - Semantic Search - Sử dụng embeddings và vector database để đối chiếu dựa trên ngữ nghĩa

> **EN:**
> - Lexical Search - Uses classic text search for exact term matching

**VI:** - Lexical Search - Sử dụng tìm kiếm văn bản truyền thống để khớp chính xác thuật ngữ

> **EN:**
> - Merge Results - Combines both result sets for better coverage

**VI:** - Gộp kết quả (Merge Results) - Kết hợp cả hai tập kết quả để tăng độ bao phủ

## How BM25 Works
## Cách BM25 hoạt động

> **EN:**
> BM25 (Best Match 25) is a popular algorithm for lexical search in RAG pipelines. Here's how it processes a search query:

**VI:** BM25 (Best Match 25) là một thuật toán phổ biến cho lexical search trong các RAG pipeline. Dưới đây là cách nó xử lý một truy vấn tìm kiếm:

> **EN:**
> The algorithm follows these key steps:

**VI:** Thuật toán thực hiện theo các bước chính sau:

> **EN:**
> - Tokenize the query - Break the user's question into individual terms

**VI:** - Tokenize truy vấn - Tách câu hỏi của người dùng thành các từ riêng lẻ

> **EN:**
> - Count term frequency - See how often each term appears across all documents

**VI:** - Đếm tần suất từ - Xem mức độ xuất hiện của từng từ trên toàn bộ các tài liệu

> **EN:**
> - Weight terms by rarity - Terms used less frequently get higher importance scores

**VI:** - Đánh trọng số theo độ hiếm - Các từ ít xuất hiện hơn sẽ nhận điểm quan trọng cao hơn

> **EN:**
> - Find best matches - Return chunks that contain more instances of the higher-weighted terms

**VI:** - Tìm kết quả khớp tốt nhất - Trả về các chunk chứa nhiều lần xuất hiện hơn của những thuật ngữ có trọng số cao hơn

> **EN:**
> The key insight is that rare terms like "INC-2023-Q4-011" are much more important for search than common words like "a" or "the".

**VI:** Điểm mấu chốt là những thuật ngữ hiếm gặp như "INC-2023-Q4-011" quan trọng hơn nhiều đối với việc tìm kiếm so với các từ phổ biến như "a" hay "the".

## Implementing BM25 Search
## Triển khai tìm kiếm BM25

> **EN:**
> Here's how to set up a BM25 search system:

**VI:** Dưới đây là cách thiết lập một hệ thống tìm kiếm BM25:

```
# Create a BM25 store
store = BM25Index()

# Add documents to the store
for chunk in chunks:
    store.add_document({"content": chunk})

# Search the store
results = store.search("What happened with INC-2023-Q4-011?", 3)
```

> **EN:**
> The BM25 implementation provides the same API as your semantic search system - both have `add_document()` and `search()` methods, making them easy to use together.

**VI:** Phần triển khai BM25 cung cấp cùng một API với hệ thống semantic search của bạn — cả hai đều có phương thức `add_document()` và `search()`, giúp bạn dễ dàng sử dụng chúng cùng nhau.

## Better Search Results
## Kết quả tìm kiếm tốt hơn

> **EN:**
> When you run the same query through BM25 that failed with semantic search alone, you get much better results. Instead of returning irrelevant sections, BM25 prioritizes the sections that actually contain your specific search terms.

**VI:** Khi bạn chạy chính truy vấn từng thất bại với semantic search đơn thuần qua BM25, bạn sẽ nhận được kết quả tốt hơn hẳn. Thay vì trả về các phần không liên quan, BM25 ưu tiên những phần thực sự chứa các thuật ngữ tìm kiếm cụ thể của bạn.

> **EN:**
> The algorithm correctly identifies that "INC-2023-Q4-011" is a rare, important term and ranks documents containing it much higher than documents with only common words from the query.

**VI:** Thuật toán xác định chính xác rằng "INC-2023-Q4-011" là một thuật ngữ hiếm và quan trọng, đồng thời xếp hạng các tài liệu chứa nó cao hơn hẳn so với những tài liệu chỉ có các từ phổ biến từ truy vấn.

## Next Steps
## Các bước tiếp theo

> **EN:**
> Now that you have both semantic and lexical search systems working independently, the next step is merging their results. This hybrid approach gives you the best of both worlds - the contextual understanding of semantic search combined with the precision of exact term matching from lexical search.

**VI:** Bây giờ khi bạn đã có cả hệ thống semantic search và lexical search hoạt động độc lập, bước tiếp theo là gộp kết quả của chúng lại. Cách tiếp cận kết hợp (hybrid) này mang lại ưu điểm của cả hai phương pháp — khả năng hiểu ngữ cảnh của semantic search kết hợp với độ chính xác khi khớp từng thuật ngữ của lexical search.

> **EN:**
> Both search systems use similar APIs, making it straightforward to query both in parallel and combine their results into a single, more comprehensive result set.

**VI:** Cả hai hệ thống tìm kiếm đều sử dụng API tương đồng, giúp bạn dễ dàng truy vấn song song cả hai và kết hợp kết quả thành một tập kết quả duy nhất, toàn diện hơn.

#### Downloads
#### Tải xuống

> **EN:**
> - [004_bm25.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289195) *(tải từ trang bài học)*

**VI:** - [004_bm25.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289195) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289195) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289195) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We've got the first iteration of our RAG pipeline put together. Everything looks good right now, but we're going to very quickly realize that, well, maybe we are not getting the best search results. Let me show you an example. If you open up the report.md file and scroll down just a little bit to the software engineering section, here it is right here. You'll notice that it has the statement of INC, which is short for Incident, 2023 Q4-011. And it looks like that search term occurs three times inside of this paragraph. So here's one right here, two right there, three right here. And if I continue searching throughout the document, I'll see that it is also mentioned down here inside of Section 10, Cybersecurity Analysis.

**VI [00:00]:** Chúng ta đã ghép nối xong phiên bản đầu tiên của pipeline RAG. Hiện tại mọi thứ trông khá ổn, nhưng bạn sẽ rất nhanh nhận ra rằng có lẽ chúng ta chưa có được kết quả tìm kiếm tốt nhất. Để tôi cho bạn xem một ví dụ. Nếu bạn mở file report.md và cuộn xuống một chút tới phần kỹ thuật phần mềm (software engineering), nó nằm ngay đây. Bạn sẽ thấy có đoạn đề cập đến INC — viết tắt của Incident (sự cố) — 2023 Q4-011. Và có vẻ cụm từ tìm kiếm đó xuất hiện ba lần trong đoạn văn này: một lần ở đây, hai lần ở kia, và ba lần ngay chỗ này. Và nếu tôi tiếp tục tìm trong toàn bộ tài liệu, tôi sẽ thấy nó cũng được nhắc tới ở phía dưới trong Mục 10, Phân tích An ninh mạng (Cybersecurity Analysis).

> **EN [00:42]:** It's mentioned inside the header, and then one time inside the actual paragraph itself right there. Now, I want to try searching for this term, this incident 2023 Q4011. And we're just going to see what happens. In other words, what search results do we actually get back using semantic search? So back inside of my notebook, I'm going to update the user query right here to be what happened with incident 2023. Then I'm going to rerun all cells and we'll see what result we get. All right, so take a look at this. It's a little bit surprising result. We get section 10, which is good. That's definitely the result we would want to see at first, in the list, because section 10 is all about this incident. But then very surprisingly, the next result is section 3, financial analysis. Well, if you open up section 3, right here, you'll notice that nowhere inside of section 3 is that incident ever mentioned. So we are getting some output from our semantic search that is a little bit surprising here. What we really wanted to get back was section 10 and then section 2,

**VI [00:42]:** Nó được nhắc đến trong tiêu đề, rồi một lần nữa ngay trong đoạn văn thực tế ở đó. Bây giờ, tôi muốn thử tìm kiếm thuật ngữ này, sự cố 2023 Q4011 này. Và chúng ta hãy xem chuyện gì sẽ xảy ra. Nói cách khác, semantic search thực sự trả về cho chúng ta những kết quả tìm kiếm nào? Quay lại notebook của mình, tôi sẽ cập nhật truy vấn của người dùng ngay tại đây thành: chuyện gì đã xảy ra với sự cố 2023. Sau đó tôi sẽ chạy lại toàn bộ các cell và xem kết quả thu được. Được rồi, hãy nhìn vào đây. Kết quả hơi bất ngờ một chút. Chúng ta nhận được mục 10, điều này rất tốt. Đó chắc chắn là kết quả chúng ta muốn thấy đầu tiên trong danh sách, vì mục 10 nói hoàn toàn về sự cố này. Nhưng điều rất bất ngờ là kết quả tiếp theo lại là mục 3, phân tích tài chính. Nếu bạn mở mục 3 ngay tại đây, bạn sẽ thấy không hề có bất kỳ chỗ nào trong mục 3 nhắc đến sự cố đó cả. Vậy là chúng ta đang nhận được kết quả từ semantic search hơi bất ngờ một chút. Thứ chúng ta thực sự muốn nhận lại là mục 10 rồi đến mục 2,

> **EN [01:45]:** but what we got was section 10 and then unfortunately section 3. And section 3 appears to be completely irrelevant when it comes to investigating this incident. So even though the semantic search technique we put together is really fantastic and it's going to work well a lot of the time, there are these corner cases where it really just doesn't quite work as expected. So let's take a look at a technique we can use to improve our search results and hopefully get the results we want, which is Section 10 and then Section 2. All right, so here's the general strategy we are going to use. Whenever a user asks a question, we're going to feed that question into our semantic search side of the equation, which is generating those embeddings and using the vector database. But then in parallel, at the same time, we're also going to implement a separate lexical search system. Now, lexical search is more like classic text search, where we are going to break down the user's question into individual words and then trying to find chunks of text that seem to include those words. Once we go through the search process in both different systems, we'll get two

**VI [01:45]:** nhưng thứ chúng ta nhận được lại là mục 10 và đáng tiếc là sau đó đến mục 3. Và mục 3 có vẻ hoàn toàn không liên quan khi điều tra sự cố này. Vì vậy, dù kỹ thuật semantic search chúng ta xây dựng thực sự tuyệt vời và sẽ hoạt động tốt trong phần lớn trường hợp, vẫn có những trường hợp biên (corner case) mà nó không hoạt động đúng như kỳ vọng. Vậy hãy xem một kỹ thuật chúng ta có thể dùng để cải thiện kết quả tìm kiếm và hy vọng thu được kết quả mong muốn là Mục 10 rồi đến Mục 2. Được rồi, đây là chiến lược tổng thể mà chúng ta sẽ áp dụng. Bất cứ khi nào người dùng đặt câu hỏi, chúng ta sẽ đưa câu hỏi đó vào nhánh semantic search — tức là tạo các embeddings và dùng vector database. Nhưng song song, cùng lúc đó, chúng ta cũng sẽ triển khai một hệ thống lexical search riêng biệt. Lexical search giống tìm kiếm văn bản truyền thống hơn, nơi chúng ta tách câu hỏi của người dùng thành từng từ riêng lẻ rồi cố gắng tìm các đoạn văn bản (chunk) có chứa những từ đó. Sau khi chạy quá trình tìm kiếm ở cả hai hệ thống khác nhau, chúng ta sẽ có hai

> **EN [02:49]:** sets results and then we will merge the results together. And the hope here is that we'll get a little bit better balance of search results where we get both the kind of semantic aspect and the plain text search aspect included in one result set. So hopefully we will eventually get a result that looks like this over here. Now to implement this lexical search, there are a tremendous number of methods for implementing a text search, but a very common method that you're going to see used in RAG pipelines, like the one we are building right now, is a technique referred to as BM25. Now this is short for Best Match 25. In the rest of this video, I'm going to give you a high-level overview of how this algorithm works, and I'm going to take a look at a notebook that actually implements BM25, so we'll be able to play around with it directly and see what kind of search results we get. So here's the general idea behind the BM25 algorithm. Now, again, I'm going to give you a high-level overview, and I'm going to leave out a couple of smaller steps just to simplify things and make it easier to understand. Everything is going to begin with us receiving a user's query. And let's imagine this

**VI [02:49]:** tập kết quả và sau đó chúng ta sẽ hợp nhất chúng lại với nhau. Hy vọng ở đây là chúng ta sẽ đạt được sự cân bằng tốt hơn trong kết quả tìm kiếm, khi cả khía cạnh ngữ nghĩa lẫn khía cạnh tìm kiếm văn bản thuần túy đều được đưa vào cùng một tập kết quả. Nhờ vậy, cuối cùng chúng ta sẽ nhận được kết quả trông giống như thế này ở đây. Bây giờ để triển khai lexical search này, có vô số phương pháp thực hiện tìm kiếm văn bản, nhưng một phương pháp rất phổ biến mà bạn sẽ thường thấy được dùng trong các pipeline RAG giống như pipeline chúng ta đang xây dựng hiện tại là một kỹ thuật gọi là BM25. Đây là viết tắt của Best Match 25. Trong phần còn lại của video này, tôi sẽ cung cấp cho bạn cái nhìn tổng quan ở mức cao về cách thuật toán này hoạt động, và tôi sẽ xem qua một notebook thực sự triển khai BM25, nhờ đó chúng ta có thể thử nghiệm trực tiếp và xem mình nhận được loại kết quả tìm kiếm nào. Vậy đây là ý tưởng chung đằng sau thuật toán BM25. Một lần nữa, tôi sẽ trình bày tổng quan ở mức cao và lược bỏ vài bước nhỏ để đơn giản hóa và giúp dễ hiểu hơn. Mọi thứ sẽ bắt đầu bằng việc chúng ta nhận được truy vấn của người dùng. Hãy tưởng tượng trong trường hợp này,

> **EN [03:53]:** case, they put in a search string like this right here, just A, so the word A, and then incident 2023Q4011. In step one, we're going to tokenize the user's query. And that means we're going to break it up into separate chunks. There are different ways in which we can tokenize a user's query, but right now we're going to use a very simple method, which is to just remove punctuation and break up the return all terms based upon spaces. So in this case, I would end up with separate search query terms of A and an incident 2023. Next, we're going to see how often each of these different search terms occurs across all of our different documents, or in our case, really text chunks. So let's imagine that we only have two text chunks in this scenario. So we're going to see how often the word A, and the word incident, blah, blah, blah, occurs across each of these chunks. And it looks like this first chunk right here has A right there, A right there, and then the second one has A, A, A.

**VI [03:53]:** họ nhập vào một chuỗi tìm kiếm như thế này ngay đây: chỉ là "A", tức từ A, rồi đến incident 2023Q4011. Ở bước một, chúng ta sẽ tokenize truy vấn của người dùng. Điều đó nghĩa là chúng ta sẽ tách nó thành các phần riêng lẻ. Có nhiều cách khác nhau để tokenize truy vấn của người dùng, nhưng hiện tại chúng ta sẽ dùng một phương pháp rất đơn giản: chỉ loại bỏ dấu câu và tách các thuật ngữ dựa trên khoảng trắng. Vậy trong trường hợp này, tôi sẽ thu được các thuật ngữ truy vấn riêng biệt là A và incident 2023. Tiếp theo, chúng ta sẽ xem mỗi thuật ngữ tìm kiếm khác nhau này xuất hiện thường xuyên ra sao trên toàn bộ các tài liệu, hay trong trường hợp của chúng ta thực chất là các text chunk. Hãy tưởng tượng chúng ta chỉ có hai text chunk trong kịch bản này. Chúng ta sẽ kiểm tra xem từ A và từ incident, vân vân, xuất hiện bao nhiêu lần trong từng chunk này. Và có vẻ như chunk đầu tiên ngay đây có một chữ A ở chỗ này, một chữ A ở chỗ kia, còn chunk thứ hai thì có A, A, A.

> **EN [04:49]:** So in total, I would count all those up and I would have five A's. And then I would see how often I have incident 2023. It looks like there's only one right here. So I'd end up with a frequency of one. Next up, we're going to assign a relative importance to each term based upon its usage frequency. So in the case of the word A, it was used five times. And because it was used rather often, we're going to say this term is not super important because it is used all the place across all of our different documents, or again, our case, our text chunks. But incident 2023, that was used very infrequently, which means it is probably going to be of greater search importance.

**VI [04:49]:** Vậy tổng cộng, tôi đếm lại tất cả thì có năm từ A. Sau đó, tôi sẽ xem tần suất xuất hiện của cụm incident 2023 là bao nhiêu. Có vẻ chỉ có một lần ngay tại đây, nên tần suất thu được là một. Tiếp theo, chúng ta sẽ gán mức độ quan trọng tương đối cho từng từ dựa trên tần suất sử dụng của nó. Với từ A, nó xuất hiện tới năm lần. Và vì được dùng khá thường xuyên, chúng ta sẽ xem từ này không quá quan trọng bởi nó xuất hiện tràn lan khắp các tài liệu khác nhau — hay trong trường hợp của chúng ta là các đoạn văn bản (text chunk). Ngược lại, incident 2023 lại xuất hiện rất ít, đồng nghĩa với việc nhiều khả năng nó có giá trị tìm kiếm cao hơn.

> **EN [05:30]:** Then finally, in the last step, we're going to find the text chunk that uses the higher weighted terms more often. So in this case, the first text chunk right here, it only has two A's, whereas the second one has three A's, but A's are not super important because they're used rather frequently across all over different chunks. However, TextChunk 1 uses Incident 2023 one time, and that is a highly weighted term. It's a really important term. So in this case, we would say this is probably our best text chunk, and we would want to return this as a prime search result. Now again, to see all this in action, let's take a look at a quick Jupyter Notebook. So back inside of my editor, I'm going to find a new notebook. This one is called 004 _BM25. Again, at the top, I've got some code relating to a chunking by section.

**VI [05:30]:** Cuối cùng, ở bước sau cùng, chúng ta sẽ tìm text chunk sử dụng các thuật ngữ có trọng số cao thường xuyên hơn. Trong trường hợp này, text chunk đầu tiên ở đây chỉ có hai từ "A", trong khi chunk thứ hai có tới ba từ "A", nhưng từ "A" không quá quan trọng vì nó xuất hiện khá dày đặc ở hầu hết các chunk khác nhau. Tuy nhiên, TextChunk 1 lại sử dụng "Incident 2023" một lần, và đó là một thuật ngữ có trọng số cao. Đó là một thuật ngữ thực sự quan trọng. Vì vậy trong trường hợp này, chúng ta có thể nói đây nhiều khả năng là text chunk tốt nhất và chúng ta muốn trả về nó như một kết quả tìm kiếm hàng đầu. Một lần nữa, để thấy toàn bộ cơ chế này hoạt động thực tế ra sao, hãy cùng xem nhanh một Jupyter Notebook. Quay lại trình soạn thảo, mình sẽ mở một notebook mới. File này có tên là 004_BM25. Tương tự, ở phía trên cùng, mình đã có sẵn một số đoạn mã liên quan đến việc chia chunk theo từng phần (section).

> **EN [06:19]:** I've then got a basic implementation of BM25 in the form of this class called BM25Index. So I'm going to collapse that cell, make sure I run it. I'm going to read the contents of our report file. And then we're going to go through three separate steps here. We're going to first chunk the text by section. We're going to create a BM25Index store. And we're going to add each text chunk to it. And then we're going to attempt to search the store. And once again, our hope here is that we're going to maybe get some search results that look a little bit closer to this. Maybe not exactly these results, but I definitely want to see the sections that use Incident 2023 before I ever see some results that don't include that search term at all.

**VI [06:19]:** Tiếp theo, mình có một phần triển khai cơ bản của BM25 dưới dạng class tên là BM25Index. Mình sẽ thu gọn cell đó lại và nhớ chạy nó nhé. Mình sẽ đọc nội dung của file báo cáo. Sau đó, chúng ta sẽ đi qua ba bước riêng biệt ở đây. Đầu tiên, chúng ta sẽ chia văn bản thành các chunk theo từng phần (section). Tiếp theo, chúng ta sẽ tạo một store BM25Index và thêm từng text chunk vào đó. Cuối cùng, chúng ta sẽ thử tìm kiếm trên store này. Một lần nữa, kỳ vọng ở đây là chúng ta sẽ nhận được những kết quả tìm kiếm gần giống với phần này hơn. Có thể không giống hệt hoàn toàn, nhưng mình chắc chắn muốn thấy các phần có sử dụng "Incident 2023" xuất hiện trước bất kỳ kết quả nào không hề chứa cụm từ tìm kiếm đó.

> **EN [07:01]:** So let's see how we do. Okay, let's take care of step one here. We need to chunk the text by section. So we've gone over this a couple times now. We'll say chunks is chunk by section with text. Next up, I'm going to create a store. And I'm going to loop over all my chunks and add them in as documents to the store. So I'll say for chunk in chunks store add document. And I'll pass in a dictionary with a content of chunk. I'm gonna run that. And I'll finally, I'm going to search over the store. I'll say store search. And I'll use that same term that I used in the previous notebook that did not give us the very good result. So I'll ask what happened with incident 2023 Q4011. And I'm going to ask for the first three search results.

**VI [07:01]:** Hãy xem kết quả ra sao nhé. Được rồi, hãy xử lý bước một: chúng ta cần chia nhỏ văn bản theo từng phần. Phần này chúng ta đã làm qua vài lần rồi. Tôi sẽ gán `chunks` bằng kết quả hàm chia theo phần với đầu vào `text`. Tiếp theo, tôi sẽ tạo một `store`, rồi lặp qua toàn bộ các chunk và thêm chúng vào `store` dưới dạng các tài liệu. Với mỗi `chunk` trong `chunks`, tôi gọi `store add document` và truyền vào một dictionary có `content` là `chunk`. Tôi sẽ chạy đoạn mã đó. Và cuối cùng, tôi sẽ tìm kiếm trên `store` bằng `store search`, sử dụng đúng cụm truy vấn đã dùng ở notebook trước nhưng chưa cho kết quả tốt. Tôi sẽ truy vấn "what happened with incident 2023 Q4011" và yêu cầu lấy ba kết quả tìm kiếm đầu tiên.

> **EN [07:57]:** And then I'm going to print up the results very nicely just so we can interpret them really well. We'll say for doc, distance in results. And I'll print out the distance, a new line, doc with content. And again, I'm only going to print out the first 200 lines. And then how about a new line, a couple of separators in another new line. I'm going to run this and we'll see what we get. All right, so that's a much better search result than what we had before. Now I'm going to see software engineering first and then cybersecurity after that and then methodology down here. So now I am actually prioritizing the sections that use the most important search term inside my query, which was the incident 2023. And you'll notice that I don't really have quite as much importance around the other terms like what happened with. Those aren't quite as important terms, and they might be used several times inside of the original report, so I would not weigh those as heavily in the output results. But this incident 2023, that's a very rare term inside of a report, so it should definitely have a much higher weighting.

**VI [07:57]:** Sau đó, tôi sẽ in các kết quả ra thật gọn gàng để chúng ta dễ đọc và phân tích. Tôi sẽ lặp với `doc`, `distance` trong `results`, rồi in ra `distance`, xuống dòng, tiếp đến là `content` của `doc`. Một lần nữa, tôi chỉ in ra 200 dòng đầu tiên, kèm thêm một dòng mới, vài dấu phân cách và một dòng mới nữa. Tôi sẽ chạy đoạn mã này để xem chúng ta thu được gì. Tuyệt vời, đây là một kết quả tìm kiếm tốt hơn rất nhiều so với trước đây. Giờ tôi đã thấy phần kỹ thuật phần mềm (software engineering) lên đầu, tiếp theo là an ninh mạng (cybersecurity) và bên dưới là phương pháp luận (methodology). Như vậy, hệ thống đã thực sự ưu tiên các phần có sử dụng từ khóa tìm kiếm quan trọng nhất trong câu truy vấn của tôi, đó là incident 2023. Bạn cũng sẽ nhận thấy các từ còn lại như "what happened with" không được đặt nặng mức độ quan trọng bằng. Những từ đó không quá quan trọng và có thể xuất hiện nhiều lần trong báo cáo gốc, nên tôi sẽ không đánh trọng số cao cho chúng trong kết quả đầu ra. Ngược lại, incident 2023 là một cụm từ rất hiếm gặp trong báo cáo, nên chắc chắn nó phải có trọng số cao hơn hẳn.

> **EN [08:59]:** And we can see that reflected very clearly inside of our search results. All right, so now, at this point in time, we have two separate search systems. We have semantic search put together, and we have this kind of more lexical, a little bit more classic text search system. And you might notice that in the implementation of these two stores, back up here in the cell right here, I put them together with a rather similar API. They both have an add document function and they both have a search function down here as well. So now that we have these two separate search systems, one which implements semantic search and one which implements lexical search, we're going to come back in the next video and we're going to merge these two search systems together.

**VI [08:59]:** Và chúng ta có thể thấy điều đó được thể hiện rất rõ ràng trong kết quả tìm kiếm. Được rồi, vậy là đến thời điểm này, chúng ta đã có hai hệ thống tìm kiếm riêng biệt. Chúng ta đã dựng xong semantic search, và cũng đã có hệ thống tìm kiếm mang tính lexical, kiểu tìm kiếm văn bản truyền thống hơn một chút. Và bạn có thể nhận thấy trong phần triển khai của hai store này, ngay ở cell phía trên đây, mình đã thiết kế chúng với một API khá tương đồng. Cả hai đều có hàm add document và đều có hàm search ở phía dưới này nữa. Vậy nên, giờ đây khi đã có hai hệ thống tìm kiếm riêng biệt — một hệ thống triển khai semantic search và một hệ thống triển khai lexical search — chúng ta sẽ quay lại ở video tiếp theo để gộp hai hệ thống tìm kiếm này lại với nhau.

> **EN [09:42]:** Whenever a user submits a query, we're going to forward it off to both of these different search systems. We're going to get back a set of results from both and we're going to merge those results together. And hopefully we'll have all the best outcomes of semantic search along with some of the more classic results of lexical search as well.

**VI [09:42]:** Mỗi khi người dùng gửi một truy vấn, chúng ta sẽ chuyển nó tới cả hai hệ thống tìm kiếm khác nhau này. Sau đó, chúng ta thu về hai tập kết quả từ cả hai bên rồi gộp chúng lại với nhau. Hy vọng rằng nhờ vậy, chúng ta sẽ tận dụng được tất cả những ưu điểm tốt nhất của semantic search song song với các kết quả kiểu cổ điển của lexical search.
