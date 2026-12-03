# 6.7 — A multi-search RAG pipeline
**Tiêu đề (VI):** Pipeline RAG đa tìm kiếm
- **Khóa học:** Claude with Amazon Bedrock · **Chương 6:** Retrieval Augmented Generation
- **Link bài học gốc:** https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779
- **Bản tiếng Anh nguyên gốc:** [`07-a-multi-search-rag-pipeline.en.md`](./07-a-multi-search-rag-pipeline.en.md)
---
## Nội dung bài học (Song ngữ EN / VI)

> **EN:**
> When you have both semantic search (vector embeddings) and lexical search (BM25) working independently, the next step is combining them into a unified search pipeline. This hybrid approach leverages the strengths of both methods to deliver more accurate results.

**VI:** Khi bạn đã có cả tìm kiếm ngữ nghĩa (vector embeddings) và tìm kiếm từ vựng (BM25) hoạt động độc lập, bước tiếp theo là kết hợp chúng thành một pipeline tìm kiếm thống nhất. Cách tiếp cận lai (hybrid) này tận dụng thế mạnh của cả hai phương pháp để trả về kết quả chính xác hơn.

## Building a Unified Interface
## Xây dựng giao diện thống nhất

> **EN:**
> Both search implementations share nearly identical APIs - they both have `add_document()` and `search()` methods. This consistency makes it straightforward to wrap them in a single `Retriever` class that coordinates between the two approaches.

**VI:** Cả hai triển khai tìm kiếm đều chia sẻ API gần như giống hệt nhau — chúng đều có các phương thức `add_document()` và `search()`. Sự nhất quán này giúp việc bọc chúng trong một lớp `Retriever` duy nhất để điều phối giữa hai phương pháp trở nên đơn giản.

> **EN:**
> The Retriever acts as a coordinator that:

**VI:** Retriever đóng vai trò như một bộ điều phối:

> **EN:**
> - Receives a user's question

**VI:** - Tiếp nhận câu hỏi từ người dùng

> **EN:**
> - Forwards it to both the VectorIndex and BM25Index

**VI:** - Chuyển tiếp câu hỏi đó đến cả VectorIndex và BM25Index

> **EN:**
> - Collects results from both systems

**VI:** - Thu thập kết quả từ cả hai hệ thống

> **EN:**
> - Merges the results using a ranking algorithm

**VI:** - Gộp các kết quả bằng một thuật toán xếp hạng

## Reciprocal Rank Fusion
## Reciprocal Rank Fusion

> **EN:**
> The challenge lies in merging results from different search methods. Each system returns results with different scoring mechanisms, so you can't simply combine scores directly. Instead, we use a technique called Reciprocal Rank Fusion (RRF).

**VI:** Thách thức nằm ở việc gộp kết quả từ các phương pháp tìm kiếm khác nhau. Mỗi hệ thống trả về kết quả với cơ chế tính điểm riêng, nên bạn không thể đơn giản cộng trực tiếp các điểm số đó lại. Thay vào đó, chúng ta sử dụng một kỹ thuật gọi là Reciprocal Rank Fusion (RRF — hợp nhất thứ hạng nghịch đảo).

> **EN:**
> Here's how RRF works with a practical example. Suppose your VectorIndex returns results ranked as: Section 2, Section 7, Section 6. Meanwhile, your BM25Index returns: Section 6, Section 2, Section 7.

**VI:** Dưới đây là cách RRF hoạt động qua một ví dụ thực tế. Giả sử VectorIndex trả về các kết quả theo thứ tự xếp hạng: Section 2, Section 7, Section 6. Trong khi đó, BM25Index lại trả về: Section 6, Section 2, Section 7.

> **EN:**
> To merge these results, you create a combined table showing each text chunk's rank from both systems:

**VI:** Để gộp các kết quả này, bạn tạo một bảng tổng hợp thể hiện thứ hạng của từng đoạn văn bản (text chunk) từ cả hai hệ thống:

> **EN:**
> The RRF formula calculates a score for each document:

**VI:** Công thức RRF tính điểm cho từng tài liệu như sau:

```
RRF_score(d) = Σ(1 / (k + rank_i(d)))
```

> **EN:**
> Where `k` is a constant (typically 60, though 1 works well for clearer results) and `rank_i(d)` is the rank of document `d` in the i-th ranking system.

**VI:** Trong đó `k` là một hằng số (thường là 60, dù giá trị 1 cũng hoạt động tốt để cho ra kết quả rõ ràng hơn) và `rank_i(d)` là thứ hạng của tài liệu `d` trong hệ thống xếp hạng thứ i.

> **EN:**
> For each text chunk, you calculate:

**VI:** Với mỗi đoạn văn bản, bạn tính:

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
> After sorting by score, the final ranking becomes: Section 2 (first), Section 6 (second), Section 7 (third).

**VI:** Sau khi sắp xếp theo điểm số, thứ hạng cuối cùng trở thành: Section 2 (hạng nhất), Section 6 (hạng nhì), Section 7 (hạng ba).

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
        all_results = []
        for idx, results in enumerate(all_results):
            for rank, (doc, _) in enumerate(results):
                # Track document ranks across systems
                # Apply RRF formula
                # Return merged, sorted results
