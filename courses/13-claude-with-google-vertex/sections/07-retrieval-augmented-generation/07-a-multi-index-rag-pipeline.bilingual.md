# 7.7 — A Multi-index RAG pipeline
**Tiêu đề (VI):** RAG pipeline đa chỉ mục
- **Khóa học:** Claude on Google Cloud · **Chương 7:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-with-google-vertex/289193
- **Bản tiếng Anh nguyên gốc:** [`07-a-multi-index-rag-pipeline.en.md`](./07-a-multi-index-rag-pipeline.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you have both semantic search (vector embeddings) and lexical search (BM25) working independently, the next step is combining them into a unified search pipeline. This hybrid approach leverages the strengths of both methods to deliver more accurate results.

**VI:** Khi bạn đã có cả tìm kiếm ngữ nghĩa (vector embeddings) và tìm kiếm từ vựng (BM25) hoạt động độc lập, bước tiếp theo là kết hợp chúng thành một pipeline tìm kiếm thống nhất. Cách tiếp cận lai (hybrid) này tận dụng thế mạnh của cả hai phương pháp để trả về kết quả chính xác hơn.

## Creating a Unified Interface
## Tạo một giao diện thống nhất

> **EN:**
> Both search implementations share nearly identical APIs - they both have `add_document()` and `search()` methods that work the same way. This consistency makes it straightforward to wrap them in a single `Retriever` class.

**VI:** Cả hai cách triển khai tìm kiếm đều dùng chung các API gần như giống hệt nhau - cả hai đều có phương thức `add_document()` và `search()` hoạt động theo cùng một cách. Sự nhất quán này giúp bạn dễ dàng gói chúng vào một class `Retriever` duy nhất.

> **EN:**
> The Retriever acts as a coordinator that forwards user queries to both indexes, collects their results, and merges them into a single ranked list.

**VI:** Retriever đóng vai trò là bộ điều phối chuyển tiếp các truy vấn của người dùng tới cả hai chỉ mục, thu thập kết quả và hợp nhất chúng thành một danh sách được xếp hạng duy nhất.

## Reciprocal Rank Fusion
## Reciprocal Rank Fusion

> **EN:**
> The challenge is merging results from different search methods that use different scoring systems. Vector search returns cosine similarity scores, while BM25 returns relevance scores - you can't simply combine these numbers directly.

**VI:** Thách thức nằm ở việc hợp nhất kết quả từ các phương pháp tìm kiếm khác nhau vốn sử dụng các hệ thống tính điểm khác nhau. Tìm kiếm vector trả về điểm tương đồng cosine (cosine similarity), trong khi BM25 trả về điểm mức độ liên quan - bạn không thể đơn giản cộng gộp trực tiếp các con số này.

> **EN:**
> Instead, we use a technique called Reciprocal Rank Fusion (RRF). This method focuses on the rank position of results rather than their raw scores.

**VI:** Thay vào đó, chúng ta sử dụng một kỹ thuật gọi là Reciprocal Rank Fusion (RRF). Phương pháp này tập trung vào vị trí xếp hạng của các kết quả thay vì điểm số thô của chúng.

> **EN:**
> Here's how it works with an example. Say your vector search returns sections 2, 7, and 6 in that order, while BM25 returns sections 6, 2, and 7. To merge these:

**VI:** Dưới đây là ví dụ minh họa cách hoạt động của kỹ thuật này. Giả sử tìm kiếm vector của bạn trả về các mục 2, 7 và 6 theo đúng thứ tự đó, trong khi BM25 trả về các mục 6, 2 và 7. Để hợp nhất các kết quả này:

> **EN:**
> First, create a table showing each text chunk and its rank from both search methods:

**VI:** Đầu tiên, hãy tạo một bảng thể hiện từng đoạn văn bản (chunk) và thứ hạng của nó từ cả hai phương pháp tìm kiếm:

> **EN:**
> - Section 2: Rank 1 from vector, rank 2 from BM25

**VI:** - Mục 2: Hạng 1 từ vector, hạng 2 từ BM25

> **EN:**
> - Section 7: Rank 2 from vector, rank 3 from BM25

**VI:** - Mục 7: Hạng 2 từ vector, hạng 3 từ BM25

> **EN:**
> - Section 6: Rank 3 from vector, rank 1 from BM25

**VI:** - Mục 6: Hạng 3 từ vector, hạng 1 từ BM25

> **EN:**
> Then apply the RRF formula to calculate a combined score for each chunk:

**VI:** Sau đó áp dụng công thức RRF để tính điểm kết hợp cho từng chunk:

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

> **EN:**
> Where `k` is a constant (typically 60, but we'll use 1 for clearer results) and `rank_i(d)` is the rank of document `d` in the i-th search result.

**VI:** Trong đó `k` là một hằng số (thường là 60, nhưng chúng ta sẽ dùng 1 để kết quả rõ ràng hơn) và `rank_i(d)` là thứ hạng của tài liệu `d` trong kết quả tìm kiếm thứ i.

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
> The final ranking becomes: Section 2 (0.833), Section 6 (0.75), Section 7 (0.583). This makes intuitive sense - Section 2 performed well in both searches, Section 6 had mixed results, and Section 7 ranked lower overall.

**VI:** Thứ hạng cuối cùng trở thành: Mục 2 (0.833), Mục 6 (0.75), Mục 7 (0.583). Điều này rất hợp lý về mặt trực quan - Mục 2 đạt kết quả tốt ở cả hai phương pháp tìm kiếm, Mục 6 có kết quả trái chiều và Mục 7 xếp hạng thấp hơn nhìn chung.

## Implementation
## Triển khai

> **EN:**
> The Retriever class implementation is straightforward:

**VI:** Việc triển khai lớp Retriever khá đơn giản:

```
class Retriever:
    def __init__(self, *indexes):
        self._indexes = list(indexes)

    def add_document(self, document):
        for index in self._indexes:
            index.add_document(document)

    def search(self, query_text, k=1, k_rrf=60):
        # Get results from all indexes
        all_results = [index.search(query_text, k) for index in self._indexes]

        # Apply reciprocal rank fusion
        # ... merge logic here ...
```

> **EN:**
> The merge logic tracks document ranks across all search results, calculates RRF scores, and returns the top-k documents sorted by their combined scores.

**VI:** Logic hợp nhất sẽ theo dõi thứ hạng tài liệu trên tất cả các kết quả tìm kiếm, tính toán điểm RRF và trả về top-k tài liệu được sắp xếp theo điểm kết hợp của chúng.

## Testing the Hybrid Approach
## Kiểm thử phương pháp Hybrid

> **EN:**
> When testing with the query "what happened with INC-2023-Q4-011?", the hybrid approach delivers much better results than vector search alone:

**VI:** Khi kiểm thử với truy vấn "what happened with INC-2023-Q4-011?", phương pháp kết hợp (hybrid) mang lại kết quả tốt hơn nhiều so với chỉ dùng tìm kiếm vector:

> **EN:**
> The results now correctly prioritize:

**VI:** Kết quả giờ đây ưu tiên chính xác theo thứ tự:

> **EN:**
> - Section 10: Cybersecurity Analysis (the actual incident report)

**VI:** - Mục 10: Phân tích An ninh mạng (báo cáo sự cố thực tế)

> **EN:**
> - Section 2: Software Engineering (relevant context)

**VI:** - Mục 2: Kỹ thuật Phần mềm (ngữ cảnh liên quan)

> **EN:**
> - Section 5: Legal Developments (less relevant but still related)

**VI:** - Mục 5: Diễn biến Pháp lý (ít liên quan hơn nhưng vẫn có mối liên hệ)

## Benefits of the Hybrid Architecture
## Lợi ích của Kiến trúc Kết hợp (Hybrid)

> **EN:**
> This design offers several advantages:

**VI:** Thiết kế này mang lại một số lợi thế:

> **EN:**
> - Modular design : Each search index is implemented independently with the same API

**VI:** - Thiết kế dạng mô-đun : Mỗi chỉ mục tìm kiếm được triển khai độc lập với cùng một API

> **EN:**
> - Easy extensibility : You can add new search methods by implementing the same `search()` and `add_document()` interface

**VI:** - Dễ dàng mở rộng : Bạn có thể thêm các phương pháp tìm kiếm mới bằng cách triển khai cùng interface `search()` và `add_document()`

> **EN:**
> - Better accuracy : Combines semantic understanding with exact keyword matching

**VI:** - Độ chính xác cao hơn : Kết hợp khả năng hiểu ngữ nghĩa với việc khớp từ khóa chính xác

> **EN:**
> - Flexible fusion : The RRF algorithm works regardless of how many search indexes you combine

**VI:** - Hợp nhất linh hoạt : Thuật toán RRF hoạt động bất kể bạn kết hợp bao nhiêu chỉ mục tìm kiếm

> **EN:**
> The consistent API means you could easily add a third search index - perhaps one that specializes in named entity recognition or handles specific document types - and the Retriever would automatically incorporate its results into the final ranking.

**VI:** API nhất quán đồng nghĩa với việc bạn có thể dễ dàng thêm một chỉ mục tìm kiếm thứ ba - chẳng hạn như một chỉ mục chuyên về nhận diện thực thể có tên (named entity recognition) hoặc xử lý các loại tài liệu cụ thể - và Retriever sẽ tự động kết hợp kết quả của nó vào bảng xếp hạng cuối cùng.

> **EN:**
> This hybrid search foundation provides significantly more robust retrieval than either method alone, setting up your RAG pipeline for better performance across a wider range of query types.

**VI:** Nền tảng tìm kiếm kết hợp này cung cấp khả năng truy xuất mạnh mẽ hơn đáng kể so với từng phương pháp riêng lẻ, giúp RAG pipeline của bạn đạt hiệu suất cao hơn trên nhiều loại truy vấn đa dạng.

#### Downloads
#### Tải xuống

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289193) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-with-google-vertex/289193) *(tải từ trang bài học)*

