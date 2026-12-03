# 6.6 — BM25 lexical search
**Tiêu đề (VI):** Tìm kiếm từ vựng BM25
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776
- **Bản tiếng Anh nguyên gốc:** [`06-bm25-lexical-search.en.md`](./06-bm25-lexical-search.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When building a RAG pipeline, you'll quickly discover that semantic search alone doesn't always return the best results. Sometimes you need exact keyword matches that semantic search might miss. The solution is to combine semantic search with lexical search using a technique called BM25.

**VI:** Khi xây dựng một RAG pipeline, bạn sẽ nhanh chóng nhận ra rằng chỉ riêng semantic search (tìm kiếm ngữ nghĩa) không phải lúc nào cũng trả về kết quả tốt nhất. Đôi khi bạn cần khớp chính xác từ khóa mà semantic search có thể bỏ sót. Giải pháp là kết hợp semantic search với lexical search (tìm kiếm theo từ khóa) bằng một kỹ thuật gọi là BM25.

## The Problem with Semantic Search Alone
## Vấn đề khi chỉ dùng Semantic Search

> **EN:**
> Let's say you're searching for a specific incident ID like "INC-2023-Q4-011" in a document. While this exact term appears multiple times in relevant sections, semantic search might return unrelated sections that seem semantically similar but don't actually contain the specific information you need.

**VI:** Giả sử bạn đang tìm một mã sự cố cụ thể như "INC-2023-Q4-011" trong một tài liệu. Dù cụm từ chính xác này xuất hiện nhiều lần trong các phần liên quan, semantic search có thể trả về những phần không liên quan nhưng trông có vẻ tương đồng về mặt ngữ nghĩa mà thực chất lại không chứa thông tin cụ thể bạn cần.

> **EN:**
> This happens because semantic search focuses on meaning rather than exact text matches. When you need precise keyword matching, you need a different approach.

**VI:** Điều này xảy ra vì semantic search tập trung vào ý nghĩa thay vì khớp văn bản chính xác. Khi bạn cần khớp từ khóa chính xác, bạn cần một cách tiếp cận khác.

## Hybrid Search Strategy
## Chiến lược Hybrid Search (Tìm kiếm kết hợp)

> **EN:**
> The solution is to run both semantic and lexical searches in parallel, then merge the results. This gives you the best of both worlds:

**VI:** Giải pháp là chạy song song cả semantic search và lexical search, sau đó hợp nhất kết quả. Cách này mang lại cho bạn ưu điểm của cả hai phương pháp:

> **EN:**
> - Semantic search - Finds conceptually related content using embeddings

**VI:** - Semantic search - Tìm nội dung liên quan về mặt khái niệm bằng embeddings

> **EN:**
> - Lexical search - Finds exact keyword matches using classic text search

**VI:** - Lexical search - Tìm các kết quả khớp từ khóa chính xác bằng tìm kiếm văn bản truyền thống

> **EN:**
> - Merged results - Combines both approaches for better overall relevance

**VI:** - Kết quả hợp nhất - Kết hợp cả hai cách tiếp cận để cải thiện mức độ liên quan tổng thể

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
> - Score documents - Find text chunks that contain more instances of the higher-weighted terms

**VI:** - Chấm điểm tài liệu - Tìm các đoạn văn bản chứa nhiều từ có trọng số cao hơn

> **EN:**
> The key insight is that rare terms like "INC-2023-Q4-011" are much more important for search relevance than common words like "a" or "the".

**VI:** Điểm mấu chốt là những từ hiếm như "INC-2023-Q4-011" quan trọng hơn nhiều đối với mức độ liên quan của kết quả tìm kiếm so với những từ phổ biến như "a" hay "the".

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
> The BM25 implementation maintains a similar API to your vector store, with `add_document()` and `search()` methods. This consistency makes it easy to use both systems together.

**VI:** Phần triển khai BM25 duy trì API tương tự như vector store của bạn, với các phương thức `add_document()` và `search()`. Sự nhất quán này giúp bạn dễ dàng sử dụng kết hợp cả hai hệ thống với nhau.

## Better Search Results
## Kết quả tìm kiếm tốt hơn

> **EN:**
> When you run the same query through BM25 that failed with semantic search alone, you get much better results. The algorithm correctly prioritizes sections that contain the exact incident ID, ranking them higher than sections that might be semantically related but don't contain the specific term you're looking for.

**VI:** Khi bạn chạy cùng một truy vấn qua BM25 — truy vấn từng thất bại nếu chỉ dùng semantic search — bạn sẽ nhận được kết quả tốt hơn nhiều. Thuật toán ưu tiên chính xác các phần chứa đúng mã sự cố, xếp hạng chúng cao hơn những phần có thể liên quan về ngữ nghĩa nhưng không chứa từ khóa cụ thể mà bạn đang tìm.

> **EN:**
> The search results now properly surface the Software Engineering section and Cybersecurity section that actually discuss the incident, rather than returning unrelated content like Financial Analysis.

**VI:** Kết quả tìm kiếm giờ đây hiển thị đúng phần Software Engineering và phần Cybersecurity thực sự bàn về sự cố này, thay vì trả về nội dung không liên quan như Financial Analysis.

## Next Steps
## Các bước tiếp theo

> **EN:**
> Now that you have both semantic and lexical search systems working independently, the next step is to merge their results. This hybrid approach will give you the semantic understanding of embeddings combined with the precision of keyword matching, creating a more robust search experience for your RAG pipeline.

**VI:** Giờ đây khi bạn đã có cả hệ thống semantic search và lexical search hoạt động độc lập, bước tiếp theo là hợp nhất kết quả của chúng. Cách tiếp cận kết hợp (hybrid) này sẽ mang lại cho bạn khả năng hiểu ngữ nghĩa của embeddings kết hợp với độ chính xác của việc khớp từ khóa, tạo nên trải nghiệm tìm kiếm mạnh mẽ hơn cho RAG pipeline của bạn.

#### Downloads
#### Tải xuống

> **EN:**
> - [004_bm25.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

**VI:** - [004_bm25.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

> **EN:**
> - [004_bm25_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

**VI:** - [004_bm25_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276776) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We've got the first iteration of our rag pipeline put together. Everything looks good right now, but we're going to very quickly realize that, well, maybe we are not getting the best search results. Let me show you an example. If you open up the report.md file and scroll down just a little bit to the software engineering section, here it is right here, you'll notice that it has the statement of INC, which is short for incident 2023 Q4 011, and it looks like that search term occurs three times inside of this paragraph. So here's one right here, two right there, three right here. And if I continue searching throughout the document, I'll see that it is also mentioned down here inside of section 10, cyber security and analysis. It's mentioned inside the header and then one time inside the actual paragraph itself right there. Now I want to try searching for this term, this incident 2023 Q4 011 and we're just going to see what happens. In other words, what search results do we actually get back using semantic search? So back inside of my notebook, I'm going to update the user query right here to be what happened with incident 2023. Then I'm going to

**VI [00:00]:** Chúng ta đã hoàn thành phiên bản đầu tiên của RAG pipeline. Mọi thứ hiện tại trông có vẻ ổn, nhưng ta sẽ rất nhanh nhận ra rằng có lẽ mình vẫn chưa thu được kết quả tìm kiếm tốt nhất. Để tôi chỉ cho bạn một ví dụ. Nếu bạn mở file report.md và cuộn xuống một chút tới phần Software Engineering — ngay tại đây — bạn sẽ thấy có nhắc đến INC, viết tắt của incident 2023 Q4 011, và cụm từ tìm kiếm này xuất hiện ba lần trong đoạn văn này. Một lần ở đây, hai lần ở kia, ba lần ở đây. Và nếu tiếp tục tìm xuyên suốt tài liệu, tôi sẽ thấy nó cũng được nhắc tới bên dưới trong mục 10, Cyber Security and Analysis. Nó xuất hiện trong tiêu đề và thêm một lần nữa ngay trong chính đoạn văn đó. Bây giờ tôi muốn thử tìm kiếm cụm từ này, incident 2023 Q4 011, để xem điều gì sẽ xảy ra. Nói cách khác, semantic search sẽ thực sự trả về những kết quả tìm kiếm nào? Quay lại notebook của tôi, tôi sẽ cập nhật truy vấn người dùng ngay đây thành "what happened with incident 2023". Sau đó tôi sẽ

> **EN [01:06]:** rerun all cells and we'll see what result we get. All right, so take a look at this. It's a little bit surprising result. We get section 10, which is good. That's definitely the result we would want to see first in the list, because section 10 is all about this incident. But then very surprisingly, the next result is section three, financial analysis. Well, if you open up section three, right here, you'll notice that nowhere inside of section three is that incident ever mentioned. So we are getting some output from our semantic search that is a little bit surprising here. What we really want to get back was section 10, and then section two.

**VI [01:06]:** chạy lại tất cả các cell và xem chúng ta nhận được kết quả gì. Được rồi, hãy nhìn vào đây. Đây là một kết quả hơi bất ngờ một chút. Chúng ta nhận được mục 10, điều này rất tốt. Đó chắc chắn là kết quả ta muốn thấy đầu tiên trong danh sách, vì mục 10 hoàn toàn nói về sự cố này. Nhưng điều rất đáng ngạc nhiên là kết quả tiếp theo lại là mục 3, Financial Analysis. Nếu bạn mở mục 3 ngay tại đây, bạn sẽ nhận thấy không hề có bất kỳ chỗ nào trong mục 3 nhắc đến sự cố đó cả. Vậy là đầu ra từ semantic search của chúng ta ở đây hơi bất ngờ. Thứ chúng ta thực sự muốn nhận lại là mục 10, rồi đến mục 2.

> **EN [01:45]:** But what we got was section 10, and then unfortunately, section three. And section three appears to be completely irrelevant when it comes to investigating this incident. So even though the semantic search technique we put together is really fantastic, and it's going to work well a lot of the time, there are these corner cases where it really just doesn't quite work as expected. So let's take a look at a technique we can use to improve our search results and hopefully get the results we want, which is section 10, and then section two. All right, so here's the general strategy we are going to use. Whenever a user asks a question, we're going to feed that question into our semantic search side of the equation, which is generating those embeddings and using the vector database. But then in parallel, at the same time, we're also going to implement a separate lexical search system. Now lexical search is more like classic text search, where we are going to break down the user's question into individual words, and then trying to find chunks of text that seem to include those words.

**VI [01:45]:** Nhưng thứ ta nhận được lại là mục 10, và đáng tiếc là tiếp theo lại là mục 3. Mà mục 3 có vẻ hoàn toàn không liên quan khi nói đến việc điều tra sự cố này. Vì vậy, dù kỹ thuật semantic search mà chúng ta xây dựng rất tuyệt vời và sẽ hoạt động tốt trong phần lớn thời gian, vẫn có những trường hợp ngoại lệ mà nó không thực sự hoạt động như mong đợi. Vậy hãy cùng xem một kỹ thuật chúng ta có thể dùng để cải thiện kết quả tìm kiếm và hy vọng thu được kết quả như ý, tức là mục 10 rồi đến mục 2. Được rồi, đây là chiến lược chung mà chúng ta sẽ sử dụng. Mỗi khi người dùng đặt một câu hỏi, ta sẽ đưa câu hỏi đó vào nhánh semantic search, tức là tạo các embedding và sử dụng vector database. Nhưng song song đó, cùng lúc, ta cũng sẽ triển khai một hệ thống lexical search riêng biệt. Lexical search giống với tìm kiếm văn bản truyền thống hơn, nơi chúng ta tách câu hỏi của người dùng thành các từ riêng lẻ, rồi cố gắng tìm những đoạn văn bản có chứa các từ đó.

> **EN [02:44]:** Once we go through the search process in both different systems, we 'll get two sets of results, and then we will merge the results together. And the hope here is that we'll get a little bit better balance of search results, where we get both the kind of semantic aspect and the plain text search aspect included in one result set. So hopefully we will eventually get a result that looks like this over here. Now to implement this lexical search, there are a tremendous number of methods for implementing text search. But a very common method that you're going to see used in rag pipelines, like the one we are building right now, is a technique referred to as BM 25. Now this is short for best match 25. In the rest of this video, I'm going to give you a high level overview of how this algorithm works. And we're going to take a look at a notebook that actually implements BM 25. So we'll be able to play around with it directly and see what kind of search results we get. So here's the general idea behind the BM 25 algorithm. Now again , I'm going to give you a high level overview, and I'm going to leave out a couple of smaller steps just to simplify things and make

**VI [02:44]:** Sau khi thực hiện quá trình tìm kiếm ở cả hai hệ thống khác nhau, chúng ta sẽ thu được hai tập kết quả, rồi hợp nhất chúng lại với nhau. Hy vọng ở đây là ta sẽ có được sự cân bằng tốt hơn trong kết quả tìm kiếm, khi cả khía cạnh ngữ nghĩa lẫn khía cạnh tìm kiếm văn bản thuần túy đều được gộp vào trong một tập kết quả. Nhờ vậy, cuối cùng ta hy vọng sẽ có được kết quả trông như thế này ở đây. Để triển khai lexical search, có rất nhiều phương pháp tìm kiếm văn bản khác nhau. Nhưng một phương pháp rất phổ biến mà bạn sẽ thấy được dùng trong các RAG pipeline, giống như pipeline chúng ta đang xây dựng lúc này, là một kỹ thuật gọi là BM25. Đây là viết tắt của Best Match 25. Trong phần còn lại của video này, tôi sẽ giới thiệu tổng quan ở mức cao về cách thuật toán này hoạt động. Và chúng ta cũng sẽ xem qua một notebook thực sự triển khai BM25, để bạn có thể trực tiếp thử nghiệm và xem chúng ta nhận được kiểu kết quả tìm kiếm nào. Đây là ý tưởng chung đằng sau thuật toán BM25. Một lần nữa, tôi sẽ trình bày tổng quan ở mức cao và lược bớt một vài bước nhỏ để đơn giản hóa mọi thứ, giúp

> **EN [03:47]:** it easier to understand. Everything is going to begin with us receiving a user's query. And let's imagine this case, they put in a search string like this right here, just a so the word a, and then incident 2023 key for 011. In step one, we're going to token ize the user's query. And that means we're going to break it up into separate chunks. There are different ways in which we can tokenize a user's query. But right now we're going to use a very simple method, which is to just remove punctuation and break up the term all terms based upon spaces. So in this case, I would end up with separate search query terms of a and an incident 2023. Next, we're going to see how often each of these different search terms occurs across all of our different documents, or in our case, really text chunks. So let's imagine that we only have two text chunks in this scenario. So we're going to see how often the word a and the word incident blah, blah, blah, occurs across each of these chunks. And it looks like this first chunk right here has a right there, a right there. And then the second one has a a. So in total, I would count all those up,

**VI [03:47]:** dễ hiểu hơn. Mọi thứ bắt đầu khi chúng ta nhận được truy vấn của người dùng. Hãy tưởng tượng trong trường hợp này, họ nhập vào một chuỗi tìm kiếm như ngay đây: từ "a", rồi đến "incident 2023 Q4 011". Ở bước một, ta sẽ tokenize truy vấn của người dùng, nghĩa là tách nó thành các phần riêng lẻ. Có nhiều cách khác nhau để tokenize truy vấn của người dùng. Nhưng hiện tại ta sẽ dùng một cách rất đơn giản: chỉ cần loại bỏ dấu câu và tách tất cả các từ dựa trên khoảng trắng. Trong trường hợp này, tôi sẽ thu được các từ khóa tìm kiếm riêng lẻ là "a" và "incident 2023". Tiếp theo, chúng ta sẽ xem từng từ khóa tìm kiếm khác nhau này xuất hiện bao nhiêu lần trên toàn bộ các tài liệu, hay trong trường hợp của chúng ta là các đoạn văn bản. Hãy tưởng tượng chúng ta chỉ có hai đoạn văn bản trong tình huống này. Ta sẽ xem từ "a" và từ "incident..." xuất hiện bao nhiêu lần trong mỗi đoạn. Có vẻ đoạn đầu tiên ngay đây có một từ "a" ở đây, một từ "a" ở đây. Và đoạn thứ hai có hai từ "a". Vậy tổng cộng, tôi sẽ đếm tất cả chúng lại,

> **EN [04:51]:** and I would have five a's. And then I would see how often I have incident 2023. It looks like there's only one right here. So I'd end up with a frequency of one. Next up, we're going to assign a relative importance to each term based upon its usage frequency. So in the case of the word a, it was used five times. And because it was used rather often, we're going to say this term is not super important because it is used all the place across all of our different documents, or an again, our case are text chunks. But incident 2023, that was used very infrequently, which means it is probably going to be of greater search importance. Then finally, in the last step, we're going to find the text chunk that uses the higher weighted terms more often. So in this case, the first text chunk right here, it only has two a's, whereas the second one has three a's. But a's are not super important because they're used rather frequently across all of our different chunks. However, text chunk one uses incident 2023 one time, and that is a highly weighted term. It's a really important term. So

**VI [04:51]:** và mình sẽ có năm từ "a". Sau đó, mình sẽ kiểm tra tần suất xuất hiện của "incident 2023". Có vẻ ở đây chỉ có đúng một lần, nên tần suất thu được là một. Tiếp theo, chúng ta sẽ gán mức độ quan trọng tương đối cho từng thuật ngữ dựa trên tần suất sử dụng của nó. Với từ "a", từ này được dùng năm lần. Và vì được dùng khá thường xuyên, chúng ta sẽ coi thuật ngữ này không quá quan trọng bởi vì nó xuất hiện ở khắp mọi nơi trong tất cả các tài liệu — hay trong trường hợp của chúng ta là các text chunk (đoạn văn bản). Ngược lại, "incident 2023" xuất hiện rất ít, điều đó có nghĩa là nhiều khả năng nó sẽ có tầm quan trọng cao hơn trong tìm kiếm. Cuối cùng, ở bước cuối, chúng ta sẽ tìm text chunk sử dụng các thuật ngữ có trọng số cao hơn với tần suất nhiều hơn. Trong trường hợp này, text chunk đầu tiên ở đây chỉ có hai từ "a", trong khi đoạn thứ hai có ba từ "a". Nhưng các từ "a" không quá quan trọng vì chúng xuất hiện khá thường xuyên trên tất cả các chunk khác nhau. Tuy nhiên, text chunk thứ nhất có dùng "incident 2023" một lần, và đó là một thuật ngữ có trọng số cao — một thuật ngữ thực sự quan trọng. Vì vậy,

> **EN [05:55]:** in this case, we would say, this is probably our best text chunk. And we would want to return this as a prime search result. Now again, to see all this in action, let's take a look at a quick J upyter notebook. So back inside of my editor, I'm going to find a new notebook. This one is called 004 underscore BM25. Again, at the top, I've got some code relating to chunking by section. I then got a basic implementation of BM25 in the form of this class called BM25 index. So I'm going to collapse that cell, make sure I run it. I'm going to read the contents of our report file. And then we're going to go through three separate steps here. We're going to first chunk the text by section. We're going to create a BM25 index store, and we're going to add each text chunk to it. And then we're going to attempt to search the store . And once again, our hope here is that we're going to maybe get some search results that look a little bit closer to this, maybe not exactly these results. But I definitely want to see the sections that use incident 2023 before I ever see some results that don't include that search term at

**VI [05:55]:** trong trường hợp này, chúng ta có thể kết luận rằng đây nhiều khả năng là text chunk tốt nhất, và chúng ta sẽ muốn trả về đoạn này như một kết quả tìm kiếm hàng đầu. Một lần nữa, để thấy toàn bộ quá trình này hoạt động ra sao, hãy cùng xem nhanh qua một Jupyter notebook. Quay lại trình soạn thảo, mình sẽ mở một notebook mới có tên là `004_BM25`. Tương tự như trước, ở phía trên mình đã có sẵn một số đoạn mã liên quan đến việc chia chunk theo mục (section). Tiếp đó, mình có một phần triển khai cơ bản của BM25 dưới dạng class tên là `BM25 index`. Mình sẽ thu gọn cell đó lại và đảm bảo đã chạy nó. Tiếp theo, mình sẽ đọc nội dung của file báo cáo, rồi chúng ta sẽ đi qua ba bước riêng biệt tại đây. Đầu tiên, chúng ta sẽ chia văn bản thành các chunk theo mục. Sau đó, tạo một `BM25 index store` và thêm từng text chunk vào đó. Cuối cùng, chúng ta sẽ thử tìm kiếm trên store này. Một lần nữa, kỳ vọng ở đây là chúng ta sẽ nhận được những kết quả tìm kiếm gần giống với thế này hơn — có thể không giống hệt hoàn toàn, nhưng chắc chắn mình muốn thấy các mục có sử dụng "incident 2023" trước khi thấy bất kỳ kết quả nào không hề chứa từ khóa tìm kiếm đó một

> **EN [07:00]:** all. So let's see how we do. Okay, let's take care of step one here. We need to chunk the text by section. So we've gone over this a couple times now, we'll say chunks is chunk by section with text. Next up, I'm going to create a store. And I'm going to loop over all my chunks and add them in as documents to the store. So I'll say for chunk in chunks, store, add document. And I'll pass in the dictionary with a content of chunk. I'm going to run that. And now finally, I'm going to search over the store. I'll say store search. And I'll use that same term that I used in the previous notebook that did not give us the very good results. So I'll ask what happened with incident 2023 Q 4011. And I'm going to ask for the first three search results.

**VI [07:00]:** chút nào. Hãy cùng xem kết quả thế nào nhé. Được rồi, hãy xử lý bước đầu tiên ở đây. Chúng ta cần chia văn bản thành các chunk theo mục. Vì đã làm việc này vài lần trước đó rồi, nên mình sẽ gán `chunks` bằng `chunk by section` với `text`. Tiếp theo, mình sẽ tạo một `store`, rồi lặp qua tất cả các chunk của mình và thêm chúng vào store dưới dạng các tài liệu. Cụ thể là `for chunk in chunks`, gọi `store` với `add document`, truyền vào dictionary chứa `content` là `chunk`. Mình sẽ chạy đoạn này. Và cuối cùng, mình sẽ tìm kiếm trên store đó bằng `store search`, sử dụng chính cụm từ đã dùng ở notebook trước — nơi mà kết quả trả về chưa được tốt lắm. Mình sẽ truy vấn `"what happened with incident 2023 Q 4011"` và yêu cầu lấy ba kết quả tìm kiếm đầu tiên.

> **EN [07:56]:** And then I'm going to print up the results very nicely just so we can interpret them really well. We'll say for doc distance in results, and I'll print out the distance, a new line, doc with content. And again, I'm only going to print out the first 200 lines. And then how about a new line, a couple of separators and another new line. I'm going to run this and we'll see what we get. All right, so that's a much better search result than what we had before. Now I'm going to see software engineering first, and then cybersecurity after that, and then methodology down here. So now I am actually prioritizing the sections that use the most important search term inside my query, which was the incident 2023. And you'll notice that I don't really have quite as much importance around the other terms like what happened with those aren't quite as

**VI [07:56]:** Sau đó, mình sẽ in các kết quả ra thật gọn gàng để dễ quan sát và đánh giá. Mình sẽ viết `for doc distance in results`, rồi in ra `distance`, một dòng mới, và `doc` với `content`. Một lần nữa, mình sẽ chỉ in ra 200 dòng đầu tiên, kèm theo một dòng mới, vài ký tự phân cách rồi thêm một dòng mới nữa. Mình sẽ chạy đoạn mã này và xem kết quả thu được. Rồi, kết quả tìm kiếm này tốt hơn rất nhiều so với trước đây. Bây giờ mình thấy phần `software engineering` (kỹ thuật phần mềm) lên đầu tiên, tiếp theo là `cybersecurity` (an ninh mạng), rồi đến `methodology` (phương pháp luận) ở bên dưới. Như vậy, giờ đây mình thực sự đang ưu tiên các mục sử dụng thuật ngữ tìm kiếm quan trọng nhất trong truy vấn, đó là "incident 2023". Và bạn sẽ nhận thấy rằng mình không còn đặt quá nhiều trọng số vào các từ khác như "what happened with" — những từ đó không quá
