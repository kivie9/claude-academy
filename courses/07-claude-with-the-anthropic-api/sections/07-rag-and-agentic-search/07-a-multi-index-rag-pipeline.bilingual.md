# 7.7 — A Multi-Index RAG pipeline
**Tiêu đề (VI):** RAG pipeline đa chỉ mục
- **Khóa học:** Building with the Claude API · **Chương 7:** RAG and Agentic Search
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-the-anthropic-api/287766
- **Bản tiếng Anh nguyên gốc:** [`07-a-multi-index-rag-pipeline.en.md`](./07-a-multi-index-rag-pipeline.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> We've built separate implementations for semantic search (using vector embeddings) and lexical search (using BM25). Now it's time to combine them into a unified search pipeline that leverages the strengths of both approaches.

**VI:** Chúng ta đã xây dựng riêng hai phần triển khai cho tìm kiếm ngữ nghĩa (semantic search, sử dụng vector embedding) và tìm kiếm từ vựng (lexical search, sử dụng BM25). Bây giờ là lúc kết hợp chúng thành một search pipeline thống nhất để tận dụng điểm mạnh của cả hai phương pháp.

## The Multi-Index Architecture
## Kiến trúc đa chỉ mục

> **EN:**
> Both our VectorIndex and BM25Index classes share nearly identical APIs - they both have `add_document()` and `search()` methods. This consistency makes it straightforward to wrap them together in a new class called Retriever.

**VI:** Cả hai lớp VectorIndex và BM25Index của chúng ta đều có API gần như giống hệt nhau - cả hai đều có phương thức `add_document()` và `search()`. Sự nhất quán này giúp việc gói gọn chúng lại trong một lớp mới gọi là Retriever trở nên rất đơn giản.

> **EN:**
> The Retriever acts as a coordinator that forwards user queries to both indexes, collects their results, and merges them using a technique called reciprocal rank fusion.

**VI:** Retriever đóng vai trò như một bộ điều phối, chuyển tiếp câu truy vấn của người dùng đến cả hai chỉ mục (index), thu thập kết quả trả về và hợp nhất chúng bằng một kỹ thuật gọi là reciprocal rank fusion (hợp nhất thứ hạng nghịch đảo).

## Understanding Reciprocal Rank Fusion
## Hiểu về Reciprocal Rank Fusion

> **EN:**
> Merging results from different search methods isn't as simple as just concatenating lists. Each method uses different scoring systems, so we need a way to normalize and combine their rankings fairly.

**VI:** Việc hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau không đơn giản chỉ là nối các danh sách lại với nhau. Mỗi phương pháp sử dụng một hệ thống chấm điểm riêng, vì vậy chúng ta cần một cách để chuẩn hóa và kết hợp thứ hạng của chúng một cách công bằng.

> **EN:**
> Here's how reciprocal rank fusion works with an example. Let's say we search for information about "INC-2023-Q4-011" and get these results:

**VI:** Hãy xem cách reciprocal rank fusion hoạt động qua một ví dụ. Giả sử bạn tìm kiếm thông tin về "INC-2023-Q4-011" và nhận được các kết quả sau:

> **EN:**
> - VectorIndex returns: Section 2 (rank 1), Section 7 (rank 2), Section 6 (rank 3)

**VI:** - VectorIndex trả về: Section 2 (hạng 1), Section 7 (hạng 2), Section 6 (hạng 3)

> **EN:**
> - BM25Index returns: Section 6 (rank 1), Section 2 (rank 2), Section 7 (rank 3)

**VI:** - BM25Index trả về: Section 6 (hạng 1), Section 2 (hạng 2), Section 7 (hạng 3)

> **EN:**
> We combine these into a single table showing each text chunk's rank from both indexes, then apply the RRF formula:

**VI:** Chúng ta gộp các kết quả này vào một bảng duy nhất hiển thị thứ hạng của từng đoạn văn bản (text chunk) từ cả hai chỉ mục, sau đó áp dụng công thức RRF:

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

> **EN:**
> Where k is a constant (often 60, but we'll use 1 for clearer results) and rank_i(d) is the rank of document d in the i-th ranking.

**VI:** Trong đó k là một hằng số (thường là 60, nhưng ở đây ta dùng 1 để kết quả dễ quan sát hơn) và rank_i(d) là thứ hạng của tài liệu d trong bảng xếp hạng thứ i.

> **EN:**
> For our example:

**VI:** Với ví dụ của chúng ta:

> **EN:**
> - Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833

**VI:** - Section 2: 1.0/(1+1) + 1.0/(1+2) = 0.833

> **EN:**
> - Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583

**VI:** - Section 7: 1.0/(1+2) + 1.0/(1+3) = 0.583

> **EN:**
> - Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75

**VI:** - Section 6: 1.0/(1+3) + 1.0/(1+1) = 0.75

> **EN:**
> The final ranking becomes: Section 2 (0.833), Section 6 (0.75), Section 7 (0.583). This makes intuitive sense - Section 2 performed well in both indexes, so it rises to the top.

**VI:** Thứ hạng cuối cùng trở thành: Section 2 (0.833), Section 6 (0.75), Section 7 (0.583). Kết quả này hoàn toàn hợp lý về mặt trực giác — Section 2 đạt thứ hạng cao ở cả hai chỉ mục, nên nó vươn lên vị trí đầu tiên.

## Implementation Details
## Chi tiết triển khai

> **EN:**
> The Retriever class wraps multiple search indexes and provides a unified interface:

**VI:** Lớp Retriever gói nhiều chỉ mục tìm kiếm lại và cung cấp một giao diện thống nhất:

```
class Retriever:
def __init__(self, *indexes: SearchIndex):
if len(indexes) == 0:
raise ValueError("At least one index must be provided")
self._indexes = list(indexes)

def add_document(self, document: Dict[str, Any]):
for index in self._indexes:
index.add_document(document)

def search(self, query_text: str, k: int = 1, k_rrf: int = 60):
# Get results from all indexes
all_results = []
for idx, results in enumerate(all_results):
for rank, (doc, _) in enumerate(results):
# Track document ranks across indexes
# Apply RRF scoring formula
# Return merged and sorted results
```

> **EN:**
> The key insight is that by maintaining consistent APIs across different search implementations, we can easily combine them without tight coupling.

**VI:** Điểm mấu chốt ở đây là bằng cách duy trì API nhất quán giữa các phương pháp tìm kiếm khác nhau, chúng ta có thể dễ dàng kết hợp chúng mà không tạo ra sự phụ thuộc chặt chẽ (tight coupling).

## Testing the Hybrid Approach
## Kiểm thử phương pháp Hybrid

> **EN:**
> Remember our earlier problem where searching for "what happened with INC-2023-Q4-011?" returned unexpected results from the vector-only approach? The cybersecurity incident (Section 10) came first, but financial analysis (Section 3) came second instead of the more relevant software engineering section.

**VI:** Bạn còn nhớ vấn đề trước đó khi tìm kiếm "what happened with INC-2023-Q4-011?" bằng phương pháp chỉ dùng vector đã trả về kết quả không như mong đợi chứ? Sự cố an ninh mạng (Section 10) đứng đầu, nhưng phần phân tích tài chính (Section 3) lại đứng thứ hai thay vì phần kỹ thuật phần mềm vốn liên quan hơn nhiều.

> **EN:**
> With our hybrid retriever, we now get much better results:

**VI:** Với hybrid retriever của chúng ta, giờ đây kết quả thu được tốt hơn hẳn:

> **EN:**
> - Section 10: Cybersecurity Analysis - Incident Response Report (most relevant)

**VI:** - Section 10: Phân tích An ninh mạng - Báo cáo Ứng phó Sự cố (liên quan nhất)

> **EN:**
> - Section 2: Software Engineering - Project Phoenix Stability Enhancements (second most relevant)

**VI:** - Section 2: Kỹ thuật Phần mềm - Cải thiện Độ ổn định Project Phoenix (liên quan thứ hai)

> **EN:**
> - Section 5: Legal Developments (third)

**VI:** - Section 5: Diễn biến Pháp lý (thứ ba)

> **EN:**
> This demonstrates how combining semantic and lexical search can overcome the limitations of either approach used alone.

**VI:** Điều này chứng minh rằng việc kết hợp tìm kiếm ngữ nghĩa và tìm kiếm từ vựng có thể khắc phục được hạn chế của từng phương pháp khi đứng riêng lẻ.

## Extensibility
## Khả năng mở rộng

> **EN:**
> The beauty of this architecture is its extensibility. Since all indexes implement the same SearchIndex protocol with `add_document()` and `search()` methods, you can easily add new search methodologies:

**VI:** Điểm hay của kiến trúc này là khả năng mở rộng. Vì tất cả các chỉ mục đều triển khai cùng một giao thức SearchIndex với phương thức `add_document()` và `search()`, bạn có thể dễ dàng bổ sung thêm các phương pháp tìm kiếm mới:

> **EN:**
> Want to add a keyword-based index? A graph-based search? A specialized domain index? Just implement the same interface and the Retriever will automatically incorporate it into the fusion process.

**VI:** Bạn muốn thêm một chỉ mục dựa trên từ khóa? Một cơ chế tìm kiếm dựa trên đồ thị? Hay một chỉ mục chuyên biệt cho một lĩnh vực riêng? Chỉ cần triển khai đúng giao diện đó, Retriever sẽ tự động đưa nó vào quá trình hợp nhất.

> **EN:**
> This modular approach keeps each search implementation focused and testable while providing a clean way to combine their strengths in the final system.

**VI:** Cách tiếp cận dạng mô-đun này giúp mỗi phần triển khai tìm kiếm luôn tập trung và dễ kiểm thử, đồng thời mang lại một cách thức gọn gàng để kết hợp thế mạnh của chúng trong hệ thống hoàn chỉnh.

#### Downloads
#### Tải xuống

> **EN:**
> - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287766) *(tải từ trang bài học)*

**VI:** - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-with-the-anthropic-api/287766) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We now have an implementation for semantics search and an implementation for lexical search. So now we need to wire these things up together. Let me show you how we're going to do that. The first thing to notice is that the implementation for both these searching functionalities have the almost exact same public API. So we have a vector index class on the left hand side that has methods like add document and search, and we have almost identical methods inside of our BM25 index as well. So to connect these two things together into a single search pipeline, we're going to wrap them up inside of a new class that we will call retriever. This retriever is going to receive a user's question and then forward it on to the search methods of vector index and BM25 index. The retriever will then receive the results from both them and figure out some way of actually merging the results together. Now it turns out that the merge operation is actually a little bit tricky. So I want to go into all bit of detail on how you can merge results that are coming out of these different search methodologies. To combine the results together, we're going to use a technique known as reciprocal rank fusion. The easiest way to understand this technique