> **EN:**
> - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289193) *(tải từ trang bài học)*

**VI:** - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-with-google-vertex/289193) *(tải từ trang bài học)*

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

> **EN [05:15]:** And I'm going to get the first three search results. And then once again, I'm going to print them all out like so. And I'll do the score, a new line, the content of the document, but just the first 200 lines. And then just a little separator between each chunk. So I'm going to run this. And now we get, hey, some much better search results than what we had before. So I've got section 10, and then section 2, exactly what we wanted. And then section 5, but that one's not super relevant here. So we now have a much better output by combining together these two different search techniques. And the nice thing about this is we were able to author each of these indexes kind of in isolation. They're their own separate classes. And because we made each implementation have the same exact API with that search function and the add document function, we were able to easily wrap them up into this larger retriever class. So if you wanted to, we could absolutely add in some additional search index here that maybe implements some other completely

**VI [05:15]:** Và tôi sẽ lấy ba kết quả tìm kiếm đầu tiên. Sau đó một lần nữa, tôi sẽ in tất cả chúng ra như thế này. Tôi sẽ in điểm số, xuống dòng, nội dung của tài liệu, nhưng chỉ lấy 200 dòng đầu tiên. Và sau đó là một dấu phân cách nhỏ giữa mỗi chunk. Bây giờ tôi sẽ chạy đoạn mã này. Và giờ chúng ta có được những kết quả tìm kiếm tốt hơn nhiều so với trước đây. Tôi nhận được mục 10, rồi đến mục 2, chính xác là những gì chúng ta mong muốn. Và tiếp theo là mục 5, dù mục này không quá liên quan ở đây. Như vậy, giờ đây chúng ta đã có kết quả đầu ra tốt hơn nhiều bằng cách kết hợp hai kỹ thuật tìm kiếm khác nhau này lại với nhau. Và điểm hay của cách làm này là chúng ta có thể viết từng chỉ mục một cách độc lập. Chúng là những class riêng biệt. Và bởi vì chúng ta đã làm cho mỗi phần triển khai có cùng một API chính xác với hàm search và hàm add document, nên chúng ta có thể dễ dàng gói chúng vào class retriever lớn hơn này. Vì vậy nếu bạn muốn, chúng ta hoàn toàn có thể thêm một chỉ mục tìm kiếm bổ sung khác vào đây, có thể là triển khai một

> **EN [06:20]:** different searching functionality. And as long as it has that search function and the add document function, we can very easily add it, have it generate some results, and then merge the results along with the results coming from the other search methodologies as well. Okay, so let's say this is a good success, but we're not quite done yet. There's still some other techniques that we're going to go over to improve the accuracy of our RAG pipeline.

**VI [06:20]:** chức năng tìm kiếm hoàn toàn khác. Và miễn là nó có hàm search và hàm add document đó, chúng ta có thể thêm nó vào rất dễ dàng, cho nó tạo ra kết quả, rồi hợp nhất các kết quả đó cùng với kết quả từ các phương pháp tìm kiếm khác nữa. Được rồi, có thể xem đây là một thành công tốt, nhưng chúng ta vẫn chưa xong hẳn đâu. Vẫn còn một số kỹ thuật khác mà chúng ta sẽ tìm hiểu tiếp để cải thiện độ chính xác cho RAG pipeline của mình.