```

> **EN:**
> The key insight is that the RRF algorithm creates a unified ranking by considering how well each document performs across all search systems, rather than relying on any single scoring method.

**VI:** Điểm mấu chốt là thuật toán RRF tạo ra một bảng xếp hạng thống nhất bằng cách xem xét mức độ hiệu quả của từng tài liệu trên tất cả các hệ thống tìm kiếm, thay vì phụ thuộc vào bất kỳ phương pháp tính điểm đơn lẻ nào.

## Testing the Hybrid Approach
## Kiểm thử phương pháp Hybrid

> **EN:**
> When testing with a query like "what happened with INC-2023-Q4-011?", the hybrid approach delivers significantly better results than either method alone. Instead of getting unexpected results from pure vector search, you now get the most relevant cybersecurity incident report first, followed by related software engineering content.

**VI:** Khi thử nghiệm với một truy vấn như "what happened with INC-2023-Q4-011?", cách tiếp cận kết hợp mang lại kết quả tốt hơn hẳn so với từng phương pháp riêng lẻ. Thay vì nhận về các kết quả không như mong đợi từ tìm kiếm vector thuần túy, giờ đây bạn sẽ nhận được báo cáo sự cố an ninh mạng phù hợp nhất ở vị trí đầu tiên, tiếp theo là các nội dung kỹ thuật phần mềm liên quan.

## Extensibility
## Khả năng mở rộng

> **EN:**
> The beauty of this design is its modularity. Since each search index implements the same interface (`add_document()` and `search()`), you can easily add new search methodologies to the system. Whether it's a different embedding model, a specialized domain search, or any other retrieval technique, as long as it follows the established API, it integrates seamlessly into the hybrid pipeline.

**VI:** Điểm hay của thiết kế này nằm ở tính mô-đun. Vì mỗi chỉ mục tìm kiếm đều triển khai cùng một interface (`add_document()` và `search()`), bạn có thể dễ dàng bổ sung các phương pháp tìm kiếm mới vào hệ thống. Dù đó là một mô hình embedding khác, một công cụ tìm kiếm chuyên biệt theo lĩnh vực hay bất kỳ kỹ thuật truy xuất nào khác, miễn là tuân thủ API đã quy định, nó đều có thể tích hợp mượt mà vào pipeline kết hợp này.

> **EN:**
> This hybrid search approach represents a significant improvement in retrieval accuracy by combining the semantic understanding of vector search with the precise keyword matching of lexical search, all unified through the mathematically sound RRF ranking algorithm.

**VI:** Cách tiếp cận tìm kiếm kết hợp này đánh dấu một bước cải thiện đáng kể về độ chính xác khi truy xuất nhờ kết hợp khả năng hiểu ngữ nghĩa của tìm kiếm vector với khả năng khớp từ khóa chính xác của tìm kiếm từ vựng, tất cả được hợp nhất thông qua thuật toán xếp hạng RRF có cơ sở toán học vững chắc.

#### Downloads
#### Tải xuống

> **EN:**
> - [005_hybrid_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

**VI:** - [005_hybrid_completed.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

> **EN:**
> - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

**VI:** - [005_hybrid.ipynb](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

> **EN:**
> - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

**VI:** - [report.md](https://anthropic.skilljar.com/claude-in-amazon-bedrock/276779) *(tải từ trang bài học)*

---

## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)

> **EN [00:00]:** We now have an implementation for semantic search and an implementation for lexical search. So now we need to wire these things up together. Let me show you how we're going to do that. The first thing to notice is that the implementation for both these searching functionalities have the almost exact same public API. So we have a vector index class on the left hand side that has methods like add document and search. And we have almost identical methods inside of our BM25 index as well. So to connect these two things together into a single search pipeline, we're going to wrap them up inside of a new class that we will call Retriever. This Retriever is going to receive a user's question and then forward it on to the search methods of vector index and BM25 index.

**VI [00:00]:** Hiện tại chúng ta đã có phần triển khai cho tìm kiếm ngữ nghĩa và phần triển khai cho tìm kiếm từ vựng. Bây giờ chúng ta cần kết nối hai thành phần này lại với nhau. Hãy để tôi chỉ cho bạn cách thực hiện điều đó. Điều đầu tiên cần chú ý là phần triển khai của cả hai chức năng tìm kiếm này có public API gần như giống hệt nhau. Ở bên trái, chúng ta có lớp vector index với các phương thức như add document và search. Và chúng ta cũng có các phương thức gần như tương tự bên trong BM25 index. Vì vậy, để kết nối hai thành phần này thành một search pipeline duy nhất, chúng ta sẽ bọc chúng bên trong một lớp mới có tên là Retriever. Lớp Retriever này sẽ tiếp nhận câu hỏi của người dùng rồi chuyển tiếp đến các phương thức search của vector index và BM25 index.

> **EN [00:42]:** The Retriever will then receive the results from both them and figure out some way of actually merging the results together. Now it turns out that the merge operation is actually a little bit tricky. So I want to go into a little bit of detail on how you can merge the results that are coming out of these different search methodologies to combine the results together. We're going to use a technique known as reciprocal rank fusion. The easiest way to understand this technique is to go through an example. So let's do that right now. Let's imagine that we run a search on the vector index and we get outputs of section two, seven, and then six. And then we do the same exact search on BM25 and we get six, two, and seven. So now we need to take these two lists of results and combine them together in some way.

**VI [00:42]:** Sau đó, Retriever sẽ nhận kết quả từ cả hai hệ thống và tìm cách gộp các kết quả đó lại với nhau. Thực tế thì thao tác gộp này hơi phức tạp một chút. Vì vậy, tôi muốn đi sâu hơn đôi chút về cách bạn có thể gộp các kết quả trả về từ những phương pháp tìm kiếm khác nhau này. Để kết hợp chúng lại, chúng ta sẽ sử dụng một kỹ thuật gọi là reciprocal rank fusion. Cách dễ nhất để hiểu kỹ thuật này là đi qua một ví dụ cụ thể. Hãy cùng làm ngay bây giờ. Hãy tưởng tượng chúng ta chạy tìm kiếm trên vector index và nhận được kết quả là section 2, 7, rồi 6. Sau đó, chúng ta thực hiện chính xác truy vấn đó trên BM25 và nhận được 6, 2, và 7. Giờ đây chúng ta cần lấy hai danh sách kết quả này và kết hợp chúng lại theo một cách nào đó.

> **EN [01:24]:** To do so, I'm going to take all the search results and put them together on a single table, like so. So now I've got text chunk two, seven, and six and I've recorded the rank from the vector index output and the rank from the BM25 index output. And to be clear, when I'm talking about rank, I just mean kind of search output position. So rank one, two, three, rank one, two, three, I'm just kind of putting those same exact numbers on this chart down here. Once I have all those ranks in place, I'm then going to apply a formula. Here's the exact formula right here and I know it looks really terrible, but don't worry, it's not as complicated as it looks. Here's how it works.

**VI [01:24]:** Để làm vậy, tôi sẽ đưa toàn bộ kết quả tìm kiếm vào chung một bảng như thế này. Giờ tôi đã có các đoạn văn bản 2, 7 và 6, đồng thời ghi lại thứ hạng từ kết quả của vector index và thứ hạng từ kết quả của BM25 index. Và để rõ ràng hơn, khi nói về thứ hạng (rank), ý tôi chỉ là vị trí xuất hiện trong kết quả tìm kiếm. Tức là hạng 1, 2, 3 và hạng 1, 2, 3, tôi chỉ đưa chính xác các con số đó vào bảng bên dưới này. Khi đã có đầy đủ các thứ hạng đó, tôi sẽ áp dụng một công thức. Đây chính là công thức cụ thể, tôi biết trông nó khá đáng sợ, nhưng đừng lo, nó không phức tạp như vẻ ngoài đâu. Cách hoạt động của nó như sau.

> **EN [02:00]:** For every rank column we have, so like that column right there and that column right there, we're going to write out a separate term. So here's the term for the first column, here's the term for the second column. In the first term, we're going to write out one over one plus whatever number is right there. So we end up with one over one plus one. And then the second term will be one over one plus whatever number is right there. So one over one plus two. Once we have calculated the score for each text chunk, we're then going to sort the table based upon score from greatest to least. So we'd end up with something like this. So we'd end up with text chunk for section two as being the most relevant search result.

**VI [02:00]:** Với mỗi cột thứ hạng mà chúng ta có, chẳng hạn như cột này và cột kia, chúng ta sẽ viết ra một số hạng riêng biệt. Đây là số hạng cho cột thứ nhất, còn đây là số hạng cho cột thứ hai. Ở số hạng đầu tiên, chúng ta sẽ viết là 1 trên cho 1 cộng với bất kỳ con số nào đang nằm ở đó. Vậy ta được 1 trên (1 cộng 1). Và số hạng thứ hai sẽ là 1 trên cho 1 cộng với con số nằm ở vị trí đó, tức là 1 trên (1 cộng 2). Sau khi đã tính được điểm cho từng đoạn văn bản, chúng ta sẽ sắp xếp bảng dựa trên điểm số từ lớn nhất đến nhỏ nhất. Kết quả ta thu được sẽ trông như thế này. Cuối cùng, đoạn văn bản của section 2 sẽ là kết quả tìm kiếm phù hợp nhất.

> **EN [02:40]:** Section six would be the second most and section seven would be the least relevant. And this kind of makes sense. We can kind of visually confirm that these outputs make sense if you just look at the individual rank outputs from each search methodology. So section two was rank one and two. That means, hey, in general, it's trending up towards the top. Section six is one and three. That's kind of like in the middle. It has a good score and a bad score. And then section seven is two and three. And so it trends down towards the bottom. So with a visual inspection, the results I think do make a decent amount of sense. All right, so now that we understand how we're going to combine the results together, let's go back over to our Jupiter notebook.

**VI [02:40]:** Section 6 sẽ đứng thứ hai và section 7 sẽ ít liên quan nhất. Điều này hoàn toàn hợp lý. Chúng ta có thể tự kiểm chứng bằng mắt thường rằng các kết quả này có lý nếu nhìn vào thứ hạng riêng lẻ từ từng phương pháp tìm kiếm. Chẳng hạn, section 2 đạt hạng 1 và hạng 2. Điều đó có nghĩa là nhìn chung nó có xu hướng nằm ở nhóm đầu. Section 6 là 1 và 3, nằm ở khoảng giữa vì có một điểm tốt và một điểm kém. Còn section 7 là 2 và 3, nên có xu hướng tụt xuống nhóm cuối. Vì vậy, chỉ cần quan sát trực quan thôi, tôi nghĩ kết quả này đã rất hợp lý. Được rồi, giờ chúng ta đã hiểu cách kết hợp các kết quả lại với nhau, hãy quay trở lại Jupyter notebook của mình.

> **EN [03:19]:** And we're going to take a look at a sample implementation of a retriever class and a sample implementation of merging the results. Okay, so back over here, I move on to the next notebook, which is 005 hybrid. Once again, there's a lot of setup up here. So I've got the vector database implementation, the BM25 implementation. And now I've added in a implementation for the retriever class as well. The retriever has method of add document. And if you call add document, it's just going to take whatever document you pass in and pass it off to each of the different indexes that are contained inside the retriever. So in our case, our indexes are the vector index and the BM25 index.

**VI [03:19]:** Và chúng ta sẽ xem qua một bản triển khai mẫu cho lớp retriever cùng một bản triển khai mẫu cho việc gộp kết quả. Được rồi, quay lại đây, tôi chuyển sang notebook tiếp theo là 005 hybrid. Một lần nữa, có khá nhiều phần thiết lập ở phía trên. Tôi đã có phần triển khai vector database và phần triển khai BM25. Và bây giờ tôi cũng đã thêm vào phần triển khai cho lớp retriever. Retriever có phương thức add document. Khi bạn gọi add document, nó chỉ đơn giản lấy bất kỳ tài liệu nào bạn truyền vào và chuyển tiếp đến từng chỉ mục khác nhau nằm bên trong retriever. Trong trường hợp của chúng ta, các chỉ mục đó là vector index và BM25 index.

> **EN [04:00]:** Then the retriever also has a search function. If you pass in some query text to it, that query text will be passed off to each of the different indexes that are contained inside the retriever. We then take all the results that come back and combine them together. So here's the merge logic that implements that reciprocal rank fusion. All right, so time to do a little test here. Now I want to recall what led us down this entire path was back on our vector database implementation. So this notebook over here, we found that if we search for something like, what happened with incident 2023, we got back some unexpected results where we had section 10, which was good as the first result.

**VI [04:00]:** Ngoài ra, retriever cũng có một hàm search. Nếu bạn truyền vào một đoạn văn bản truy vấn, đoạn truy vấn đó sẽ được chuyển đến từng chỉ mục khác nhau bên trong retriever. Sau đó, chúng ta lấy toàn bộ kết quả trả về và kết hợp chúng lại với nhau. Đây chính là logic gộp dùng để triển khai reciprocal rank fusion. Được rồi, đến lúc chạy thử một chút rồi. Tôi muốn nhắc lại điều đã dẫn chúng ta đi suốt hành trình này, bắt đầu từ phần triển khai vector database trước đó. Ở notebook bên này, chúng ta từng thấy rằng nếu tìm kiếm một câu như what happened with incident 2023, ta nhận về những kết quả không như mong đợi, trong đó section 10 ở vị trí đầu tiên thì khá ổn.

> **EN [04:41]:** And then section three was the second result. And that was really unexpected. We want that second result to be software engineering. So when we now run this hybrid approach that combines together multiple different indexes, my hope is that we're going to get first section 10 and then whatever section the software engineering one is. I think it's section two. So let's test this out inside of our new notebook. I'm going to go down to the bottom and I'll do a results is retriever, search what happened with incident 2023, Q4011. And I'm going to get the first three search results. And then once again, I'm going to print them all out, like so.

**VI [04:41]:** Và sau đó phần ba lại là kết quả thứ hai. Điều đó thực sự nằm ngoài dự đoán. Chúng ta muốn kết quả thứ hai phải là phần kỹ thuật phần mềm (software engineering). Vì vậy, khi chạy phương pháp kết hợp (hybrid) gom nhiều index khác nhau lại với nhau này, tôi hy vọng trước tiên chúng ta sẽ nhận được phần 10, rồi sau đó là phần về kỹ thuật phần mềm. Tôi nghĩ đó là phần hai. Hãy thử nghiệm điều này ngay trong notebook mới của chúng ta. Tôi sẽ kéo xuống dưới cùng, gán biến results bằng cách gọi hàm search trên retriever với truy vấn "what happened with incident 2023, Q4011", và lấy ba kết quả tìm kiếm đầu tiên. Sau đó một lần nữa, tôi sẽ in tất cả chúng ra như thế này.

> **EN [05:24]:** And I'll do the score, a new line, the content of the document with just the first 200 lines. And then just a little separator between each chunk. So I'm going to run this. And now we get a some much better search results than what we have before. So I've got section 10, and then section two, exactly what we wanted. And then section five, but that one's not super relevant here. So we now have a much better output by combining together these two different search techniques. And the nice thing about this is we were able to author each of these indexes kind of in isolation.

**VI [05:24]:** Tôi sẽ in ra điểm số (score), xuống dòng, nội dung của tài liệu với chỉ 200 dòng đầu tiên, rồi thêm một dấu phân cách nhỏ giữa mỗi chunk. Bây giờ tôi sẽ chạy đoạn này. Và giờ đây chúng ta nhận được kết quả tìm kiếm tốt hơn nhiều so với trước đó. Tôi có phần 10, rồi đến phần hai, chính xác là thứ chúng ta mong muốn. Tiếp theo là phần năm, nhưng phần này không quá liên quan ở đây. Như vậy, chúng ta đã có được đầu ra tốt hơn hẳn nhờ kết hợp hai kỹ thuật tìm kiếm khác nhau này lại với nhau. Và điểm hay của cách làm này là chúng ta có thể xây dựng từng index một cách gần như độc lập.

> **EN [06:01]:** They're their own separate classes. And because we made each implementation have the same exact API with that search function and the add document function, we were able to easily wrap them up into this larger retriever class. So if you wanted to, we could absolutely add in some additional search index here that maybe implements some other completely different searching functionality. And as long as it has that search function and the add document function, we can very easily add it, have it generate some results and then merge the results along with the results coming from the other search methodologies as well. Okay, so let's say this is a good success, but we're not quite done yet.

**VI [06:01]:** Chúng là các class tách biệt của riêng mình. Và vì chúng ta đã thiết kế mỗi phần triển khai có cùng một API chính xác với hàm search và hàm add document, nên chúng ta có thể dễ dàng bọc chúng lại vào trong class retriever lớn hơn này. Vì thế, nếu bạn muốn, chúng ta hoàn toàn có thể thêm vào đây một vài search index bổ sung khác, có thể triển khai một cơ chế tìm kiếm hoàn toàn khác biệt. Và miễn là nó có hàm search cùng hàm add document đó, chúng ta có thể rất dễ dàng thêm nó vào, cho nó tạo ra kết quả, rồi gộp các kết quả đó chung với kết quả đến từ các phương pháp tìm kiếm khác nữa. Được rồi, có thể xem đây là một thành công tốt đẹp, nhưng chúng ta vẫn chưa dừng lại ở đây đâu.

> **EN [06:39]:** There's still some other techniques we're gonna go over to improve the accuracy of our rag pipeline.

**VI [06:39]:** Vẫn còn một số kỹ thuật khác mà chúng ta sẽ cùng tìm hiểu để cải thiện độ chính xác cho RAG pipeline của mình.