**VI [00:00]:** Hiện tại chúng ta đã có phần triển khai cho tìm kiếm ngữ nghĩa và phần triển khai cho tìm kiếm từ vựng. Giờ là lúc kết nối chúng lại với nhau. Hãy để tôi chỉ cho bạn cách thực hiện điều đó. Điều đầu tiên cần chú ý là phần triển khai của cả hai chức năng tìm kiếm này có public API gần như giống hệt nhau. Ở bên trái, chúng ta có lớp vector index với các phương thức như add document và search, và trong BM25 index cũng có các phương thức gần như tương tự. Vì vậy, để nối hai thành phần này thành một search pipeline duy nhất, chúng ta sẽ bọc chúng bên trong một lớp mới gọi là retriever. Lớp retriever này sẽ nhận câu hỏi của người dùng rồi chuyển tiếp đến phương thức search của vector index và BM25 index. Sau đó, retriever sẽ nhận kết quả từ cả hai và tìm cách hợp nhất các kết quả đó lại. Thực tế thì thao tác hợp nhất này hơi phức tạp một chút. Vì thế, tôi muốn đi sâu vào chi tiết cách bạn có thể hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau này. Để kết hợp các kết quả lại với nhau, chúng ta sẽ dùng một kỹ thuật gọi là reciprocal rank fusion. Cách dễ nhất để hiểu kỹ thuật này

> **EN [01:05]:** is to go through an example. So let's do that right now. Let's imagine that we run a search on the vector index and we get outputs of section 27 and then 6. And then we do the same exact search on BM25 and we get 6, 2, and 7. So now we need to take these two list of results and combine them together in some way. To do so, I'm going to take all the search results and put them together on a single table, like so. So now I've got text chunk 27 and 6 and I've recorded the rank from the vector index output and the rank from the BM25 index output. And to be clear, when I'm talking about rank, I just mean kind of search output position. So rank 1, 2, 3, rank 1, 2, 3, I'm just kind of putting those same exact numbers on this chart down here. Once I have all those ranks in place, I'm then going to apply a formula.

**VI [01:05]:** là đi qua một ví dụ cụ thể. Hãy cùng làm ngay bây giờ. Giả sử chúng ta chạy một lượt tìm kiếm trên vector index và nhận được kết quả là section 2, 7 rồi đến 6. Sau đó, chúng ta thực hiện đúng lượt tìm kiếm đó trên BM25 và nhận được 6, 2 và 7. Giờ chúng ta cần lấy hai danh sách kết quả này và kết hợp chúng lại theo một cách nào đó. Để làm vậy, tôi sẽ đưa toàn bộ các kết quả tìm kiếm vào chung một bảng như thế này. Lúc này tôi có các đoạn văn bản 2, 7 và 6, và tôi đã ghi lại thứ hạng từ kết quả của vector index cũng như thứ hạng từ kết quả của BM25 index. Nói rõ hơn, khi tôi nhắc đến thứ hạng (rank), ý tôi chỉ là vị trí xuất hiện trong kết quả tìm kiếm. Vậy hạng 1, 2, 3 và hạng 1, 2, 3 — tôi chỉ đơn giản đưa chính xác những con số đó vào bảng bên dưới đây. Khi đã có đầy đủ các thứ hạng đó, tôi sẽ áp dụng một công thức.

> **EN [01:53]:** Here's the exact formula right here, and I know it looks really terrible, but don't worry, it's not as complicated as it looks. Here's how it works. For every rank column we have, so like that column right there and that column right there, we're going to write out a separate term. So here's the term for the first column, here's the term for the second column. In the first term, we're going to write out 1 over 1 plus whatever number is right there. So we end up with 1 over 1 plus 1. And then the second term will be 1 over 1 plus whatever number is right there. So 1 over 1 plus 2. Once we have calculated the score for each text chunk, we're then going to sort the table based upon score from greatest to least. So we're going to end up with something like this.

**VI [01:53]:** Đây chính là công thức cụ thể, và tôi biết thoạt nhìn nó trông hơi đáng sợ, nhưng đừng lo, nó không phức tạp như vẻ ngoài đâu. Cách hoạt động của nó như sau. Với mỗi cột thứ hạng mà chúng ta có — chẳng hạn như cột này ở đây và cột kia ở đó — chúng ta sẽ viết ra một số hạng riêng. Đây là số hạng cho cột thứ nhất, còn đây là số hạng cho cột thứ hai. Ở số hạng đầu tiên, chúng ta sẽ viết là 1 chia cho 1 cộng với con số ngay tại vị trí đó. Vậy ta được 1 chia cho 1 cộng 1. Rồi số hạng thứ hai sẽ là 1 chia cho 1 cộng với con số ngay tại vị trí đó, tức là 1 chia cho 1 cộng 2. Sau khi tính xong điểm cho từng đoạn văn bản, chúng ta sẽ sắp xếp bảng theo thứ tự điểm từ lớn nhất đến nhỏ nhất. Kết quả cuối cùng sẽ trông như thế này.

> **EN [02:35]:** So we'd end up with text chunk for section 2 as being the most relevant search result. Section 6 would be the second most and section 7 would be the least relevant. And this kind of makes sense. We can kind of visually confirm that these outputs make sense if you just look at the individual rank outputs from each search methodology. So section 2 was rank 1 and 2. That means, hey, in general, it's trending up towards the top. Section 6 is 1 and 3. That's kind of like in the middle. It has a good score in a bad score. And then section 7 is 2 and 3. And so it trends down towards the bottom. So with a visual inspection, the results, I think, do make a decent amount of sense. All right. So now that we understand how we're going to combine the results together, let's go back over to our Jupyter notebook. And we're going to take a look at a sample implementation of a retriever class and a sample implementation of merging the results. Okay, so back over here, I move on to the next notebook, which is 005 hybrid. Once again, there's a lot of setup up here. So I've got the vector database implementation, the VM25 implementation,

**VI [02:35]:** Như vậy chúng ta sẽ có đoạn văn bản của section 2 là kết quả tìm kiếm liên quan nhất. Section 6 đứng thứ hai và section 7 ít liên quan nhất. Điều này khá hợp lý. Chúng ta có thể kiểm chứng bằng mắt thường xem các kết quả này có hợp lý không chỉ bằng cách nhìn vào thứ hạng riêng lẻ từ từng phương pháp tìm kiếm. Chẳng hạn, section 2 đạt hạng 1 và 2. Điều đó có nghĩa là nhìn chung nó có xu hướng nằm ở nhóm đầu. Section 6 là 1 và 3, tức là nằm đâu đó ở khoảng giữa — có một điểm tốt và một điểm chưa tốt. Còn section 7 là 2 và 3, nên nó có xu hướng tụt xuống phía cuối. Vì vậy, khi quan sát trực tiếp, tôi thấy các kết quả này hoàn toàn có lý. Được rồi. Bây giờ khi đã hiểu cách kết hợp các kết quả lại với nhau, hãy quay trở lại Jupyter notebook của chúng ta. Chúng ta sẽ xem qua một bản triển khai mẫu cho lớp retriever và một bản triển khai mẫu cho việc hợp nhất kết quả. Được rồi, quay lại đây, tôi sẽ chuyển sang notebook tiếp theo là 005 hybrid. Một lần nữa, ở phía trên có khá nhiều phần thiết lập sẵn. Tôi đã có phần triển khai vector database, phần triển khai BM25,

> **EN [03:40]:** and now I've added in a implementation for the retriever class as well. The retriever has method of add document. And if you call add document, it's just going to take whatever document you pass in and pass it off to each of the different indexes that are contained inside the retriever. So in our case, our indexes are the vector index and the BM25 index. Then the retriever also has a search function. If you pass in some query text to it, that query text will be passed off to each of the different indexes that are contained inside the retriever. We then take all the results that come back and combine them together. So here is the merge logic that implements that reciprocal rank fusion. All right, so time to do a little test here. Now, I want you to recall what led us down this entire path was back on our vector database implementation.

**VI [03:40]:** và giờ tôi đã bổ sung thêm phần triển khai cho lớp retriever nữa. Lớp retriever có phương thức add document. Khi bạn gọi add document, nó sẽ lấy bất kỳ tài liệu nào bạn truyền vào rồi chuyển tiếp cho từng chỉ mục khác nhau nằm bên trong retriever. Trong trường hợp của chúng ta, các chỉ mục đó là vector index và BM25 index. Tiếp theo, retriever cũng có hàm search. Nếu bạn truyền một đoạn văn bản truy vấn vào đó, đoạn truy vấn này sẽ được chuyển đến từng chỉ mục nằm bên trong retriever. Sau đó, chúng ta thu thập tất cả kết quả trả về và kết hợp chúng lại với nhau. Đây chính là phần logic hợp nhất thực hiện reciprocal rank fusion. Được rồi, giờ đến lúc chạy thử một chút. Hãy nhớ lại điều đã dẫn chúng ta đi đến toàn bộ giải pháp này ngay từ phần triển khai vector database ban đầu.

> **EN [04:29]:** So this notebook over here, we found that if we search for something like what happened with incident 2023, we got back some unexpected results where we had section 10, which was good as the first result. And then section three was the second result. And that was really unexpected. We want that second result to be software engineering. So when we now run this hybrid approach that combines together multiple different indexes, my hope is that we're going to get first section 10 and then whatever section the software engineering one is. I think it's section two. So let's test this out inside of our new notebook. I'm going to go down to the bottom. And I'll do a results is retriever, search what happened with incident 2023 Q4011.

**VI [04:29]:** Ở notebook này, chúng ta thấy rằng nếu tìm kiếm một câu như chuyện gì đã xảy ra với sự cố 2023, kết quả trả về hơi bất ngờ: mục 10 đứng đầu — điều này rất ổn — nhưng kết quả thứ hai lại là mục 3. Điều đó thực sự không như mong đợi. Chúng ta muốn kết quả thứ hai phải là phần kỹ thuật phần mềm. Vì vậy, khi chạy phương pháp kết hợp nhiều index khác nhau này, hy vọng là kết quả đầu tiên sẽ là mục 10, rồi tiếp theo là mục nói về kỹ thuật phần mềm — tôi nhớ hình như là mục 2. Hãy cùng kiểm tra trong notebook mới này nhé. Tôi sẽ cuộn xuống cuối và gọi hàm search trên retriever với truy vấn what happened with incident 2023 Q4011 để lưu vào biến results.

> **EN [05:15]:** And I'm going to get the first three search results. And then once again, I'm going to print them all out like so. And I'll do the score, a new line, the content of the document, but just the first 200 lines. and then just a little separator between each chunk. So I'm going to run this. And now we get, hey, some much better search results than what we had before. So I've got section 10, and then section 2, exactly what we wanted. And then section 5, but that one's not super relevant here. So we now have a much better output by combining together these two different search techniques And the nice thing about this is we were able to author each of these indexes kind of in isolation. They're their own separate classes. And because we made each implementation have the same exact API with that search function and the add document function, we were able to easily wrap them up into this larger retriever class. So if you wanted to, we could absolutely add in some additional search index here that maybe implements some other completely

**VI [05:15]:** Tôi sẽ lấy ba kết quả tìm kiếm đầu tiên. Sau đó, một lần nữa, tôi sẽ in tất cả ra như thế này: điểm số (score), xuống dòng, nội dung của tài liệu nhưng chỉ lấy 200 dòng đầu tiên, rồi thêm một dấu phân cách nhỏ giữa các chunk. Giờ tôi sẽ chạy đoạn này. Và kết quả thu được tốt hơn hẳn so với trước đó! Chúng ta có mục 10, tiếp theo là mục 2 — đúng thứ chúng ta cần — và sau đó là mục 5, dù mục này không quá liên quan ở đây. Như vậy, kết quả đầu ra đã cải thiện rõ rệt nhờ kết hợp hai kỹ thuật tìm kiếm khác nhau này. Điểm hay ở đây là chúng ta có thể xây dựng từng index một cách độc lập. Mỗi index là một class riêng biệt. Và vì chúng ta thiết kế mọi phần triển khai đều dùng chung một API giống hệt nhau với hàm search và hàm add document, nên việc bọc chúng vào trong class retriever lớn hơn trở nên rất dễ dàng. Vì thế, nếu muốn, chúng ta hoàn toàn có thể bổ sung thêm một search index khác triển khai một cơ chế hoàn toàn

> **EN [06:20]:** different searching functionality. And as long as it has that search function and the add document function, We can very easily add it, have it generate some results, and then merge the results along with the results coming from the other search methodologies as well. Okay, so let's say this is a good success, but we're not quite done yet. There's still some other techniques that we're going to go over to improve the accuracy of our rag pipeline.

**VI [06:20]:** khác cho chức năng tìm kiếm. Miễn là index đó có hàm search và hàm add document, chúng ta có thể dễ dàng thêm nó vào, cho nó tạo ra kết quả rồi gộp chung với kết quả từ các phương pháp tìm kiếm khác. Được rồi, có thể coi đây là một thành công bước đầu, nhưng chúng ta vẫn chưa xong hẳn đâu. Vẫn còn một số kỹ thuật khác mà chúng ta sẽ tìm hiểu tiếp để nâng cao độ chính xác cho RAG pipeline của mình.
